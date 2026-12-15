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

## 3. 作業用ブランチを作成する

`main` から変更内容に合わせたブランチを作成します。次はトップページを更新する場合の例です。

```sh
git switch main
git switch -c update-homepage
```

## 4. 開発サーバーを起動する

```sh
bun run dev
```

起動時に表示された URL をブラウザで開きます。トップページを変更する場合は [src/pages/index.astro](../src/pages/index.astro) を編集し、保存した内容がブラウザに反映されることを確認します。

## 5. 変更を確認する

```sh
bun run check
bun run build
```

`check` は途中でエラーが出ると停止します。該当箇所を修正し、もう一度 `bun run check` を実行してください。書式の不一致は `bun run format` で整形できます。プロジェクト全体が対象になるため、実行後は `git diff` で変更範囲を確認します。

ビルド結果をブラウザで確認するには `bun run preview` を実行します。ソースを変更した場合は再度ビルドしてください。プレビューは Ctrl+C で終了します。

変更内容を確認したら、[コミットルール](commit.md)に沿ってコミットします。

## 型チェックが開始できない場合

`astro check does not currently support TypeScript 7.0` と表示される場合、型チェックは実行されていません。現在の [package.json](../package.json) で指定している TypeScript 7.0 系に、検証時の `astro check` が対応していないためです。

この場合も `bun run lint`、`bun run format:check`、`bun run build` は個別に実行できます。型チェックの完了には、Astro の検査ツールと TypeScript のバージョンの調整が必要です。
