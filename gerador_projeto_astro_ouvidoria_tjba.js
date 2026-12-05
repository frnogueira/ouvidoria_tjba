/**
 * ============================================================================
 * GERADOR DE PROJETO ASTRO — OUVIDORIA JUDICIAL DO TJBA
 * ============================================================================
 * Este script autocontido cria toda a estrutura de um site institucional
 * profissional em Astro + Tailwind CSS + Sitemap + SEO Completo + Schema.org.
 *
 * Como usar:
 *   1. Salve este arquivo em uma pasta vazia.
 *   2. Execute no terminal: node gerar-projeto-astro.mjs
 *   3. Entre na pasta criada: cd ouvidoria-tjba-astro
 *   4. Instale as dependências: npm install
 *   5. Inicie o servidor local: npm run dev
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(process.cwd(), 'ouvidoria-tjba-astro');

/**
 * Função auxiliar para criar diretórios recursivamente e gravar arquivos UTF-8.
 * @param {string} relativePath - Caminho relativo à raiz do projeto Astro
 * @param {string} content - Conteúdo textual do arquivo
 */
function criarArquivo(relativePath, content) {
  const fullPath = path.join(ROOT_DIR, relativePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, content.trimStart(), 'utf-8');
  console.log(`✅ Criado: ${relativePath}`);
}

// ============================================================================
// DEFINIÇÃO DE TODOS OS ARQUIVOS DO PROJETO ASTRO
// ============================================================================

