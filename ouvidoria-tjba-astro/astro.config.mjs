import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Altere o campo "site" para o domínio final no Cloudflare Pages ou domínio próprio
export default defineConfig({
  site: 'https://ouvidoria-tjba.pages.dev',
  output: 'static',
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'pt-BR',
        locales: {
          'pt-BR': 'pt-BR',
        },
      },
    }),
  ],
  compressHTML: true,
});
