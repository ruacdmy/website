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

## 3. 新着情報を表示する場合は microCMS を設定する

新着情報を使わない場合は、この手順を省略できます。両方の変数が未設定なら、警告が出て新着情報が 0 件の状態で起動・ビルドできます。片方だけ設定するとエラーになります。

`.env` がなければ、[.env.example](../.env.example) をコピーします。

```sh
cp .env.example .env
```

`.env` を開き、次の値を設定して保存します。

- `MICROCMS_SERVICE_DOMAIN` にサービスドメイン（例として `https://example.microcms.io` なら `example`）を入力します。
- `MICROCMS_API_KEY` に `news` の GET 権限を持つ API キーを入力します。

API キーは `.env.example` に書かず、`.env` はコミットしません。設定を変更したら開発サーバーを再起動します。

## 4. 起動を確認する

```sh
bun run dev
```

表示された URL でトップページが開けば準備完了です。開かない場合は、ターミナルに表示されたエラーやポート番号を確認します。動作確認が終わったら Ctrl+C で停止します。

実際に変更を加えるときは、[開発ガイド](development.md)に沿って `main` から作業用ブランチを作成してください。

## 型チェックが開始できない場合

`astro check does not currently support TypeScript 7.0` と表示される場合、型チェックは実行されていません。現在の [package.json](../package.json) で指定している TypeScript 7.0 系に、検証時の `astro check` が対応していないためです。

この場合も `bun run lint`、`bun run format:check`、`bun run build` は個別に実行できます。型チェックの完了には、Astro の検査ツールと TypeScript のバージョンの調整が必要です。
