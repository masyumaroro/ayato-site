// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages で公開する場合の URL
  site: 'https://masyumaroro.github.io',
  // リポジトリ名が「masyumaroro.github.io」以外のときは、次の行のコメントを外してリポジトリ名を入れてください
  base: '/ayato-site',
  build: {
    // CSS を HTML に埋め込み、1ファイルで完結させます
    inlineStylesheets: 'always',
  },
});
