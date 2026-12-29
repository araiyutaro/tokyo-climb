import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

// 営業中かどうかは登録した営業時間と休業予定からの計算で、ジムから今の状況は受け取っていない
it.each(['src/app/layout.tsx', 'src/components/TokyoClimbApp.tsx'])('%s は「リアルタイム」とうたわない', (path) => {
  expect(readFileSync(join(process.cwd(), path), 'utf8')).not.toMatch(/リアルタイム|real-time/i);
});
