import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const WORKFLOW = readFileSync(
  path.resolve(__dirname, '../../../.github/workflows/deploy-cloudflare.yml'),
  'utf8',
);

describe('Cloudflare Workers へのデプロイのワークフロー', () => {
  it('main への push と手動実行で動く', () => {
    expect(WORKFLOW).toMatch(/push:\s*\n\s*branches: \[main\]/);
    expect(WORKFLOW).toContain('workflow_dispatch:');
  });

  it('ISR の代わりに毎日 JST 0:05（UTC 15:05）に再ビルドする', () => {
    expect(WORKFLOW).toContain("- cron: '5 15 * * *'");
  });

  it('静的書き出しでビルドし、本番 URL を明示する（VERCEL_* に頼らない）', () => {
    expect(WORKFLOW).toContain("STATIC_EXPORT: '1'");
    expect(WORKFLOW).toContain('NEXT_PUBLIC_SITE_URL: https://tokyo-climb.jp');
  });

  it('収集ワークフローが成功したら再ビルドする（GITHUB_TOKEN の push は他のワークフローを起動しないため）', () => {
    expect(WORKFLOW).toMatch(/workflow_run:\s*\n\s*workflows: \['Collect Bouldering Gym Schedules'\]\s*\n\s*types: \[completed\]/);
    expect(WORKFLOW).toContain("github.event.workflow_run.conclusion == 'success'");
  });

  it('トークンは Secret から読み、未登録ならデプロイを飛ばす', () => {
    expect(WORKFLOW).toContain('secrets.CLOUDFLARE_API_TOKEN');
    expect(WORKFLOW).toContain('secrets.CLOUDFLARE_ACCOUNT_ID');
    expect(WORKFLOW).toMatch(/if: steps\.secrets\.outputs\.ready == 'true'/);
  });

  it('デプロイが重ならないようにする', () => {
    expect(WORKFLOW).toMatch(/concurrency:\s*\n\s*group: deploy-cloudflare/);
  });
});
