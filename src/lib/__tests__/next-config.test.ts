import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadConfig() {
  vi.resetModules();
  const mod = await import('../../../next.config');
  return mod.default;
}

describe('next.config の出力モード', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('STATIC_EXPORT=1 なら静的書き出し（output: export）にする', async () => {
    vi.stubEnv('STATIC_EXPORT', '1');
    expect((await loadConfig()).output).toBe('export');
  });

  it('STATIC_EXPORT が無ければ従来どおり（Vercel 向け）', async () => {
    vi.stubEnv('STATIC_EXPORT', '');
    expect((await loadConfig()).output).toBeUndefined();
  });

  it('reactStrictMode は維持する', async () => {
    expect((await loadConfig()).reactStrictMode).toBe(true);
  });
});
