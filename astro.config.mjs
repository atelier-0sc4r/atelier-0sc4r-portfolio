// @ts-check
import { defineConfig } from 'astro/config';
import remarkBreaks from 'remark-breaks';

// 公開URL（サブドメイン確定後に SITE_URL を GitHub の Variables に設定）
const site = process.env.SITE_URL || 'https://atelier04.mine-de.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  // 本文の改行：1 回の改行は行間なしの改行（<br>）、空行は行間ありの段落
  markdown: {
    remarkPlugins: [remarkBreaks],
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
