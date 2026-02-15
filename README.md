# DigitalGarden Frontend

## About This App

個人用の公開されているワークスペース
[DigitalGarden](https://nejimaki-radio.com/digital-garden-blog-indie-website-personal-internet/)
の文化をもとに自分にポートレートを育てるための基盤

雑多なものはcosenseに、まとめたものはこっちに投げる

## Project Structure

## memo

### 初期機能 機能を２つ
scrap機能
- scraps/scrap mdでかけるテンプレ
- writtings　scrapのindex
- Lists listのindex
リファレンス機能
- reference　画像管理 eagle的な立ち位置

### 頭に入れておきたいこと、

- publicであること、他人に説明できる前提で、

- git commit コミットメッセを一目でわかりやすくする
https://qiita.com/hhujk5/items/09d2d8aa299528f03ed2
```
# :bug: 🐛 バグ修正 (fix)
# :sparkles: ✨ 部分的な機能追加 (feat)
# :memo: 📝 ドキュメント修正 (docs)
# :lipstick: 💄 Lintエラーの修正やコードスタイルの修正 (style)
# :recycle: ♻️ リファクタリング (refactor)
# :rocket: 🚀 パフォーマンス改善 (perf)
# :green_heart: 💚 テストやCIの修正・改善 (test)
# :bento: 🍱 依存パッケージなどのアップデート (chore)
```

- lighthouse ci あとで
https://github.com/GoogleChrome/lighthouse-ci?tab=readme-ov-file


### やったこと 
tailwind　token化　→デザイン時にtokenの表に合わせてデザインする。



### Tasks

- scrap詳細ページ  
md表示  
md編集(auth認証→編集ボタン表示)  
保存(prisma実装後)
- scraps index  
prisma からリストを受け取る
- prisma仕様決める



### LLMに投げるよう


### docker
docker-compose.yml はローカル用の Postgres 用です。DB は Neon 利用を推奨しています。

### Database / Prisma（Neon）

- DB には [Neon](https://neon.tech/)（サーバーレス Postgres）を使用します。
- **2 本の接続文字列**を使い分けます:
  - **DATABASE_URL**（Pooled・ホストに `-pooler` が含まれる）— アプリ・Prisma Client 用
  - **DIRECT_URL**（Direct・`-pooler` なし）— Prisma CLI（migrate / db push）用

#### セットアップ

1. [Neon コンソール](https://console.neon.tech/)でプロジェクトを作成し、**Connect** から次の 2 つをコピーします:
   - **Pooled connection** → `DATABASE_URL`
   - **Direct connection** → `DIRECT_URL`

2. `.env` または `.env.local` に設定します:

   ```bash
   # Neon: Pooled（アプリ用）
   DATABASE_URL="postgresql://[user]:[password]@[endpoint]-pooler.[region].aws.neon.tech/[dbname]?sslmode=require"

   # Neon: Direct（Prisma CLI 用）
   DIRECT_URL="postgresql://[user]:[password]@[endpoint].[region].aws.neon.tech/[dbname]?sslmode=require"
   ```

   接続が遅い場合は `DATABASE_URL` に `&connect_timeout=15` を追加してください。

3. Prisma Client の生成とマイグレーション:

   ```bash
   pnpm prisma:generate
   pnpm prisma:migrate:deploy
   ```

   マイグレーション開発時は `pnpm prisma:migrate:dev` を使用します。  
   Prisma CLI は `prisma.config.ts` で `DIRECT_URL` を参照します。`.env.local` だけを使う場合は、`dotenv -e .env.local -- pnpm prisma:migrate:deploy` のように実行してください。

4. 本番（Vercel 等）では、環境変数に `DATABASE_URL` と `DIRECT_URL`（デプロイ時の migrate 用）を設定してください。

#### API エンドポイント

- 一覧・作成: `GET /api/scraps`, `POST /api/scraps`
- 詳細・更新・削除: `GET /api/scraps/[id]`, `PATCH /api/scraps/[id]`, `DELETE /api/scraps/[id]`

サンプル:

```bash
# 一覧取得 (公開済みのみ・1ページ目・10件)
curl "http://localhost:3000/api/scraps?page=1&limit=10"

# 記事作成
curl -X POST "http://localhost:3000/api/scraps" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "First scrap",
    "body": "Hello, Digital Garden!",
    "published": true
  }'

# id で取得
curl "http://localhost:3000/api/scraps/<ARTICLE_ID>"
```

pnpm prisma:generate
pnpm prisma:migrate:dev