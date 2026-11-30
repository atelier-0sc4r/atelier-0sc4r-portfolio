// @ts-check
import { defineConfig } from 'astro/config';

// 公開URL（サブドメイン確定後に SITE_URL を GitHub の Variables に設定）
const site = process.env.SITE_URL || 'https://atelier04.mine-de.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