const arquivos = {
  // --------------------------------------------------------------------------
  // 1. package.json
  // --------------------------------------------------------------------------
  'package.json': `{
  "name": "ouvidoria-judicial-tjba",
  "type": "module",
  "version": "1.0.0",
  "description": "Portal Institucional da Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia em Astro",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.2.1",
    "@astrojs/tailwind": "^5.1.2",
    "astro": "^4.16.0",
    "tailwindcss": "^3.4.14"
  }
}
`,

  // --------------------------------------------------------------------------
  // 2. astro.config.mjs
  // --------------------------------------------------------------------------
  'astro.config.mjs': `import { defineConfig } from 'astro/config';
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
`,

  // --------------------------------------------------------------------------
  // 3. tailwind.config.mjs
  // --------------------------------------------------------------------------
  'tailwind.config.mjs': `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        tjba: {
          dark: '#0f2942',
          primary: '#1e3a5f',
          light: '#2b5080',
          gold: '#c59d5f',
          goldHover: '#b0894c',
          bg: '#f8fafc',
        },
      },
    },
  },
  plugins: [],
};
`,

  // --------------------------------------------------------------------------
  // 4. public/robots.txt
  // --------------------------------------------------------------------------
  'public/robots.txt': `User-agent: *
Allow: /

Sitemap: https://ouvidoria-tjba.pages.dev/sitemap-index.xml
`,

  // --------------------------------------------------------------------------
  // 5. public/favicon.svg
  // --------------------------------------------------------------------------
  'public/favicon.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#0f2942"/>
  <path d="M32 14v34M20 48h24M18 22h28" stroke="#c59d5f" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M18 22l-5 12h10l-5-12zM46 22l-5 12h10l-5-12z" stroke="#c59d5f" stroke-width="2.5" stroke-linejoin="round" fill="#c59d5f" fill-opacity="0.25"/>
</svg>
`,

  // --------------------------------------------------------------------------
  // 6. src/data/siteConfig.ts (Configurações globais e dados institucionais)
  // --------------------------------------------------------------------------
  'src/data/siteConfig.ts': `export const SITE = {
  name: 'Ouvidoria Judicial — TJBA',
  shortName: 'Ouvidoria TJBA',
  institution: 'Tribunal de Justiça do Estado da Bahia',
  url: 'https://ouvidoria-tjba.pages.dev',
  locale: 'pt_BR',
  defaultTitle: 'Ouvidoria Judicial do TJBA | Canal Oficial de Atendimento ao Cidadão',
  defaultDescription:
    'Portal da Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia (TJBA). Registre reclamações, denúncias, solicitações de informação (LAI), sugestões e elogios com transparência e sigilo.',
  ogImage: 'https://placehold.co/1200x630/0f2942/c59d5f?text=Ouvidoria+Judicial+TJBA',
  contact: {
    phone: '0800 000 0000',
    phoneLocal: '(71) 3372-0000',
    email: 'ouvidoria.demo@tjba.jus.br',
    address: '5ª Avenida do CAB, nº 560, Sala da Ouvidoria, Centro Administrativo da Bahia',
    city: 'Salvador',
    state: 'BA',
    postalCode: '41745-971',
    hours: 'Segunda a sexta-feira, das 08h às 18h',
  },
};

export interface BreadcrumbItem {
  name: string;
  url: string;
}
`,

  // --------------------------------------------------------------------------
  // 7. src/components/SeoSchema.astro (SEO Completo + JSON-LD Schema.org)
  // --------------------------------------------------------------------------
  'src/components/SeoSchema.astro': `---
import { SITE, type BreadcrumbItem } from '../data/siteConfig';

interface Props {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  extraSchema?: Record<string, unknown> | Record<string, unknown>[];
}

const {
  title = SITE.defaultTitle,
  description = SITE.defaultDescription,
  canonicalPath = Astro.url.pathname,
  ogType = 'website',
  breadcrumbs = [],
  extraSchema,
} = Astro.props;

const canonicalUrl = new URL(canonicalPath, SITE.url).toString();
const fullTitle = title.includes('TJBA') ? title : \`\${title} | \${SITE.name}\`;

// Schema base da Organização Governamental (Ouvidoria Judicial do TJBA)
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'GovernmentOrganization',
  '@id': \`\${SITE.url}/#organization\`,
  name: 'Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia',
  alternateName: 'Ouvidoria Judicial TJBA',
  url: SITE.url,
  logo: \`\${SITE.url}/favicon.svg\`,
  description: SITE.defaultDescription,
  parentOrganization: {
    '@type': 'GovernmentOrganization',
    name: 'Tribunal de Justiça do Estado da Bahia (TJBA)',
    url: 'https://www.tjba.jus.br',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.contact.address,
    addressLocality: SITE.contact.city,
    addressRegion: SITE.contact.state,
    postalCode: SITE.contact.postalCode,
    addressCountry: 'BR',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+55-71-3372-0000',
      contactType: 'customer service',
      areaServed: 'BR-BA',
      availableLanguage: ['Portuguese'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    },
  ],
};

// Schema do WebSite
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': \`\${SITE.url}/#website\`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: 'pt-BR',
  publisher: {
    '@id': \`\${SITE.url}/#organization\`,
  },
};

// Schema de BreadcrumbList (quando informado)
const breadcrumbSchema =
  breadcrumbs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: new URL(item.url, SITE.url).toString(),
        })),
      }
    : null;

const schemas: Record<string, unknown>[] = [organizationSchema, websiteSchema];
if (breadcrumbSchema) schemas.push(breadcrumbSchema);
if (extraSchema) {
  if (Array.isArray(extraSchema)) {
    schemas.push(...extraSchema);
  } else {
    schemas.push(extraSchema);
  }
}
---

<!-- Meta Tags Essenciais de SEO -->
<title>{fullTitle}</title>
<meta name="description" content={description} />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="author" content={SITE.institution} />
<meta name="theme-color" content="#0f2942" />
<link rel="canonical" href={canonicalUrl} />

<!-- Open Graph / Facebook / WhatsApp -->
<meta property="og:type" content={ogType} />
<meta property="og:locale" content={SITE.locale} />
<meta property="og:site_name" content={SITE.name} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonicalUrl} />
<meta property="og:image" content={SITE.ogImage} />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={fullTitle} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={SITE.ogImage} />

<!-- Dados Estruturados Schema.org (JSON-LD) -->
{schemas.map((schema) => (
  <script type="application/ld+json" set:html={JSON.stringify(schema)} />
))}
`,

  // --------------------------------------------------------------------------
  // 8. src/components/Header.astro
  // --------------------------------------------------------------------------
  'src/components/Header.astro': `---
const currentPath = Astro.url.pathname.replace(/\\/$/, '') || '/';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre a Ouvidoria' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/contato', label: 'Contato e Manifestação' },
];
---

<!-- Faixa Institucional Superior -->
<div class="bg-amber-100 border-b border-amber-200 text-amber-950 text-xs py-2 px-4 text-center font-medium">
  Portal Institucional em Astro • Ambiente de Demonstração (Ouvidoria Judicial do TJBA)
</div>

<header class="sticky top-0 z-40 bg-tjba-dark text-white shadow-lg border-b border-tjba-gold/30">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-20">
      <!-- Marca Institucional -->
      <a href="/" class="flex items-center gap-3 group" aria-label="Página inicial da Ouvidoria Judicial do TJBA">
        <div class="w-11 h-11 rounded-xl bg-tjba-primary border border-tjba-gold/60 flex items-center justify-center shadow-inner group-hover:bg-tjba-gold/20 transition">
          <svg class="w-6 h-6 text-tjba-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
            <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
            <path d="M7 21h10"/>
            <path d="M12 3v18"/>
            <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
          </svg>
        </div>
        <div class="flex flex-col">
          <span class="text-base sm:text-lg font-bold tracking-tight leading-tight">Ouvidoria Judicial</span>
          <span class="text-[11px] font-semibold text-tjba-gold tracking-wider uppercase">TJBA • Poder Judiciário</span>
        </div>
      </a>

      <!-- Navegação Desktop -->
      <nav aria-label="Navegação principal" class="hidden md:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = currentPath === link.href;
          return (
            <a
              href={link.href}
              aria-current={isActive ? 'page' : undefined}
              class:list={[
                'px-3.5 py-2 rounded-lg text-sm font-medium transition',
                isActive
                  ? 'bg-white/15 text-tjba-gold font-semibold'
                  : 'text-slate-200 hover:text-white hover:bg-white/10',
              ]}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      <!-- Botão CTA Desktop -->
      <div class="hidden md:block">
        <a
          href="/contato#formulario"
          class="inline-flex items-center px-4 py-2.5 rounded-xl bg-tjba-gold hover:bg-tjba-goldHover text-tjba-dark font-bold text-sm shadow transition"
        >
          Registrar Manifestação
        </a>
      </div>

      <!-- Botão Mobile -->
      <button
        id="mobile-menu-toggle"
        type="button"
        aria-label="Abrir menu de navegação"
        aria-expanded="false"
        class="md:hidden p-2.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>

  <!-- Menu Mobile -->
  <div id="mobile-menu" class="hidden md:hidden bg-tjba-primary border-t border-white/10 px-4 pt-2 pb-4 space-y-1">
    {navLinks.map((link) => {
      const isActive = currentPath === link.href;
      return (
        <a
          href={link.href}
          aria-current={isActive ? 'page' : undefined}
          class:list={[
            'block px-3.5 py-2.5 rounded-lg text-sm font-medium transition',
            isActive ? 'bg-white/15 text-tjba-gold font-semibold' : 'text-white hover:bg-white/10',
          ]}
        >
          {link.label}
        </a>
      );
    })}
    <a
      href="/contato#formulario"
      class="block text-center mt-2 px-4 py-2.5 rounded-xl bg-tjba-gold text-tjba-dark font-bold text-sm"
    >
      Registrar Manifestação
    </a>
  </div>
</header>

<script>
  const btn = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      const isHidden = menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!isHidden));
    });
  }
</script>
`,

  // --------------------------------------------------------------------------
  // 9. src/components/Footer.astro
  // --------------------------------------------------------------------------
  'src/components/Footer.astro': `---
import { SITE } from '../data/siteConfig';
const currentYear = new Date().getFullYear();
---

<footer class="bg-tjba-dark text-slate-300 border-t-4 border-tjba-gold mt-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
      <div class="md:col-span-5 space-y-3">
        <h2 class="text-white font-bold text-lg">{SITE.name}</h2>
        <p class="text-sm text-slate-400 leading-relaxed">
          Órgão de comunicação direta entre a sociedade e o {SITE.institution}, atuando com transparência, ética, acessibilidade e proteção de dados pessoais (LGPD).
        </p>
        <p class="text-xs text-slate-400">
          {SITE.contact.address} — {SITE.contact.city}/{SITE.contact.state} • CEP {SITE.contact.postalCode}
        </p>
      </div>

      <div class="md:col-span-3">
        <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-3">Navegação</h3>
        <ul class="space-y-2 text-sm">
          <li><a href="/" class="hover:text-tjba-gold transition">Início</a></li>
          <li><a href="/sobre" class="hover:text-tjba-gold transition">Sobre a Ouvidoria</a></li>
          <li><a href="/servicos" class="hover:text-tjba-gold transition">Carta de Serviços</a></li>
          <li><a href="/contato" class="hover:text-tjba-gold transition">Contato e Manifestação</a></li>
        </ul>
      </div>

      <div class="md:col-span-4">
        <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-3">Atendimento</h3>
        <ul class="space-y-2 text-sm text-slate-300">
          <li><strong>Teleatendimento:</strong> {SITE.contact.phone}</li>
          <li><strong>Telefone Local:</strong> {SITE.contact.phoneLocal}</li>
          <li><strong>E-mail:</strong> {SITE.contact.email}</li>
          <li class="text-xs text-slate-400 pt-1">{SITE.contact.hours}</li>
        </ul>
      </div>
    </div>

    <div class="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
      <p>&copy; {currentYear} {SITE.institution}. Protótipo institucional em Astro.</p>
      <p>Resolução CNJ nº 432/2021 • LAI nº 12.527/2011 • LGPD nº 13.709/2018</p>
    </div>
  </div>
</footer>
`,

  // --------------------------------------------------------------------------
  // 10. src/layouts/BaseLayout.astro
  // --------------------------------------------------------------------------
  'src/layouts/BaseLayout.astro': `---
import SeoSchema from '../components/SeoSchema.astro';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import type { BreadcrumbItem } from '../data/siteConfig';

interface Props {
  title?: string;
  description?: string;
  canonicalPath?: string;
  breadcrumbs?: BreadcrumbItem[];
  extraSchema?: Record<string, unknown> | Record<string, unknown>[];
}

const { title, description, canonicalPath, breadcrumbs, extraSchema } = Astro.props;
---

<!doctype html>
<html lang="pt-BR" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <SeoSchema
      title={title}
      description={description}
      canonicalPath={canonicalPath}
      breadcrumbs={breadcrumbs}
      extraSchema={extraSchema}
    />
  </head>
  <body class="bg-tjba-bg text-slate-800 font-sans antialiased min-h-screen flex flex-col selection:bg-tjba-gold selection:text-white">
    <Header />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </body>
</html>
`,

  // --------------------------------------------------------------------------
  // 11. src/pages/index.astro (Página Inicial)
  // --------------------------------------------------------------------------
  'src/pages/index.astro': `---
import BaseLayout from '../layouts/BaseLayout.astro';

const faqItems = [
  {
    q: 'Qual é o papel da Ouvidoria Judicial do TJBA?',
    a: 'A Ouvidoria Judicial recebe, examina e encaminha reclamações, denúncias, pedidos de informação, sugestões e elogios relacionados aos serviços prestados pelo Poder Judiciário da Bahia.',
  },
  {
    q: 'Posso registrar uma manifestação de forma anônima?',
    a: 'Sim. O formulário eletrônico permite o registro anônimo, garantindo a proteção da identidade do manifestante em conformidade com a LGPD.',
  },
  {
    q: 'Qual é o prazo legal para resposta?',
    a: 'O prazo padrão é de até 20 dias úteis, prorrogável por mais 10 dias mediante justificativa, seguindo a Lei de Acesso à Informação (Lei nº 12.527/2011).',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};
---

<BaseLayout
  title="Início | Ouvidoria Judicial do TJBA"
  description="Canal oficial de comunicação entre o cidadão e o Tribunal de Justiça do Estado da Bahia. Registre manifestações, consulte protocolos e conheça a Carta de Serviços."
  breadcrumbs={[{ name: 'Início', url: '/' }]}
  extraSchema={faqSchema}
>
  <!-- Hero Institucional -->
  <section class="relative bg-gradient-to-br from-tjba-dark via-tjba-primary to-tjba-dark text-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div class="max-w-3xl">
        <span class="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-tjba-gold/40 text-tjba-gold text-xs font-bold uppercase tracking-wider mb-5">
          Tribunal de Justiça do Estado da Bahia
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-6">
          Ouvidoria Judicial: sua voz direta na Justiça Baiana.
        </h1>
        <p class="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
          Atuamos com transparência, imparcialidade e autonomia para acolher manifestações, promover a melhoria contínua dos serviços judiciais e assegurar o acesso à informação.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          <a
            href="/contato#formulario"
            class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-tjba-gold hover:bg-tjba-goldHover text-tjba-dark font-bold text-sm sm:text-base shadow-lg transition"
          >
            Registrar Manifestação
          </a>
          <a
            href="/servicos"
            class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition"
          >
            Conhecer Serviços
          </a>
        </div>
      </div>

      <!-- Pilares Institucionais -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
        <div class="bg-white/10 border border-white/15 rounded-2xl p-5">
          <h2 class="font-bold text-tjba-gold text-sm uppercase tracking-wider">Transparência</h2>
          <p class="text-xs text-slate-200 mt-2 leading-relaxed">Acesso público a informações institucionais e prestação de contas permanente (LAI).</p>
        </div>
        <div class="bg-white/10 border border-white/15 rounded-2xl p-5">
          <h2 class="font-bold text-tjba-gold text-sm uppercase tracking-wider">Sigilo e LGPD</h2>
          <p class="text-xs text-slate-200 mt-2 leading-relaxed">Proteção rigorosa dos dados pessoais e opção de manifestação totalmente anônima.</p>
        </div>
        <div class="bg-white/10 border border-white/15 rounded-2xl p-5">
          <h2 class="font-bold text-tjba-gold text-sm uppercase tracking-wider">Prazos Claros</h2>
          <p class="text-xs text-slate-200 mt-2 leading-relaxed">Respostas conclusivas em até 20 dias úteis com acompanhamento por protocolo.</p>
        </div>
        <div class="bg-white/10 border border-white/15 rounded-2xl p-5">
          <h2 class="font-bold text-tjba-gold text-sm uppercase tracking-wider">Resolutividade</h2>
          <p class="text-xs text-slate-200 mt-2 leading-relaxed">Articulação direta com varas, comarcas e unidades administrativas do TJBA.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Principais Serviços -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <span class="text-xs font-bold uppercase tracking-widest text-tjba-gold">Carta de Serviços</span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-tjba-dark mt-1">Como podemos ajudar você?</h2>
      </div>
      <a href="/servicos" class="text-sm font-bold text-tjba-primary hover:text-tjba-gold transition">
        Ver todos os serviços &rarr;
      </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
        <span class="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold mb-4">Reclamação & Celeridade</span>
        <h3 class="text-lg font-bold text-tjba-dark mb-2">Andamento e Atendimento</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">
          Comunique demora excessiva em processos judiciais ou insatisfação com serviços prestados em unidades do 1º e 2º graus.
        </p>
        <a href="/contato#formulario" class="text-xs font-bold text-tjba-primary hover:underline">Registrar agora &rarr;</a>
      </article>

      <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
        <span class="inline-block px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 text-xs font-bold mb-4">Acesso à Informação</span>
        <h3 class="text-lg font-bold text-tjba-dark mb-2">Serviço de Informação (SIC)</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">
          Solicite dados públicos, documentos administrativos, contratos ou informações institucionais garantidas pela LAI.
        </p>
        <a href="/contato#formulario" class="text-xs font-bold text-tjba-primary hover:underline">Solicitar informação &rarr;</a>
      </article>

      <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
        <span class="inline-block px-2.5 py-1 rounded-lg bg-red-100 text-red-900 text-xs font-bold mb-4">Integridade</span>
        <h3 class="text-lg font-bold text-tjba-dark mb-2">Denúncias Sigilosas</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">
          Relate irregularidades administrativas ou condutas inadequadas com opção de sigilo ou anonimato absoluto.
        </p>
        <a href="/contato#formulario" class="text-xs font-bold text-tjba-primary hover:underline">Enviar denúncia &rarr;</a>
      </article>
    </div>
  </section>

  <!-- Perguntas Frequentes -->
  <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="text-center mb-8">
      <span class="text-xs font-bold uppercase tracking-widest text-tjba-gold">Tira-Dúvidas</span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-tjba-dark mt-1">Perguntas Frequentes</h2>
    </div>
    <div class="space-y-3">
      {faqItems.map((item) => (
        <details class="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <summary class="font-bold text-sm sm:text-base text-tjba-dark cursor-pointer list-none flex items-center justify-between gap-4">
            <span>{item.q}</span>
            <span class="text-tjba-gold group-open:rotate-180 transition-transform">&#9662;</span>
          </summary>
          <p class="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  </section>
</BaseLayout>
`,

  // --------------------------------------------------------------------------
  // 12. src/pages/sobre.astro (Página Sobre)
  // --------------------------------------------------------------------------
  'src/pages/sobre.astro': `---
import BaseLayout from '../layouts/BaseLayout.astro';
import { SITE } from '../data/siteConfig';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'Sobre a Ouvidoria Judicial do TJBA',
  url: \`\${SITE.url}/sobre\`,
  description: 'Conheça a missão, visão, valores, competências e base legal da Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia.',
};
---

<BaseLayout
  title="Sobre a Ouvidoria"
  description="Conheça a missão, visão, valores, competências e o marco legal da Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia (TJBA)."
  breadcrumbs={[
    { name: 'Início', url: '/' },
    { name: 'Sobre a Ouvidoria', url: '/sobre' },
  ]}
  extraSchema={aboutSchema}
>
  <!-- Cabeçalho da Página -->
  <section class="bg-tjba-dark text-white py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="text-xs text-slate-300 mb-3">
        <a href="/" class="hover:text-tjba-gold">Início</a>
        <span class="mx-2">/</span>
        <span class="text-tjba-gold font-semibold">Sobre a Ouvidoria</span>
      </nav>
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Sobre a Ouvidoria Judicial</h1>
      <p class="text-slate-300 text-base mt-3 max-w-2xl">
        Instrumento democrático de participação social, escuta qualificada e aprimoramento da prestação jurisdicional na Bahia.
      </p>
    </div>
  </section>

  <!-- Missão, Visão e Valores -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
        <h2 class="text-lg font-extrabold text-tjba-dark mb-2">Missão</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Promover a interlocução transparente e eficiente entre o cidadão e o Tribunal de Justiça do Estado da Bahia, contribuindo para o aperfeiçoamento dos serviços judiciais.
        </p>
      </div>
      <div class="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
        <h2 class="text-lg font-extrabold text-tjba-dark mb-2">Visão</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Ser referência nacional em escuta ativa, acessibilidade digital e resolutividade no âmbito das ouvidorias do Poder Judiciário brasileiro.
        </p>
      </div>
      <div class="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
        <h2 class="text-lg font-extrabold text-tjba-dark mb-2">Valores</h2>
        <p class="text-sm text-slate-600 leading-relaxed">
          Ética, imparcialidade, transparência, celeridade, empatia no atendimento e respeito integral aos direitos fundamentais e à proteção de dados.
        </p>
      </div>
    </div>

    <!-- Competências e Limites de Atuação -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
        <h2 class="text-xl font-extrabold text-tjba-dark mb-4">O que a Ouvidoria faz</h2>
        <ul class="space-y-3 text-sm text-slate-700 list-disc pl-5">
          <li>Recebe reclamações, denúncias, elogios, sugestões e pedidos de informação (e-SIC/LAI).</li>
          <li>Encaminha demandas às unidades judiciais e administrativas competentes e monitora os prazos.</li>
          <li>Produz relatórios gerenciais e estatísticos para subsidiar a alta administração do TJBA.</li>
          <li>Garante atendimento acessível e proteção aos dados pessoais do manifestante.</li>
        </ul>
      </div>

      <div class="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 class="text-xl font-extrabold text-tjba-dark mb-4">Limites de Atuação</h2>
        <ul class="space-y-3 text-sm text-slate-700 list-disc pl-5">
          <li>Não possui competência jurisdicional para alterar, suspender ou revisar decisões judiciais.</li>
          <li>Não presta consultoria jurídica nem substitui a atuação de advogados ou da Defensoria Pública.</li>
          <li>Não atua como instância recursal de processos em tramitação.</li>
          <li>Demandas disciplinares graves são encaminhadas à Corregedoria competente.</li>
        </ul>
      </div>
    </div>

    <!-- Base Legal -->
    <div class="bg-tjba-primary text-white rounded-2xl p-8">
      <h2 class="text-xl font-bold text-tjba-gold mb-3">Base Legal e Normativa</h2>
      <p class="text-sm text-slate-200 leading-relaxed">
        A atuação da Ouvidoria Judicial observa a <strong>Resolução CNJ nº 432/2021</strong> (atribuições e funcionamento das Ouvidorias do Poder Judiciário), a <strong>Lei nº 12.527/2011</strong> (Lei de Acesso à Informação — LAI), a <strong>Lei nº 13.460/2017</strong> (Código de Defesa dos Usuários de Serviços Públicos) e a <strong>Lei nº 13.709/2018</strong> (Lei Geral de Proteção de Dados — LGPD).
      </p>
    </div>
  </section>
</BaseLayout>
`,

  // --------------------------------------------------------------------------
  // 13. src/pages/servicos.astro (Página de Serviços)
  // --------------------------------------------------------------------------
  'src/pages/servicos.astro': `---
import BaseLayout from '../layouts/BaseLayout.astro';
import { SITE } from '../data/siteConfig';

const servicos = [
  {
    id: 'reclamacao',
    categoria: 'Atendimento',
    titulo: 'Reclamação',
    prazo: 'Até 20 dias úteis',
    descricao: 'Demonstração de insatisfação relativa à prestação de serviço judicial ou administrativo nas comarcas e unidades do TJBA.',
  },
  {
    id: 'celeridade',
    categoria: 'Processual',
    titulo: 'Pedido de Celeridade Processual',
    prazo: 'Até 20 dias úteis',
    descricao: 'Solicitação de verificação sobre processos com excesso de prazo para despacho, decisão ou cumprimento de ato cartorário.',
  },
  {
    id: 'informacao',
    categoria: 'Transparência',
    titulo: 'Solicitação de Informação (LAI / e-SIC)',
    prazo: 'Até 20 dias úteis',
    descricao: 'Requerimento de acesso a dados públicos, documentos administrativos, estatísticas ou orientações institucionais.',
  },
  {
    id: 'denuncia',
    categoria: 'Integridade',
    titulo: 'Denúncia',
    prazo: 'Análise prioritária',
    descricao: 'Comunicação de prática de ato ilícito, irregularidade administrativa ou conduta incompatível com o serviço público, com opção anônima.',
  },
  {
    id: 'elogio',
    categoria: 'Reconhecimento',
    titulo: 'Elogio',
    prazo: 'Registro imediato',
    descricao: 'Reconhecimento e satisfação pelo bom atendimento prestado por magistrados, servidores ou colaboradores do Tribunal.',
  },
  {
    id: 'sugestao',
    categoria: 'Participação',
    titulo: 'Sugestão de Melhoria',
    prazo: 'Até 20 dias úteis',
    descricao: 'Proposição de ideias ou aprimoramentos para os serviços presenciais e digitais oferecidos pelo Poder Judiciário baiano.',
  },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Carta de Serviços da Ouvidoria Judicial do TJBA',
  url: \`\${SITE.url}/servicos\`,
  itemListElement: servicos.map((s, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: s.titulo,
      description: s.descricao,
      provider: {
        '@id': \`\${SITE.url}/#organization\`,
      },
      areaServed: {
        '@type': 'State',
        name: 'Bahia',
      },
    },
  })),
};
---

<BaseLayout
  title="Serviços e Carta de Atendimento"
  description="Conheça todos os serviços oferecidos pela Ouvidoria Judicial do TJBA: reclamações, celeridade processual, denúncias, pedidos de informação (LAI), sugestões e elogios."
  breadcrumbs={[
    { name: 'Início', url: '/' },
    { name: 'Serviços', url: '/servicos' },
  ]}
  extraSchema={serviceSchema}
>
  <section class="bg-tjba-dark text-white py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="text-xs text-slate-300 mb-3">
        <a href="/" class="hover:text-tjba-gold">Início</a>
        <span class="mx-2">/</span>
        <span class="text-tjba-gold font-semibold">Serviços</span>
      </nav>
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Carta de Serviços</h1>
      <p class="text-slate-300 text-base mt-3 max-w-2xl">
        Consulte os tipos de manifestações acolhidos pela Ouvidoria Judicial, prazos estimados e como acionar cada atendimento.
      </p>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <!-- Filtro de Categoria -->
    <div class="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filtrar serviços por categoria">
      <button type="button" data-filter="todos" class="filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-tjba-dark text-white transition">
        Todos
      </button>
      {['Atendimento', 'Processual', 'Transparência', 'Integridade', 'Reconhecimento', 'Participação'].map((cat) => (
        <button type="button" data-filter={cat} class="filter-btn px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-tjba-primary transition">
          {cat}
        </button>
      ))}
    </div>

    <!-- Grade de Serviços -->
    <div id="servicos-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {servicos.map((servico) => (
        <article
          data-categoria={servico.categoria}
          class="servico-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-tjba-gold transition"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-tjba-primary text-xs font-bold">
                {servico.categoria}
              </span>
              <span class="text-xs text-slate-500 font-medium">{servico.prazo}</span>
            </div>
            <h2 class="text-lg font-extrabold text-tjba-dark mb-2">{servico.titulo}</h2>
            <p class="text-sm text-slate-600 leading-relaxed">{servico.descricao}</p>
          </div>
          <div class="mt-6 pt-4 border-t border-slate-100">
            <a
              href={\`/contato?tipo=\${encodeURIComponent(servico.titulo)}#formulario\`}
              class="inline-flex items-center text-sm font-bold text-tjba-primary hover:text-tjba-gold transition"
            >
              Acionar este serviço &rarr;
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
</BaseLayout>

<script>
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.servico-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      buttons.forEach((b) => {
        b.classList.remove('bg-tjba-dark', 'text-white', 'font-bold');
        b.classList.add('bg-white', 'border', 'border-slate-200', 'text-slate-700', 'font-semibold');
      });
      btn.classList.remove('bg-white', 'border', 'border-slate-200', 'text-slate-700', 'font-semibold');
      btn.classList.add('bg-tjba-dark', 'text-white', 'font-bold');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-categoria');
        if (filter === 'todos' || cat === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
</script>
`,

  // --------------------------------------------------------------------------
  // 14. src/pages/contato.astro (Página de Contato e Manifestação)
  // --------------------------------------------------------------------------
  'src/pages/contato.astro': `---
import BaseLayout from '../layouts/BaseLayout.astro';
import { SITE } from '../data/siteConfig';

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contato e Registro de Manifestação — Ouvidoria Judicial do TJBA',
  url: \`\${SITE.url}/contato\`,
  description: 'Registre sua manifestação eletrônica na Ouvidoria Judicial do TJBA ou acesse os canais de atendimento telefônico, e-mail e presencial.',
};
---

<BaseLayout
  title="Contato e Manifestação"
  description="Entre em contato com a Ouvidoria Judicial do TJBA. Registre sua manifestação online com geração imediata de protocolo ou consulte nossos canais de atendimento."
  breadcrumbs={[
    { name: 'Início', url: '/' },
    { name: 'Contato e Manifestação', url: '/contato' },
  ]}
  extraSchema={contactSchema}
>
  <section class="bg-tjba-dark text-white py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="text-xs text-slate-300 mb-3">
        <a href="/" class="hover:text-tjba-gold">Início</a>
        <span class="mx-2">/</span>
        <span class="text-tjba-gold font-semibold">Contato e Manifestação</span>
      </nav>
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Contato e Registro de Manifestação</h1>
      <p class="text-slate-300 text-base mt-3 max-w-2xl">
        Utilize o formulário eletrônico abaixo para registrar sua demanda 24h por dia ou acione nossos canais presenciais e telefônicos.
      </p>
    </div>
  </section>

  <section id="formulario" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Formulário de Manifestação -->
      <div class="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <h2 class="text-xl font-extrabold text-tjba-dark mb-1">Formulário Eletrônico</h2>
        <p class="text-sm text-slate-500 mb-6">Preencha os campos obrigatórios para gerar seu número de protocolo.</p>

        <form id="ouvidoria-form" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="tipo" class="block text-xs font-bold uppercase text-slate-700 mb-1.5">Tipo de Manifestação *</label>
              <select id="tipo" required class="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-tjba-primary outline-none">
                <option value="Reclamação">Reclamação</option>
                <option value="Pedido de Celeridade Processual">Pedido de Celeridade Processual</option>
                <option value="Solicitação de Informação (LAI / e-SIC)">Solicitação de Informação (LAI / e-SIC)</option>
                <option value="Denúncia">Denúncia</option>
                <option value="Elogio">Elogio</option>
                <option value="Sugestão de Melhoria">Sugestão de Melhoria</option>
              </select>
            </div>
            <div>
              <label for="comarca" class="block text-xs font-bold uppercase text-slate-700 mb-1.5">Comarca / Unidade *</label>
              <input id="comarca" type="text" required placeholder="Ex: Salvador — 1ª Vara Cível" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-tjba-primary outline-none" />
            </div>
          </div>

          <!-- Toggle Anonimato -->
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <span class="block text-sm font-bold text-tjba-dark">Manifestação Anônima</span>
              <span class="text-xs text-slate-500">Seus dados pessoais não serão solicitados.</span>
            </div>
            <input id="anonimo" type="checkbox" class="w-5 h-5 accent-tjba-primary cursor-pointer" />
          </div>

          <div id="identificacao" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="nome" class="block text-xs font-bold uppercase text-slate-700 mb-1.5">Nome Completo *</label>
              <input id="nome" type="text" required placeholder="Seu nome completo" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-tjba-primary outline-none" />
            </div>
            <div>
              <label for="email" class="block text-xs font-bold uppercase text-slate-700 mb-1.5">E-mail *</label>
              <input id="email" type="email" required placeholder="seu@email.com.br" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-tjba-primary outline-none" />
            </div>
          </div>

          <div>
            <label for="mensagem" class="block text-xs font-bold uppercase text-slate-700 mb-1.5">Descrição da Manifestação *</label>
            <textarea id="mensagem" rows="5" required placeholder="Relate os fatos com clareza..." class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-tjba-primary outline-none resize-y"></textarea>
          </div>

          <button type="submit" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-tjba-dark hover:bg-tjba-primary text-white font-bold text-sm shadow transition">
            Enviar Manifestação
          </button>
        </form>

        <!-- Caixa de Confirmação (sem uso de alert) -->
        <div id="confirmacao-box" class="hidden mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
          <p class="font-bold text-sm">Manifestação registrada com sucesso!</p>
          <p class="text-xs mt-1">
            Número de protocolo gerado: <strong id="protocolo-gerado" class="font-mono text-base text-tjba-dark"></strong>
          </p>
        </div>
      </div>

      <!-- Canais Institucionais -->
      <aside class="lg:col-span-4 space-y-4">
        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 class="font-extrabold text-tjba-dark text-base mb-3">Canais Diretos</h3>
          <ul class="space-y-3 text-sm text-slate-600">
            <li><strong class="text-tjba-dark block">Teleatendimento Gratuito:</strong> {SITE.contact.phone}</li>
            <li><strong class="text-tjba-dark block">Telefone Local:</strong> {SITE.contact.phoneLocal}</li>
            <li><strong class="text-tjba-dark block">E-mail Institucional:</strong> {SITE.contact.email}</li>
            <li><strong class="text-tjba-dark block">Horário:</strong> {SITE.contact.hours}</li>
          </ul>
        </div>

        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 class="font-extrabold text-tjba-dark text-base mb-2">Atendimento Presencial</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            {SITE.contact.address}<br />
            {SITE.contact.city} — {SITE.contact.state}<br />
            CEP: {SITE.contact.postalCode}
          </p>
        </div>
      </aside>
    </div>
  </section>
</BaseLayout>

<script>
  const form = document.getElementById('ouvidoria-form');
  const anonimo = document.getElementById('anonimo');
  const identificacao = document.getElementById('identificacao');
  const nome = document.getElementById('nome');
  const email = document.getElementById('email');
  const tipoSelect = document.getElementById('tipo');
  const confirmacaoBox = document.getElementById('confirmacao-box');
  const protocoloEl = document.getElementById('protocolo-gerado');

  // Pré-seleciona tipo caso venha da página de Serviços via query string
  const params = new URLSearchParams(window.location.search);
  const tipoParam = params.get('tipo');
  if (tipoParam && tipoSelect) {
    for (const opt of tipoSelect.options) {
      if (opt.value === tipoParam) {
        tipoSelect.value = tipoParam;
        break;
      }
    }
  }

  if (anonimo && identificacao && nome && email) {
    anonimo.addEventListener('change', () => {
      const checked = anonimo.checked;
      identificacao.classList.toggle('hidden', checked);
      nome.required = !checked;
      email.required = !checked;
    });
  }

  if (form && confirmacaoBox && protocoloEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const num = Math.floor(10000 + Math.random() * 90000);
      const protocolo = \`OUV-2026-\${num}\`;
      protocoloEl.textContent = protocolo;
      confirmacaoBox.classList.remove('hidden');
      form.reset();
      if (identificacao && nome && email) {
        identificacao.classList.remove('hidden');
        nome.required = true;
        email.required = true;
      }
    });
  }
</script>
`,

  // --------------------------------------------------------------------------
  // 15. README.md (Instruções de execução e deploy no GitHub + Cloudflare Pages)
  // --------------------------------------------------------------------------
  'README.md': `# Ouvidoria Judicial do TJBA — Portal em Astro

Site institucional desenvolvido em **Astro + Tailwind CSS** com SEO técnico completo, Sitemap automático e dados estruturados **Schema.org (JSON-LD)**.

## Páginas incluídas
- \`/\` — Início (Hero institucional, pilares, serviços em destaque e FAQ com \`FAQPage\` Schema)
- \`/sobre\` — Sobre a Ouvidoria (Missão, Visão, Valores, Competências, Base Legal e \`AboutPage\` Schema)
- \`/servicos\` — Carta de Serviços com filtro interativo e \`ItemList\`/\`Service\` Schema
- \`/contato\` — Formulário eletrônico com modo anônimo, geração de protocolo e \`ContactPage\` Schema

## Executar localmente
\`\`\`bash
npm install
npm run dev
\`\`\`

## Deploy no GitHub + Cloudflare Pages
1. Suba esta pasta para um repositório no GitHub.
2. No painel do **Cloudflare Pages**, clique em **Create a project > Connect to Git**.
3. Selecione o repositório e configure:
   - **Framework preset:** \`Astro\`
   - **Build command:** \`npm run build\`
   - **Build output directory:** \`dist\`
4. Atualize a propriedade \`site\` em \`astro.config.mjs\` e \`src/data/siteConfig.ts\` com a URL gerada pelo Cloudflare Pages.
`,
};

// ============================================================================
// EXECUÇÃO DO GERADOR COM TRATAMENTO DE ERROS
// ============================================================================
try {
  console.log('🚀 Gerando projeto Astro da Ouvidoria Judicial do TJBA...\n');

  for (const [caminho, conteudo] of Object.entries(arquivos)) {
    criarArquivo(caminho, conteudo);
  }

  console.log('\n🎉 Projeto criado com sucesso em:', ROOT_DIR);
  console.log('\nPróximos passos:');
  console.log('  cd ouvidoria-tjba-astro');
  console.log('  npm install');
  console.log('  npm run dev');
} catch (erro) {
  console.error('❌ Erro ao gerar o projeto Astro:', erro);
  process.exit(1);
}