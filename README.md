# 西囿綾翔 自己紹介サイト

Astro で作った、1ページの自己紹介サイトです。デザインは Raycast（raycast.com）のサイトを参考にしています。
トップのランチャー風の画面では、制作物・技術・プロフィールを検索できます（`/` で検索、`↑` `↓` で選択、`Enter` で開く）。

## 使っている技術

| 役割 | 技術 | 選んだ理由 |
| --- | --- | --- |
| フレームワーク | Astro 7 | 文章中心のサイト向けで、JavaScript をほとんど出さずに速く表示できるため |
| 言語 | TypeScript | 載せる内容（`profile.ts`）の書き間違いに気づきやすくするため |
| スタイル | 手書きの CSS | Tailwind などのテンプレート的な見た目を避けるため |
| フォント | Inter／Noto Sans JP（Google Fonts） | 参考サイトに近い端正な欧文と、読みやすい和文の組み合わせ |
| 公開 | GitHub Pages（GitHub Actions で自動デプロイ） | 無料で、push するだけで公開できるため |

## 手元で動かす

Node.js 22.23.4 以上が必要です。

```bash
npm install
npm run dev      # http://localhost:4321 で確認
npm run build    # dist/ に公開用ファイルを出力
```

## 内容を書き換える

載せている文章はすべて `src/data/profile.ts` にまとめています。

- `profile`：名前・所属・冒頭の文章
- `values`：大切にしていること（キーキャップ付きの4項目）
- `works`：制作物（先頭の1件を大きく表示）。トップの検索画面にも自動で載ります
- `ideas`：今後の構想
- `languages` / `tools` / `studies`：できること・大学で学んでいること
- `facts`：プロフィール（検索画面にも載ります）
- `profile.email`：公開してよいメールアドレスを入れると、連絡先に表示されます

アイコンの色は `hues` から選べます（amber、red、teal、violet、blue、green、slate）。

## 公開する（GitHub Pages）

1. GitHub に新しいリポジトリを作ります。
   - リポジトリ名を `masyumaroro.github.io` にすると、`https://masyumaroro.github.io/` で公開されます。
   - 別の名前（例：`ayato-site`）にした場合は、`astro.config.mjs` の `base` のコメントを外してリポジトリ名を入れてください。URL は `https://masyumaroro.github.io/ayato-site/` になります。
2. このフォルダを push します。

   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/masyumaroro/リポジトリ名.git
   git push -u origin main
   ```

3. リポジトリの Settings → Pages を開き、Source を「GitHub Actions」にします。
4. 以降は main に push するたびに自動で公開されます。

### Cloudflare Pages で公開する場合

GitHub のリポジトリを Cloudflare Pages につなぎ、ビルドコマンドを `npm run build`、出力ディレクトリを `dist` に設定すれば公開できます。この場合 `base` の設定は不要です。

## ファイル構成

```
src/
  data/profile.ts        載せる内容
  layouts/Base.astro     <head>（タイトル・フォント・ファビコン）
  components/Palette.astro ランチャー風の検索画面（絞り込み・キーボード操作）
  pages/index.astro      ページ全体の構成
  styles/global.css      見た目
.github/workflows/deploy.yml  GitHub Pages への自動デプロイ
```
