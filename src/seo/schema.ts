import {
  ABOUT_FAQ_ITEMS,
  BRAND_ALTERNATE_NAME,
  BRAND_CANONICAL_DEFINITION,
  BRAND_FOUNDER,
  BRAND_KNOWS_ABOUT,
  BRAND_NAME,
  CONTACT_FAQ_ITEMS,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  LAST_UPDATED_ISO,
  LOGO_IMAGE_ASSET,
  PRODUCTS,
  READY_MESSAGES,
  SITE_URL,
  WHATSAPP_NUMBER,
  buildWhatsAppLink,
  getProductBySlug,
} from '../config.ts';
import { getRouteMeta, normalizePathname } from './metadata.ts';

function mapFaqNodes(items: Array<{ question: string; answer: string }>) {
  return items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  }));
}

export function buildSchemaGraph(rawPath: string, originOverride?: string): Record<string, unknown> {
  const baseUrl = (originOverride || SITE_URL).replace(/\/+$/, '');
  const path = normalizePathname(rawPath);
  const meta = getRouteMeta(path, baseUrl);
  const cleanDigits = WHATSAPP_NUMBER.replace(/\D/g, '');
  const telephoneFormatted = cleanDigits ? `+55${cleanDigits}` : undefined;

  const personId = `${baseUrl}/sobre#lia`;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;

  const founderNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: BRAND_FOUNDER.name,
    jobTitle: BRAND_FOUNDER.jobTitle,
    description: BRAND_FOUNDER.shortBio,
    worksFor: { '@id': orgId },
    knowsAbout: BRAND_KNOWS_ABOUT,
    sameAs: [INSTAGRAM_URL],
  };

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId,
    name: BRAND_NAME,
    alternateName: BRAND_ALTERNATE_NAME,
    url: `${baseUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}${LOGO_IMAGE_ASSET.src}`,
      width: LOGO_IMAGE_ASSET.width,
      height: LOGO_IMAGE_ASSET.height,
    },
    description: BRAND_CANONICAL_DEFINITION,
    founder: { '@id': personId },
    knowsAbout: BRAND_KNOWS_ABOUT,
    sameAs: [INSTAGRAM_URL],
    ...(telephoneFormatted
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: telephoneFormatted,
            contactType: 'sales',
            availableLanguage: ['Portuguese'],
          },
        }
      : {}),
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${baseUrl}/`,
    name: BRAND_NAME,
    description: BRAND_CANONICAL_DEFINITION,
    inLanguage: 'pt-BR',
    publisher: { '@id': orgId },
  };

  const webPageType =
    path === '/sobre'
      ? 'AboutPage'
      : path === '/contato'
        ? 'ContactPage'
        : 'WebPage';

  const productMentions = PRODUCTS.map((item) => ({
    '@type': 'Product',
    name: item.name,
    url: `${baseUrl}/produtos/${item.slug}`,
  }));

  const webPageNode: Record<string, unknown> = {
    '@type': webPageType,
    '@id': `${meta.canonicalUrl}#webpage`,
    url: meta.canonicalUrl,
    name: meta.title,
    description: meta.description,
    inLanguage: 'pt-BR',
    dateModified: LAST_UPDATED_ISO,
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
    author: { '@id': personId },
    ...(path === '/' ? { mentions: productMentions } : {}),
  };

  const graph: Record<string, unknown>[] = [
    founderNode,
    organizationNode,
    websiteNode,
    webPageNode,
  ];

  const orderHowToNode: Record<string, unknown> = {
    '@type': 'HowTo',
    '@id': `${baseUrl}/#como-encomendar`,
    name: 'Como encomendar salgados e doces na Caseiritos da Lia pelo WhatsApp',
    description:
      'Passo a passo para visualizar o catálogo, alinhar tamanhos e sabores e fechar sua encomenda artesanal pelo WhatsApp da Caseiritos da Lia.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Veja o catálogo',
        text: 'Confira os produtos no site da Caseiritos da Lia e acesse também o catálogo completo diretamente no WhatsApp.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Converse sobre tamanhos, sabores e preços',
        text: 'Fale pelo WhatsApp para esclarecer os tamanhos disponíveis, sabores da semana e valores de cada item.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Feche seu pedido sob encomenda',
        text: 'Combine quantidades, data, horário e detalhes de entrega ou retirada para receber tudo fresquinho.',
      },
    ],
  };

  if (path === '/') {
    graph.push(orderHowToNode);
    graph.push({
      '@type': 'FAQPage',
      '@id': `${baseUrl}/#faq`,
      mainEntity: mapFaqNodes(FAQ_ITEMS),
    });
  }

  if (path === '/sobre') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${baseUrl}/sobre#faq`,
      mainEntity: mapFaqNodes(ABOUT_FAQ_ITEMS),
    });
  }

  if (path === '/contato') {
    graph.push(orderHowToNode);
    graph.push({
      '@type': 'FAQPage',
      '@id': `${baseUrl}/contato#faq`,
      mainEntity: mapFaqNodes(CONTACT_FAQ_ITEMS),
    });
  }

  if (path !== '/' && path !== '/404') {
    const breadcrumbItems: Array<{ name: string; url: string }> = [
      { name: 'Início', url: `${baseUrl}/` },
    ];

    if (path.startsWith('/produtos/')) {
      const slug = path.replace('/produtos/', '');
      const product = getProductBySlug(slug);
      breadcrumbItems.push({ name: 'Produtos', url: `${baseUrl}/#produtos` });
      if (product) {
        breadcrumbItems.push({ name: product.name, url: meta.canonicalUrl });
        graph.push({
          '@type': 'Product',
          '@id': `${meta.canonicalUrl}#product`,
          name: product.name,
          description: product.longDescription,
          category: product.categoryLabel,
          image: `${baseUrl}${product.image}`,
          brand: {
            '@type': 'Brand',
            name: BRAND_NAME,
          },
          manufacturer: { '@id': orgId },
          url: meta.canonicalUrl,
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/MadeToOrder',
            url: buildWhatsAppLink(product.whatsappMessage),
            seller: { '@id': orgId },
            description:
              'Tamanhos, sabores e preços conversados diretamente pelo WhatsApp e disponíveis no catálogo oficial.',
          },
        });
        graph.push({
          '@type': 'FAQPage',
          '@id': `${meta.canonicalUrl}#faq`,
          mainEntity: mapFaqNodes(product.faqs),
        });
      }
    } else if (path === '/sobre') {
      breadcrumbItems.push({ name: 'Sobre', url: meta.canonicalUrl });
    } else if (path === '/contato') {
      breadcrumbItems.push({ name: 'Contato', url: meta.canonicalUrl });
    } else if (path === '/politica-de-privacidade') {
      breadcrumbItems.push({ name: 'Política de Privacidade', url: meta.canonicalUrl });
    } else if (path === '/termos-de-uso') {
      breadcrumbItems.push({ name: 'Termos de Uso', url: meta.canonicalUrl });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${meta.canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: entry.url,
      })),
    });
  }

  // Referência explícita ao link de WhatsApp de encomenda para consistência
  void READY_MESSAGES;

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
