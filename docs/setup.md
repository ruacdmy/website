# セットアップ

## 1. 開発環境を確認する

次のコマンドで、Node.js が 22.23.4 以上、Bun が 1.4.4 以上であることと、Git が使えることを確認します。

```sh
node --version
bun --version
git --version
```

## 2. プロジェクトを取得する

```sh
git clone https://github.com/ruacadmy/website.git
cd website
bun install
```

クローン済みの場合は、`package.json` があるディレクトリで `bun install` を実行します。以降のコマンドも同じ場所で実行します。

## 3. 起動を確認する

```sh
bun run dev
```

表示された URL でトップページが開けば準備完了です。開かない場合は、ターミナルに表示されたエラーやポート番号を確認します。動作確認が終わったら Ctrl+C で停止します。

実際に変更を加えるときは、[開発ガイド](development.md)に沿って `main` から作業用ブランチを作成してください。

## 型チェックが開始できない場合

`astro check does not currently support TypeScript 7.0` と表示される場合、型チェックは実行されていません。現在の [package.json](../package.json) で指定している TypeScript 7.0 系に、検証時の `astro check` が対応していないためです。

この場合も `bun run lint`、`bun run format:check`、`bun run build` は個別に実行できます。型チェックの完了には、Astro の検査ツールと TypeScript のバージョンの調整が必要です。
