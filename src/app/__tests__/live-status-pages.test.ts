import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// 静的書き出しでは、サーバーで計算した分単位の営業状態がビルド時刻のまま一日中固まる。
// これらのページは営業状態のバッジや残り時間を LiveGymStatus（クライアント）に任せる。
const PAGES = [
  'gyms/[id]/page.tsx',
  'en/gyms/[id]/page.tsx',
  'areas/[area]/page.tsx',
  'en/areas/[area]/page.tsx',
  'en/lines/[line]/page.tsx',
  'late-night/page.tsx',
] as const;

const APP_DIR = path.resolve(__dirname, '..');

describe('分単位の営業状態をサーバーで描画しないページ', () => {
  for (const page of PAGES) {
    describe(page, () => {
      const src = readFileSync(path.join(APP_DIR, page), 'utf8');

      it('LiveGymStatus を使う', () => {
        expect(src).toMatch(/import \{ LiveGymStatus \} from '@\/components\/LiveGymStatus'/);
        expect(src).toContain('<LiveGymStatus');
      });

      it('現在時刻を渡して営業状態を評価しない', () => {
        expect(src).not.toMatch(/evaluateGymDayStatus\([^)]*\bnow\s*\)/);
      });

      it('閉店まで・開店までの残り時間とステータスのラベルをサーバーで出さない', () => {
        expect(src).not.toContain('minutesUntil');
        expect(src).not.toContain('statusMeta.label');
      });
    });
  }
});
