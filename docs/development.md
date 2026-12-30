# 開発ガイド

ここでは、トップページから「学院案内」ページへ移動し、そこからトップページに戻れるようにする作業を例に説明します。ブランチ名やプルリクエスト（PR）の書式は一例です。

初めて環境を用意する場合は[セットアップ](setup.md)を先に済ませます。コマンドはすべて `package.json` があるディレクトリで実行します。

AI を使う場合は[AI 利用ルール](ai.md)に従い、提出前に変更内容の理解、手元での動作確認、フォーマットと型チェックを済ませてください。

## 1. 作業を始める

```sh
git status -sb
```

先頭行で現在のブランチを確認します。変更中のファイルが表示されたら、その変更がどの作業に属するか確認し、必要に応じて今のブランチでコミットしてから切り替えます。

**新しい作業**では、ローカルの `main` を更新してからブランチを作ります。

```sh
git switch main
git pull --ff-only origin main
git switch -c feat/academy-guide
bun install --frozen-lockfile
```

`--ff-only` は履歴が分岐していると停止します。停止したら `git log --oneline --left-right main...origin/main` で両側のコミットを確認します。左の `<` がローカルだけにあるコミットです。

`--frozen-lockfile` は `bun.lock` を書き換えずに依存関係をインストールします。失敗した場合は `git diff -- package.json bun.lock` とエラー内容を確認します。

**作業を再開する場合**は、作成済みのブランチに `git switch feat/academy-guide` で戻ります。すでにそのブランチにいる場合は次に進みます。

## 2. 開発サーバーを起動する

```sh
bun run dev
```

ターミナルに表示された URL を開き、編集前の画面を確認します。画面が開かない場合は、同じターミナルで起動エラーやポート番号を確認します。

## 3. 学院案内ページを追加する

