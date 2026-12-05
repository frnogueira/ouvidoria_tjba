# Ouvidoria Judicial do TJBA — Portal em Astro

Site institucional desenvolvido em **Astro + Tailwind CSS** com SEO técnico completo, Sitemap automático e dados estruturados **Schema.org (JSON-LD)**.

## Páginas incluídas
- `/` — Início (Hero institucional, pilares, serviços em destaque e FAQ com `FAQPage` Schema)
- `/sobre` — Sobre a Ouvidoria (Missão, Visão, Valores, Competências, Base Legal e `AboutPage` Schema)
- `/servicos` — Carta de Serviços com filtro interativo e `ItemList`/`Service` Schema
- `/contato` — Formulário eletrônico com modo anônimo, geração de protocolo e `ContactPage` Schema

## Executar localmente
```bash
npm install
npm run dev
```

## Deploy no GitHub + Cloudflare Pages
1. Suba esta pasta para um repositório no GitHub.
2. No painel do **Cloudflare Pages**, clique em **Create a project > Connect to Git**.
3. Selecione o repositório e configure:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Atualize a propriedade `site` em `astro.config.mjs` e `src/data/siteConfig.ts` com a URL gerada pelo Cloudflare Pages.
