# 響立うなうな学院ホームページ

響立うなうな学院の公式ホームページです。Astro で構築し、依存関係の管理と開発コマンドの実行には Bun を使います。

## 開発を始める

Node.js 22.23.4 以上と Bun 1.4.4 以上を用意し、プロジェクトのルートで次のコマンドを実行します。

```sh
bun install
bun run dev
```

起動時に表示された URL をブラウザで開きます。停止するには、起動したターミナルで Ctrl+C を押します。

初回の準備は[セットアップガイド](docs/setup.md)を参照してください。ページの追加から動作確認、コミット、プルリクエスト作成までの手順は[開発ガイド](docs/development.md)にまとめています。

AI を使って開発や記事の作成を行う場合は、作業前に [AI 利用ルール](docs/ai.md) を確認してください。

## よく使うコマンド

| コマンド               | 内容                                     |
| ---------------------- | ---------------------------------------- |
| `bun run dev`          | 開発サーバーを起動                       |
| `bun run check`        | lint、書式チェック、型チェックを順に実行 |
| `bun run lint`         | Oxlint でコードを検査                    |
| `bun run lint:fix`     | Oxlint で自動修正できる問題を修正        |
| `bun run format:check` | Oxfmt で書式を確認                       |
| `bun run format`       | Oxfmt でファイルを整形                   |
| `bun run typecheck`    | Astro の型エラーなどを確認               |
| `bun run build`        | 公開用ファイルを `dist/` に出力          |
| `bun run preview`      | 直近のビルド結果をローカルで表示         |

## 主なファイルとディレクトリ

新着情報は [microCMS で管理](docs/development.md#新着情報を追加する)します。ローカルで記事を表示するには、[.env.example](.env.example) をコピーし、[セットアップガイド](docs/setup.md)に沿って `.env` を設定します。

| パス                                           | 内容                                             |
| ---------------------------------------------- | ------------------------------------------------ |
| [src/pages/index.astro](src/pages/index.astro) | トップページ（`/`）                              |
| [public/](public/)                             | ファビコンなど、そのまま配信する静的ファイル     |
| [astro.config.mjs](astro.config.mjs)           | Astro の設定                                     |
| [package.json](package.json)                   | 開発コマンド、依存関係、Node.js のバージョン要件 |

## 変更をコミットする

`main` から作業用ブランチを作成します。コミットメッセージは Conventional Commits に沿って、たとえば `docs(setup): 開発サーバーの停止手順を追加` と書きます。

変更の種類や対象範囲の選び方は[コミットルール](docs/commit.md)を参照してください。