Astro では `src/pages/` 内のファイルの位置からページの URL が決まります。詳しくは [Astro のルーティング](https://docs.astro.build/en/guides/routing/) を参照してください。

| 作業                         | 編集する場所                                      | ブラウザで確認するパス |
| ---------------------------- | ------------------------------------------------- | ---------------------- |
| トップページを更新する       | [src/pages/index.astro](../src/pages/index.astro) | `/`                    |
| 学院案内を追加する           | `src/pages/about.astro`（新規）                   | `/about/`              |
| ロゴ画像をそのまま配信する例 | `public/images/logo.svg`（新規）                  | `/images/logo.svg`     |

この例では最初の 2 ファイルだけを使います。`dist/` はビルドで生成されるので、修正は元のファイルに加えます。

### 新しいページを作る

以下は `src/pages/about.astro` を新規に作る場合の例です。すでにページがある場合は上書きせず、既存の `<Layout>` に渡している値を確認します。

```astro
---
import Layout from '../layouts/Layout.astro';

const title = '学院案内';
---

<Layout title={title} description="響立うなうな学院の活動とお試し入会について紹介します。">
  <main>
    <h1>{title}</h1>
    <a href="/">トップページへ戻る</a>
  </main>
</Layout>
```

先頭の `---` で囲んだ部分で変数を定義し、下の HTML で `{title}` と書いて使います。この例ではタブのタイトルとページの見出しに同じ値を使っています。[Astro コンポーネントの構文](https://docs.astro.build/en/basics/astro-components/)も参考にしてください。

[共通レイアウト](../src/layouts/Layout.astro) は `title` と `description` を OGP と X カードにも使います。`description` は必須です。`title` を省略すると学院名だけが表示されます。共有画像は全ページ共通の [public/ogp.png](../public/ogp.png)（1200 × 630 ピクセル）です。

### トップページからリンクする

`src/pages/index.astro` の `<main>` 内で、既存の `<Hero />` の直後に次の 1 行を追加します。

```html
<a href="/about/">学院案内</a>
```

保存後にトップページから「学院案内」を選びます。リンク先が開かない場合は、ファイル名が `about.astro` で、リンク先に `src/pages` や拡張子が含まれていないか確認します。

## 新着情報を追加する

microCMS のリスト形式 API `news` で記事を作成します。コンテンツ ID が記事の URL になります。たとえば、既存の公開記事を ID `welcome` で登録すると、引き続き `/news/welcome/` で読めます。

| フィールド ID | 種類               | 必須 | 用途                                                                               |
| ------------- | ------------------ | ---- | ---------------------------------------------------------------------------------- |
| `title`       | テキストフィールド | 必須 | 記事の見出し                                                                       |
| `body`        | リッチエディタ     | 必須 | 本文。出力された HTML をそのまま表示します。                                       |
| `description` | テキストエリア     | 任意 | 共有用の説明文。空欄なら記事の日付を使った説明文が入ります。                       |
| `date`        | 日時               | 任意 | 表示日。空欄なら公開日時（`publishedAt`）、次に作成日時（`createdAt`）を使います。 |

日時は日本時間の日付として表示します。トップページには日付が新しい順に最大 5 件を表示し、同日はコンテンツ ID の昇順に並べます。6 件目以降も個別 URL で開けます。

公開時刻を指定するには microCMS の予約公開を使います。`date` に未来の日時を入れても公開は延期されません。

公開サイトへの反映には再ビルドが必要です。予約公開を含めて自動で反映するには、次の設定を行います。

1. Cloudflare Workers Builds のビルド環境に[ローカルと同じ 2 つの変数](setup.md)を設定し、API キーはシークレットとして保存します。
2. 公開ブランチ用の [Deploy Hook](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/) を作成します。Hook の URL は公開しないでください。
3. microCMS の `news` で [Webhook のカスタム通知](https://document.microcms.io/manual/webhook-setting)にその URL を登録し、公開・更新・公開終了時に通知します。ビルドとデプロイが完了すると変更が反映されます。

ローカルで公開済みの記事を確認するには、[環境変数を設定](setup.md)してから `bun run dev` を実行し、表示された URL をブラウザで開きます。新着情報から記事を開き、本文と「新着情報に戻る」リンクを確認します。確認後は Ctrl+C で停止してから同じターミナルを使います。

## 4. 変更を検証する

ブラウザで変更を確認したら、開発サーバーを起動したターミナルで Ctrl+C を押して停止し、次のコマンドを実行します。

```sh
bun run check
bun run build
```

`check` は次の順で進み、最初の失敗で止まります。後続の検査は個別に実行できます。`build` は別のコマンドです。

| 個別のコマンド         | エラーが出たら                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bun run lint`         | 指摘された行とルール名を確認します。`bun run lint:fix` はプロジェクト全体の自動修正を行うため、実行後に差分を確認します。                          |
| `bun run format:check` | 今回の 2 ファイルだけを整形するには `bun oxfmt --write src/pages/index.astro src/pages/about.astro` を実行します。                                 |
| `bun run typecheck`    | エラーのファイル名と行番号を確認します。TypeScript 7.0 の非対応メッセージが出たら[既知の問題](setup.md#型チェックが開始できない場合)を確認します。 |

ビルドが成功したら `bun run preview` を実行し、**プレビュー側に表示された URL** で次の項目を確認します。

- [ ] トップページの「学院案内」から `/about/` に移動できる。
- [ ] `/about/` を再読み込みしても「学院案内」の見出しが表示される。
- [ ] 「トップページへ戻る」で `/` に戻れる。
- [ ] スマートフォン幅とデスクトップ幅で文字やリンクが画面からはみ出さない。
- [ ] Tab キーでリンクに移動でき、Enter キーで開ける。

プレビューは Ctrl+C で終了します。修正したら再度ビルドしてからプレビューを起動します。

## 5. 差分を確認してコミットする

```sh
git status --short
git diff
```

`??` は新規の未追跡ファイルです。この段階の `git diff` には新規ファイルの内容が出ないため、対象を指定してステージした後にもう一度確認します。

```sh
git add src/pages/index.astro src/pages/about.astro
git diff --cached --stat
git diff --cached
git diff --cached --check
```

意図しないファイルが含まれていたら、`git restore --staged ファイル名` でローカルの編集を残したままステージから外せます。ステージ後に修正したファイルは再度 `git add` します。

[コミットルール](commit.md)に沿って変更を記録し、作業ブランチを GitHub に送ります。

```sh
git commit -m "feat(about): 学院案内ページとトップページからのリンクを追加"
git push -u origin feat/academy-guide
```

## 6. プルリクエストを作成する

[GitHub の Pull requests](https://github.com/ruacadmy/website/pulls) から新しい PR を作り、取り込み先を `main`、比較元を `feat/academy-guide` にします。差分が意図したファイルだけか確認します。

本文には次の例を使えます。チェック欄は実際の結果に合わせて更新し、失敗した検査や未実施の項目には理由を添えます。

```md
## 目的

トップページから学院案内を読めるようにする。

## 変更内容

- 学院案内ページを追加
- トップページと学院案内を相互にリンク

## 確認結果

- [ ] bun run check
- [ ] bun run build
- [ ] プレビューで両ページを往復し、学院案内を再読み込み
- [ ] スマートフォン幅とデスクトップ幅で表示を確認
```

レビューで修正が必要になったら、同じ作業ブランチで修正と検証を行い、追加コミットを作って `git push` します。既存の PR に反映されます。

## 7. マージ後にローカルを更新する

GitHub で PR がマージされたことを確認し、`git status --short` で未コミットの変更が残っていないことを確認します。

```sh
git switch main
git pull --ff-only origin main
```

次の作業は更新した `main` から新しいブランチを作って始めます。
