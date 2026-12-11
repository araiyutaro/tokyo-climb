import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const WORKFLOW_DIR = path.join(process.cwd(), '.github', 'workflows');
const SCHEDULED = ['collect-schedules.yml', 'post-x-hold-changes.yml', 'post-x-en-spotlight.yml'] as const;

function read(name: string): string {
  return fs.readFileSync(path.join(WORKFLOW_DIR, name), 'utf8');
}

function cronMinutes(yaml: string): string[] {
  return [...yaml.matchAll(/cron:\s*'([^']+)'/g)].map((m) => m[1].split(/\s+/)[0]);
}

describe('scheduled GitHub Actions workflows', () => {
  // GitHub Docs: scheduled runs are delayed during high load, and the start of every hour is a high-load time.
  it.each(SCHEDULED)('%s does not schedule at minute 0', (name) => {
    const minutes = cronMinutes(read(name));
    expect(minutes.length).toBeGreaterThan(0);
    for (const minute of minutes) {
      expect(minute, name).not.toBe('0');
      expect(minute, name).not.toBe('00');
    }
  });

  it.each(SCHEDULED)('%s sets a job timeout', (name) => {
    expect(read(name)).toMatch(/^\s+timeout-minutes:\s*\d+\s*$/m);
  });

  it.each(SCHEDULED)('%s serialises runs without cancelling one in progress', (name) => {
    const yaml = read(name);
    expect(yaml).toMatch(/^concurrency:\s*$/m);
    expect(yaml).toMatch(/^\s+cancel-in-progress:\s*false\s*$/m);
  });

  it('still saves the rotated refresh tokens after posting', () => {
    expect(read('post-x-hold-changes.yml')).toContain('x-token-sync.sh save /tmp/x_new_refresh_token X_REFRESH_TOKEN');
    expect(read('post-x-en-spotlight.yml')).toContain('x-token-sync.sh save /tmp/x_en_new_refresh_token X_EN_REFRESH_TOKEN');
    const script = fs.readFileSync(path.join(process.cwd(), 'scripts', 'x-token-sync.sh'), 'utf8');
    expect(script).toContain('gh secret set "$name" --repo "$repo"');
  });
});
