import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SCRIPT = path.join(process.cwd(), 'scripts', 'x-token-sync.sh');

/** `gh` の代わりに、呼び出しを記録して FAIL_REPOS に含まれるリポジトリだけ失敗する stub を PATH に置く。 */
function makeSandbox(): { dir: string; log: string; tokenFile: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-token-sync-'));
  const log = path.join(dir, 'gh.log');
  const stub = [
    '#!/usr/bin/env bash',
    'echo "$*" >> "$GH_STUB_LOG"',
    'for r in $FAIL_REPOS; do case " $* " in *"$r"*) exit 1;; esac; done',
    'exit 0',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(dir, 'gh'), stub, { mode: 0o755 });
  const tokenFile = path.join(dir, 'new_token');
  return { dir, log, tokenFile };
}

function run(sandbox: { dir: string; log: string }, args: string[], env: Record<string, string>) {
  const stubEnv: NodeJS.ProcessEnv = {
    ...process.env,
    GH_TOKEN: '',
    X_SYNC_REPOS: '',
    PATH: `${sandbox.dir}:${process.env.PATH ?? ''}`,
    GH_STUB_LOG: sandbox.log,
    FAIL_REPOS: '',
    GITHUB_REPOSITORY: 'owner/self',
    ...env,
  };
  const result = spawnSync('bash', [SCRIPT, ...args], {
    encoding: 'utf8',
    env: stubEnv,
  });
  const calls = fs.existsSync(sandbox.log) ? fs.readFileSync(sandbox.log, 'utf8').trim().split('\n').filter(Boolean) : [];
  return { status: result.status, output: `${result.stdout}${result.stderr}`, calls };
}

describe('scripts/x-token-sync.sh', () => {
  let sandbox: ReturnType<typeof makeSandbox>;
  beforeEach(() => {
    sandbox = makeSandbox();
  });
  afterEach(() => {
    fs.rmSync(sandbox.dir, { recursive: true, force: true });
  });

  describe('preflight（投稿でトークンを入れ替える前の確認）', () => {
    it('GH_TOKEN が無ければ失敗する', () => {
      const r = run(sandbox, ['preflight'], { GH_TOKEN: '' });
      expect(r.status).toBe(1);
      expect(r.output).toContain('::error::');
      expect(r.calls).toEqual([]);
    });

    it('保存先すべての Secrets に届くことを確かめる', () => {
      const r = run(sandbox, ['preflight'], { GH_TOKEN: 't', X_SYNC_REPOS: 'owner/a,owner/b' });
      expect(r.status).toBe(0);
      expect(r.calls).toHaveLength(2);
      expect(r.calls[0]).toContain('repos/owner/a/actions/secrets/public-key');
      expect(r.calls[1]).toContain('repos/owner/b/actions/secrets/public-key');
    });

    it('1 つでも届かなければ、全部を調べたうえで失敗する', () => {
      const r = run(sandbox, ['preflight'], { GH_TOKEN: 't', X_SYNC_REPOS: 'owner/a,owner/b', FAIL_REPOS: 'owner/a' });
      expect(r.status).toBe(1);
      expect(r.calls).toHaveLength(2);
      expect(r.output).toContain('owner/a');
    });

    it('X_SYNC_REPOS が無ければ自リポジトリだけを調べる', () => {
      const r = run(sandbox, ['preflight'], { GH_TOKEN: 't' });
      expect(r.status).toBe(0);
      expect(r.calls).toEqual([expect.stringContaining('repos/owner/self/actions/secrets/public-key')]);
    });
  });

  describe('save（入れ替わったトークンの保存）', () => {
    it('トークンファイルが無ければ何もしない', () => {
      const r = run(sandbox, ['save', sandbox.tokenFile, 'X_REFRESH_TOKEN'], { GH_TOKEN: 't' });
      expect(r.status).toBe(0);
      expect(r.calls).toEqual([]);
    });

    it('すべての保存先に書き込み、ファイルを消す', () => {
      fs.writeFileSync(sandbox.tokenFile, 'new-token');
      const r = run(sandbox, ['save', sandbox.tokenFile, 'X_REFRESH_TOKEN'], { GH_TOKEN: 't', X_SYNC_REPOS: 'owner/a,owner/b' });
      expect(r.status).toBe(0);
      expect(r.calls).toEqual([
        'secret set X_REFRESH_TOKEN --repo owner/a',
        'secret set X_REFRESH_TOKEN --repo owner/b',
      ]);
      expect(fs.existsSync(sandbox.tokenFile)).toBe(false);
    });

    it('1 つ目が失敗しても 2 つ目に書き込み、最後に失敗扱いにする', () => {
      fs.writeFileSync(sandbox.tokenFile, 'new-token');
      const r = run(sandbox, ['save', sandbox.tokenFile, 'X_REFRESH_TOKEN'], {
        GH_TOKEN: 't',
        X_SYNC_REPOS: 'owner/a,owner/b',
        FAIL_REPOS: 'owner/a',
      });
      expect(r.status).toBe(1);
      expect(r.calls).toHaveLength(2);
      expect(r.calls[1]).toBe('secret set X_REFRESH_TOKEN --repo owner/b');
      expect(r.output).toContain('owner/a');
      expect(fs.existsSync(sandbox.tokenFile)).toBe(false);
    });

    it('トークンの中身を出力しない', () => {
      fs.writeFileSync(sandbox.tokenFile, 'super-secret-value');
      const r = run(sandbox, ['save', sandbox.tokenFile, 'X_REFRESH_TOKEN'], { GH_TOKEN: 't', FAIL_REPOS: 'owner/self' });
      expect(r.output).not.toContain('super-secret-value');
    });

    it('GH_TOKEN が無ければ失敗し、ファイルは残さない', () => {
      fs.writeFileSync(sandbox.tokenFile, 'new-token');
      const r = run(sandbox, ['save', sandbox.tokenFile, 'X_REFRESH_TOKEN'], { GH_TOKEN: '' });
      expect(r.status).toBe(1);
      expect(r.calls).toEqual([]);
      expect(fs.existsSync(sandbox.tokenFile)).toBe(false);
    });
  });

  describe('ワークフローからの呼び出し', () => {
    const WORKFLOWS = [
      ['post-x-hold-changes.yml', '/tmp/x_new_refresh_token X_REFRESH_TOKEN'],
      ['post-x-en-spotlight.yml', '/tmp/x_en_new_refresh_token X_EN_REFRESH_TOKEN'],
    ] as const;
    const read = (name: string) => fs.readFileSync(path.join(process.cwd(), '.github', 'workflows', name), 'utf8');

    it.each(WORKFLOWS)('%s は投稿の前に preflight、後に save を実行する', (name, saveArgs) => {
      const yaml = read(name);
      const preflight = yaml.indexOf('x-token-sync.sh preflight');
      const post = yaml.indexOf('scripts/post-x-');
      const save = yaml.indexOf(`x-token-sync.sh save ${saveArgs}`);
      expect(preflight).toBeGreaterThan(-1);
      expect(post).toBeGreaterThan(preflight);
      expect(save).toBeGreaterThan(post);
      expect(yaml).toMatch(/if: always\(\)[\s\S]*x-token-sync\.sh save/);
    });

    it('英語アカウントのトークンは自リポジトリにだけ保存する', () => {
      const yaml = read('post-x-en-spotlight.yml');
      expect(yaml).not.toContain('vars.X_SYNC_REPOS');
    });
  });
});
