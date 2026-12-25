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
- **配信は Cloudflare Workers Static Assets（静的書き出し）**: `STATIC_EXPORT=1` のときだけ `output: 'export'` で `out/` に書き出し、`.github/workflows/deploy-cloudflare.yml` が main への push・毎日 JST 0:05 の再ビルド・手動実行で Workers にデプロイする（Vercel は移行後の様子見で残しているだけ）。ISR は効かないので、日付で変わる表示は毎日の再ビルドで、分単位で変わる表示（営業中・カウントダウンなど）はクライアント側でマウント後に計算し、サーバーの HTML ではビルド時刻の状態を断定しない。Route Handler とメタデータルート（robots / sitemap / manifest / OGP 画像 / ads.txt など）には `export const dynamic = 'force-static'` が要る。
- **JST 日付処理**: 実行環境（UTC）に依存させないため、JST の `YYYY-MM-DD` 文字列を手計算で扱う。`toLocaleDateString` やローカル `Date` メソッドを持ち込まない。

## Orca でのクロスレビュー運用
- データ追加・計算ロジック改修・大型変更時は、実装後に Orca 上で別エージェント（`codex` / `claude`）へ差分レビューを依頼し、事実性・エッジケース・ISR/JST 違反をダブルチェックする。
- 6サイト横断の GA4 + Search Console 分析は `/Users/arai/antigravity/ga4-analytics/` から実行可能。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
