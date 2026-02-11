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


