import {
  BRAND_CANONICAL_DEFINITION,
  BRAND_NAME,
  PRODUCTS,
  SITE_URL,
  getProductBySlug,
} from '../config.ts';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'product';
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageAlt: string;
  robots: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const STATIC_ROUTES = [
  '/',
  '/sobre',
  '/contato',
  '/politica-de-privacidade',
  '/termos-de-uso',
] as const;

export const ALL_INDEXABLE_ROUTES: string[] = [
  ...STATIC_ROUTES,
  ...PRODUCTS.map((p) => `/produtos/${p.slug}`),
];

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '') || '/';
}

export function getRouteMeta(rawPath: string, originOverride?: string): RouteSeoMeta {
  const baseUrl = (originOverride || SITE_URL).replace(/\/+$/, '');
  const path = normalizePathname(rawPath);
  const ogImage = `${baseUrl}/og-image.jpg`;
  const defaultOgImageMeta = {
    ogImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Caseiritos da Lia — Salgados e doces artesanais caseiros',
  };

  if (path === '/') {
    return {
      path: '/',
      title: 'Salgados e Doces Artesanais Caseiros | Caseiritos da Lia',
      description: BRAND_CANONICAL_DEFINITION,
      canonicalUrl: `${baseUrl}/`,
      ogType: 'website',
      ...defaultOgImageMeta,
      robots: 'index, follow, max-image-preview:large',
      primaryKeyword: 'salgados e doces artesanais',
      secondaryKeywords: [
        'salgados caseiros sob encomenda',
        'doces caseiros artesanais',
        'empadinha e torta de frango caseira',
        'encomendas pelo whatsapp',
      ],
    };
  }

  if (path === '/sobre') {
    return {
      path: '/sobre',
      title: 'Sobre a Caseiritos da Lia | Sabores Caseiros Artesanais',
      description:
        'Conheça a Caseiritos da Lia, marca de salgados e doces artesanais sob encomenda conduzida por Lia. Veja diferenciais, processo e atendimento no WhatsApp.',
      canonicalUrl: `${baseUrl}/sobre`,
      ogType: 'website',
      ...defaultOgImageMeta,
      robots: 'index, follow, max-image-preview:large',
      primaryKeyword: 'sobre caseiritos da lia',
      secondaryKeywords: [
        'comida caseira artesanal',
        'doces e salgados feitos com carinho',
        'preparo artesanal sob encomenda',
      ],
    };
  }

  if (path === '/contato') {
    return {
      path: '/contato',
      title: 'Contato e Encomendas pelo WhatsApp | Caseiritos da Lia',
      description:
        'Fale pelo WhatsApp (71) 98380-2004 com a Caseiritos da Lia, consulte nosso catálogo oficial e combine tamanhos, sabores e encomendas.',
      canonicalUrl: `${baseUrl}/contato`,
      ogType: 'website',
      ...defaultOgImageMeta,
      robots: 'index, follow, max-image-preview:large',
      primaryKeyword: 'contato caseiritos da lia whatsapp',
      secondaryKeywords: [
        'encomenda de salgados e doces whatsapp',
        'catálogo caseiritos da lia',
        'instagram caseiritos da lia',
      ],
    };
  }

  if (path === '/politica-de-privacidade') {
    return {
      path: '/politica-de-privacidade',
      title: 'Política de Privacidade do Site | Caseiritos da Lia',
      description:
        'Saiba como o site da Caseiritos da Lia trata a privacidade dos visitantes e como funciona o direcionamento para atendimento no WhatsApp e Instagram.',
      canonicalUrl: `${baseUrl}/politica-de-privacidade`,
      ogType: 'website',
      ...defaultOgImageMeta,
      robots: 'index, follow',
      primaryKeyword: 'política de privacidade caseiritos da lia',
      secondaryKeywords: ['privacidade atendimento whatsapp', 'dados de navegação'],
    };
  }

  if (path === '/termos-de-uso') {
    return {
      path: '/termos-de-uso',
      title: 'Termos de Uso e Atendimento do Site | Caseiritos da Lia',
      description:
        'Confira os termos de uso do site da Caseiritos da Lia, informações sobre o cardápio artesanal e atendimento de encomendas diretamente pelo WhatsApp.',
      canonicalUrl: `${baseUrl}/termos-de-uso`,
      ogType: 'website',
      ...defaultOgImageMeta,
      robots: 'index, follow',
      primaryKeyword: 'termos de uso caseiritos da lia',
      secondaryKeywords: ['condições de encomenda whatsapp', 'cardápio artesanal'],
    };
  }

  if (path.startsWith('/produtos/')) {
    const slug = path.replace('/produtos/', '');
    const product = getProductBySlug(slug);
    if (product) {
      return {
        path: `/produtos/${product.slug}`,
        title: product.seoTitle,
        description: product.seoDescription,
        canonicalUrl: `${baseUrl}/produtos/${product.slug}`,
        ogType: 'product',
        ogImage: `${baseUrl}${product.image}`,
        ogImageWidth: product.imageWidth,
        ogImageHeight: product.imageHeight,
        ogImageAlt: product.imageAlt,
        robots: 'index, follow, max-image-preview:large',
        primaryKeyword: product.primaryKeyword,
        secondaryKeywords: product.secondaryKeywords,
      };
    }
  }

  return {
    path: '/404',
    title: `Página Não Encontrada (404) | ${BRAND_NAME}`,
    description:
      'A página acessada não foi encontrada. Volte para o cardápio artesanal da Caseiritos da Lia ou fale diretamente pelo WhatsApp.',
    canonicalUrl: `${baseUrl}/404`,
    ogType: 'website',
    ...defaultOgImageMeta,
    robots: 'noindex, nofollow',
    primaryKeyword: '',
    secondaryKeywords: [],
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Atualiza dinamicamente título, meta tags e canonical durante navegação SPA no cliente.
 */
export function applyDocumentMeta(meta: RouteSeoMeta): void {
  if (typeof document === 'undefined') return;
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots);
  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', meta.canonicalUrl);
  upsertMeta('property', 'og:image', meta.ogImage);
  upsertMeta('property', 'og:image:width', String(meta.ogImageWidth));
  upsertMeta('property', 'og:image:height', String(meta.ogImageHeight));
  upsertMeta('property', 'og:image:alt', meta.ogImageAlt);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', meta.ogImage);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonicalUrl);
}
