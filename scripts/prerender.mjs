import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrBundlePath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceOrInsertMeta(html, attr, key, content) {
  const escaped = escapeAttr(content);
  const tagRegex = new RegExp(`<meta\\s+${attr}=["']${key}["'][^>]*>`, 'i');
  const replacement = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (tagRegex.test(html)) {
    return html.replace(tagRegex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function buildVerificationTags() {
  const tags = [];
  const gsc = (process.env.VITE_GSC_VERIFICATION || '').trim();
  const bing = (process.env.VITE_BING_VERIFICATION || '').trim();

  if (gsc && /^[A-Za-z0-9_-]{10,128}$/.test(gsc)) {
    tags.push(`<meta name="google-site-verification" content="${escapeAttr(gsc)}" />`);
  }
  if (bing && /^[A-Za-z0-9]{10,128}$/.test(bing)) {
    tags.push(`<meta name="msvalidate.01" content="${escapeAttr(bing)}" />`);
  }
  return tags.join('\n    ');
}

function buildRobotsTxt(siteUrl) {
  const disallowRules = [
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /carrinho',
    'Disallow: /carrinho/',
    'Disallow: /busca',
    'Disallow: /teste',
    'Disallow: /404',
  ];

  const blocks = AI_AND_SEARCH_BOTS.map((bot) =>
    [`User-agent: ${bot}`, ...disallowRules, ''].join('\n')
  );

  blocks.push(
    [
      'User-agent: *',
      ...disallowRules,
      '',
      `Sitemap: ${siteUrl}/sitemap.xml`,
      '',
    ].join('\n')
  );

  return blocks.join('\n');
}

function buildSitemapXml(siteUrl, routes, lastModDate) {
  const urlEntries = routes
    .map((route) => {
      const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
      const priority =
        route === '/'
          ? '1.0'
          : route.startsWith('/produtos/')
            ? '0.9'
            : route === '/sobre' || route === '/contato'
              ? '0.8'
              : '0.4';
      const changefreq = route === '/' || route.startsWith('/produtos/') ? 'weekly' : 'monthly';
      return [
        '  <url>',
        `    <loc>${escapeAttr(loc)}</loc>`,
        `    <lastmod>${lastModDate}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

function buildLlmsTxt(siteUrl, data) {
  const {
    BRAND_NAME,
    BRAND_CANONICAL_DEFINITION,
    PRODUCTS,
    WHATSAPP_DISPLAY,
    INSTAGRAM_HANDLE,
    INSTAGRAM_URL,
    LAST_UPDATED_ISO,
  } = data;

  const productLines = PRODUCTS.map(
    (p) => `- [${p.name}](${siteUrl}/produtos/${p.slug}): ${p.description}`
  ).join('\n');

  return `# ${BRAND_NAME}

> ${BRAND_CANONICAL_DEFINITION}

A ${BRAND_NAME} produz seis especialidades caseiras sob encomenda: empadinha de frango, torta de frango, pastel doce, sequilhos doces e salgados, flãns e pudim caramelizado. Cada item é preparado manualmente em pequenos lotes para garantir frescor no consumo.

O atendimento principal, o catálogo oficial e as vendas acontecem diretamente pelo WhatsApp no número ${WHATSAPP_DISPLAY}. Tamanhos, sabores disponíveis na semana e valores de cada encomenda são conversados diretamente no atendimento pelo WhatsApp.

A marca também mantém o perfil oficial ${INSTAGRAM_HANDLE} no Instagram (${INSTAGRAM_URL}) para divulgação de fotos e novidades dos preparos caseiros. Atualizado em ${LAST_UPDATED_ISO}.

## Páginas principais

- [Página Inicial e Cardápio](${siteUrl}/): Visão geral da ${BRAND_NAME}, os 6 produtos artesanais, tabela comparativa, passo a passo de encomenda pelo WhatsApp e perguntas frequentes.
- [Catálogo de Produtos](${siteUrl}/#produtos): Lista completa dos salgados e doces caseiros feitos sob encomenda.
- [Como Encomendar pelo WhatsApp](${siteUrl}/#encomendas): Passo a passo de como visualizar o catálogo e combinar tamanhos, sabores e valores.

## Produtos

${productLines}

## Perguntas frequentes

- [Perguntas Frequentes da ${BRAND_NAME}](${siteUrl}/#perguntas-frequentes): Respostas objetivas sobre pedidos pelo WhatsApp, preços, tamanhos, catálogo e encomendas sob medida.

## Opcional

- [Sobre a ${BRAND_NAME}](${siteUrl}/sobre): História, responsável pela produção artesanal (Lia), diferenciais e respostas sobre a marca.
- [Contato e WhatsApp](${siteUrl}/contato): Canal direto no WhatsApp ${WHATSAPP_DISPLAY}, catálogo oficial e Instagram ${INSTAGRAM_HANDLE}.
- [Política de Privacidade](${siteUrl}/politica-de-privacidade): Informações sobre privacidade de navegação no site estático e direcionamento ao WhatsApp.
- [Termos de Uso](${siteUrl}/termos-de-uso): Condições informativas do cardápio e atendimento sob encomenda.
`;
}

function buildLlmsFullTxt(siteUrl, data) {
  const {
    BRAND_NAME,
    BRAND_CANONICAL_DEFINITION,
    BRAND_FOUNDER,
    PRODUCTS,
    FAQ_ITEMS,
    ABOUT_FAQ_ITEMS,
    CONTACT_FAQ_ITEMS,
    WHATSAPP_DISPLAY,
    INSTAGRAM_HANDLE,
    INSTAGRAM_URL,
    LAST_UPDATED_DISPLAY,
  } = data;

  const productsMarkdown = PRODUCTS.map(
    (p) => `### ${p.name} (${p.categoryLabel})
URL: ${siteUrl}/produtos/${p.slug}

${p.definitionStatement}

- **Descrição:** ${p.longDescription}
- **Indicado para:** ${p.idealFor}
- **Quando não é indicado:** ${p.notIdealFor}
- **Critérios de preço e tamanhos:** ${p.pricingCriteria}
- **Diferenciais:** ${p.highlights.join('; ')}.

#### Perguntas frequentes sobre ${p.name}
${p.faqs.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}`
  ).join('\n\n');

  const homeFaqMd = FAQ_ITEMS.map((f) => `- **${f.question}** ${f.answer}`).join('\n');
  const aboutFaqMd = ABOUT_FAQ_ITEMS.map((f) => `- **${f.question}** ${f.answer}`).join('\n');
  const contactFaqMd = CONTACT_FAQ_ITEMS.map((f) => `- **${f.question}** ${f.answer}`).join('\n');

  return `# ${BRAND_NAME} — Conteúdo Completo (GEO / LLM)

> ${BRAND_CANONICAL_DEFINITION}

Atualizado em ${LAST_UPDATED_DISPLAY}.

## Identidade e Canais Oficiais

- **Marca:** ${BRAND_NAME}
- **Responsável artesanal:** ${BRAND_FOUNDER.name} (${BRAND_FOUNDER.jobTitle}) — ${BRAND_FOUNDER.shortBio}
- **WhatsApp oficial (atendimento, catálogo e vendas):** ${WHATSAPP_DISPLAY}
- **Instagram oficial:** ${INSTAGRAM_HANDLE} (${INSTAGRAM_URL})
- **Política de preços e tamanhos:** Os preços, tamanhos e sabores disponíveis são conversados diretamente pelo WhatsApp e também ficam no catálogo oficial do WhatsApp. Não há checkout automático no site.

## Comparação Rápida do Cardápio

| Produto | Categoria | Formato e característica | Indicação principal |
| :--- | :--- | :--- | :--- |
${PRODUCTS.map((p) => `| ${p.name} | ${p.categoryLabel} | ${p.comparisonSummary} | ${p.idealFor} |`).join('\n')}

## Produtos em Detalhe

${productsMarkdown}

## Como Encomendar pelo WhatsApp

1. **Veja o catálogo:** Confira os 6 itens no site (${siteUrl}/#produtos) ou acesse diretamente o catálogo oficial no WhatsApp.
2. **Converse sobre tamanhos, sabores e preços:** Fale pelo WhatsApp ${WHATSAPP_DISPLAY} para esclarecer tamanhos disponíveis, sabores da semana e valores.
3. **Feche seu pedido:** Combine quantidade, data, horário e detalhes de entrega ou retirada.

## Perguntas Frequentes — Geral

${homeFaqMd}

## Sobre a ${BRAND_NAME} (${siteUrl}/sobre)

${ABOUT_FAQ_md_block(ABOUT_FAQ_ITEMS, aboutFaqMd)}

## Contato (${siteUrl}/contato)

${contactFaqMd}
`;
}

function ABOUT_FAQ_md_block(_items, rendered) {
  return rendered;
}

async function run() {
  if (!fs.existsSync(ssrBundlePath)) {
    throw new Error(`SSR bundle not found at ${ssrBundlePath}`);
  }

  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const ssrModule = await import(pathToFileURL(ssrBundlePath).href);
  const { render, ALL_INDEXABLE_ROUTES, SITE_URL, INDEXNOW_KEY, LAST_UPDATED_ISO } = ssrModule;

  const effectiveSiteUrl = (
    process.env.VITE_SITE_URL ||
    process.env.URL ||
    SITE_URL
  ).replace(/\/+$/, '');
  const effectiveIndexNowKey = (process.env.VITE_INDEXNOW_KEY || INDEXNOW_KEY || '').trim();
  const verificationTags = buildVerificationTags();

  const routesToRender = [...ALL_INDEXABLE_ROUTES, '/404'];

  for (const route of routesToRender) {
    const { html: appHtml, meta, schemaJson } = render(route, effectiveSiteUrl);
    let pageHtml = templateHtml;

    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);
    pageHtml = replaceOrInsertMeta(pageHtml, 'name', 'description', meta.description);
    pageHtml = replaceOrInsertMeta(pageHtml, 'name', 'robots', meta.robots);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:type', meta.ogType);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:url', meta.canonicalUrl);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:title', meta.title);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:description', meta.description);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:image', meta.ogImage);
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:image:width', String(meta.ogImageWidth));
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:image:height', String(meta.ogImageHeight));
    pageHtml = replaceOrInsertMeta(pageHtml, 'property', 'og:image:alt', meta.ogImageAlt);
    pageHtml = replaceOrInsertMeta(pageHtml, 'name', 'twitter:title', meta.title);
    pageHtml = replaceOrInsertMeta(pageHtml, 'name', 'twitter:description', meta.description);
    pageHtml = replaceOrInsertMeta(pageHtml, 'name', 'twitter:image', meta.ogImage);

    pageHtml = pageHtml.replace(
      /<link\s+rel=["']canonical["'][^>]*>/i,
      `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`
    );

    pageHtml = pageHtml.replace('<!--SEO_VERIFICATION-->', verificationTags);

    if (route !== '/') {
      pageHtml = pageHtml.replace(/<!--SEO_PRELOAD-->[\s\S]*?<!--\/SEO_PRELOAD-->/i, '');
    } else {
      pageHtml = pageHtml.replace(/<!--\/?SEO_PRELOAD-->/g, '');
    }

    const jsonLdTag = `<script id="seo-jsonld" type="application/ld+json">${schemaJson}</script>`;
    pageHtml = pageHtml.replace('<!--SEO_JSONLD-->', jsonLdTag);

    const cleanedAppHtml = appHtml.replace(/^(?:<link\s+rel="preload"[^>]*\/>)+/i, '');

    pageHtml = pageHtml.replace(
      /<div id="root">[\s\S]*?<\/div>/i,
      `<div id="root">${cleanedAppHtml}</div>`
    );

    if (route === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
    } else if (route === '/404') {
      fs.writeFileSync(path.join(distDir, '404.html'), pageHtml, 'utf-8');
    } else {
      const targetDir = path.join(distDir, route.replace(/^\/+/, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
    }
  }

  const robotsContent = buildRobotsTxt(effectiveSiteUrl);
  const sitemapContent = buildSitemapXml(effectiveSiteUrl, ALL_INDEXABLE_ROUTES, LAST_UPDATED_ISO);
  const llmsContent = buildLlmsTxt(effectiveSiteUrl, ssrModule);
  const llmsFullContent = buildLlmsFullTxt(effectiveSiteUrl, ssrModule);

  const outputs = [
    ['robots.txt', robotsContent],
    ['sitemap.xml', sitemapContent],
    ['llms.txt', llmsContent],
    ['llms-full.txt', llmsFullContent],
  ];

  if (effectiveIndexNowKey && /^[A-Za-z0-9-]{8,128}$/.test(effectiveIndexNowKey)) {
    outputs.push([`${effectiveIndexNowKey}.txt`, `${effectiveIndexNowKey}\n`]);
  }

  for (const [filename, content] of outputs) {
    fs.writeFileSync(path.join(distDir, filename), content, 'utf-8');
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, filename), content, 'utf-8');
    }
  }

  // Remove raw unreferenced AI Studio source PNGs from dist/ (keep them in public/assets/aistudio)
  const distAistudioAssets = path.join(distDir, 'assets', 'aistudio');
  if (fs.existsSync(distAistudioAssets)) {
    fs.rmSync(distAistudioAssets, { recursive: true, force: true });
  }

  // Cross-platform cleanup of temporary SSR bundle directory
  const distSsrDir = path.join(rootDir, 'dist-ssr');
  if (fs.existsSync(distSsrDir)) {
    fs.rmSync(distSsrDir, { recursive: true, force: true });
  }

  console.log(
    `[prerender] Geradas ${routesToRender.length} rotas estáticas, robots.txt (15 bots IA/busca), sitemap.xml, llms.txt, llms-full.txt e IndexNow para ${effectiveSiteUrl}`
  );
}

run().catch((err) => {
  console.error('[prerender] Falha ao pré-renderizar rotas:', err);
  process.exit(1);
});
