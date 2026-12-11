# AGENTS.md (tokyo-climb)

> 6アプリ共通の詳細設計はワークスペースルート `/Users/arai/antigravity/AGENTS.md` も参照してください。

## 概要
- **内容**: 東京近郊ボルダリングジムの営業状況・ホールド替え情報（日英対応）
- **公開ドメイン**: `https://tokyo-climb.jp`
- **主なデータ**: `data/gyms.json`（手動更新・現在66店舗）、`data/events.json`（GitHub Actions 6時間ごと自動更新のため手動編集禁止）、`data/overrides.json`（手動上書き）
- **技術スタック**: Next.js 16 (App Router) / React 19 / Tailwind CSS 4 / Zod 4 / Vitest 5（DB・認証なし、ユーザーデータは `localStorage` のみ）

## アプリ固有ルール
- 営業判定は `src/lib/schedule.ts`（深夜跨ぎ `26:00` 表記、祝日、ホールド替え休業）。
- 店舗増減時は `src/lib/i18n-en.ts`・`src/lib/gym-profiles*.ts`・件数表記・`src/lib/__tests__/data.test.ts`・`features-tips.test.ts` も合わせて更新する。
- X 自動投稿のリフレッシュトークン保存ステップ（`X_REFRESH_TOKEN` / `X_EN_*`）を壊さない。

## コミット前 必須 4 ゲート
データ・記事・計算定数・コードを変更したら、コミット前に以下 4 つを必ず通すこと。

```bash
npm test
npm run typecheck
npm run build
node /Users/arai/antigravity/scripts/fact-check.mjs tokyo-climb
```

- `fact-check.mjs` で **`FAIL` が 1 件でもあればコミット禁止**。`WARN` も公式ページまたは Web 検索で確認する。
- 原則 **TDD** で進める。閉店・休館・住所/URL 誤記の修正時は、再混入防止のアサーションを `src/lib/__tests__/data.test.ts` に必ず追加する。

## ハルシネーション防止（必須）
- **記憶で実在データ（住所・番地・最寄駅・営業時間・定休日・URL・料金・試験日・給付額・税率）を書かない**。必ず一次情報（公式サイト HTML・公的資料）を確認する。
- Web 検索時は必ず `-site:tokyo-climb.jp` を付け、自サイトの既存データを根拠にしない（循環検証の禁止）。
- **HTTP 200 だけで生存判定しない**。パークドメインや海外カジノ等への乗っ取りがあるため、必ず遷移先 URL・タイトル・本文まで確認する。

## 設計ガードレール
- **Vercel Hobby ISR Writes 節約**: 静的ページ（詳細・ガイド・比較など）には `export const revalidate` を付けない**純粋 SSG（ISR Writes = 0）**を原則とする。日付依存ページのみ `86400`（24h）または `43200`（12h）を上限とし、デプロイ後の大量 IndexNow 一括送信は行わない。
- **JST 日付処理**: 実行環境（UTC）に依存させないため、JST の `YYYY-MM-DD` 文字列を手計算で扱う。`toLocaleDateString` やローカル `Date` メソッドを持ち込まない。

## Orca でのクロスレビュー運用
- データ追加・計算ロジック改修・大型変更時は、実装後に Orca 上で別エージェント（`codex` / `claude`）へ差分レビューを依頼し、事実性・エッジケース・ISR/JST 違反をダブルチェックする。
- 6サイト横断の GA4 + Search Console 分析は `/Users/arai/antigravity/ga4-analytics/` から実行可能。
