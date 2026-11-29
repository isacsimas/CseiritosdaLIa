// ============================================================================
// CONFIGURAÇÕES GERAIS - CASEIRITOS DA LIA
// ============================================================================

/**
 * URL pública canônica do site (troque aqui ou via VITE_SITE_URL quando publicar no domínio final).
 */
const envSiteUrl =
  typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL)
    : "";

export const SITE_URL: string = (
  envSiteUrl || "https://caseiritos-da-lia.netlify.app"
).replace(/\/+$/, "");

export const BRAND_NAME = "Caseiritos da Lia";
export const BRAND_ALTERNATE_NAME = "Caseiritos da Eliana";
export const BRAND_TAGLINE = "Um pedacinho de carinho em cada mordida.";

/**
 * Frase canônica única da marca — utilizada de forma idêntica no topo da Home,
 * na página Sobre, na meta description da Home, no llms.txt e no Schema Organization.
 */
export const BRAND_CANONICAL_DEFINITION =
  "A Caseiritos da Lia é uma marca de salgados e doces artesanais sob encomenda para cafés, lanches e momentos especiais, com catálogo direto no WhatsApp.";

export const LAST_UPDATED_ISO = "2026-11-28";
export const LAST_UPDATED_DISPLAY = "28 de novembro de 2026";

export const BRAND_FOUNDER = {
  name: "Lia",
  jobTitle: "Fundadora e produtora artesanal",
  shortBio:
    "Lia é a responsável pelo preparo artesanal dos salgados e doces caseiros da Caseiritos da Lia, conduzindo cada etapa manualmente e atendendo pessoalmente os pedidos pelo WhatsApp.",
};

export const BRAND_KNOWS_ABOUT = [
  "Salgados artesanais caseiros",
  "Doces caseiros sob encomenda",
  "Empadinha de frango caseira",
  "Torta de frango caseira",
  "Pastel doce artesanal",
  "Sequilhos doces e salgados",
  "Flãns caseiros cremosos",
  "Pudim caseiro com calda caramelizada",
];

/**
 * Chaves opcionais de verificação (Search Console / Bing / IndexNow) via variáveis de ambiente.
 */
const envIndexNowKey =
  typeof import.meta !== "undefined" && import.meta.env?.VITE_INDEXNOW_KEY
    ? String(import.meta.env.VITE_INDEXNOW_KEY).trim()
    : "";

export const INDEXNOW_KEY: string =
  envIndexNowKey || "a4c8e2b19d744f0392a1e6c5b8d0f312";

export const SEO_VERIFICATION = {
  googleSiteVerification:
    typeof import.meta !== "undefined" && import.meta.env?.VITE_GSC_VERIFICATION
      ? String(import.meta.env.VITE_GSC_VERIFICATION).trim()
      : "",
  bingSiteVerification:
    typeof import.meta !== "undefined" && import.meta.env?.VITE_BING_VERIFICATION
      ? String(import.meta.env.VITE_BING_VERIFICATION).trim()
      : "",
};

/**
 * Número do WhatsApp com DDD e código do país (uso público comercial).
 */
export const WHATSAPP_NUMBER: string = "71983802004";
export const WHATSAPP_DISPLAY = "(71) 98380-2004";

/**
 * Link completo do perfil oficial no Instagram.
 */
export const INSTAGRAM_URL: string = "https://www.instagram.com/caseiritosdaeliana/";
export const INSTAGRAM_HANDLE = "@caseiritosdaeliana";

/**
 * Mensagens prontas sem emojis, explicando que tamanhos, sabores e preços são conversados no WhatsApp.
 */
export const READY_MESSAGES = {
  general:
    "Oii! Gostaria de falar com a Caseiritos da Lia!\n\nVi os produtos no site e gostaria de conferir o catálogo do WhatsApp e saber mais sobre preços, tamanhos e sabores disponíveis.",
  encomenda:
    "Oii! Gostaria de fazer uma encomenda na Caseiritos da Lia!\n\nPode me passar o catálogo do WhatsApp e explicar os preços, tamanhos e disponibilidade?",
};

export const DEFAULT_WHATSAPP_MESSAGE = READY_MESSAGES.general;

const ALLOWED_EXTERNAL_HOSTS = new Set([
  "wa.me",
  "instagram.com",
  "www.instagram.com",
]);

/**
 * Valida URLs externas permitindo apenas protocolo HTTPS e domínios esperados.
 */
export function getSafeExternalUrl(rawUrl: string, fallback = "https://wa.me/"): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") {
      return fallback;
    }
    if (!ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
      return fallback;
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}

export function buildWhatsAppLink(customMessage?: string): string {
  const rawMessage = customMessage || DEFAULT_WHATSAPP_MESSAGE;
  const boundedMessage = rawMessage.slice(0, 1000);
  const encodedText = encodeURIComponent(boundedMessage);

  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER === "COLOCAR_NUMERO_AQUI") {
    return `https://wa.me/?text=${encodedText}`;
  }

  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "").slice(0, 15);
  return getSafeExternalUrl(`https://wa.me/${cleanNumber}?text=${encodedText}`);
}

export interface OptimizedImageAsset {
  src: string;
  srcSmall: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

export const HERO_IMAGE_ASSET: OptimizedImageAsset = {
  src: "/imagens/mesa-salgados-e-doces-caseiros-896.webp",
  srcSmall: "/imagens/mesa-salgados-e-doces-caseiros-480.webp",
  srcSet:
    "/imagens/mesa-salgados-e-doces-caseiros-480.webp 480w, /imagens/mesa-salgados-e-doces-caseiros-896.webp 896w",
  width: 896,
  height: 1200,
  alt: "Mesa artesanal com torta de frango, pastéis doces, empadinhas e sequilhos caseiros da Caseiritos da Lia",
};

export const ABOUT_IMAGE_ASSET: OptimizedImageAsset = {
  src: "/imagens/preparo-artesanal-caseiritos-da-lia-896.webp",
  srcSmall: "/imagens/preparo-artesanal-caseiritos-da-lia-480.webp",
  srcSet:
    "/imagens/preparo-artesanal-caseiritos-da-lia-480.webp 480w, /imagens/preparo-artesanal-caseiritos-da-lia-896.webp 896w",
  width: 896,
  height: 1195,
  alt: "Lia com avental da Caseiritos da Lia segurando bandeja com sequilhos, empadinhas e flãns artesanais",
};

export const LOGO_IMAGE_ASSET: OptimizedImageAsset = {
  src: "/imagens/logo-caseiritos-da-lia-256.webp",
  srcSmall: "/imagens/logo-caseiritos-da-lia-256.webp",
  srcSet:
    "/imagens/logo-caseiritos-da-lia-256.webp 256w, /imagens/logo-caseiritos-da-lia-512.webp 512w",
  width: 512,
  height: 512,
  alt: "Logomarca oficial Caseiritos da Lia - Doces e Salgados Artesanais",
};

export const HERO_IMAGE = HERO_IMAGE_ASSET.src;
export const ABOUT_IMAGE = ABOUT_IMAGE_ASSET.src;
export const LOGO_IMAGE = LOGO_IMAGE_ASSET.src;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categoryLabel: string;
  description: string;
  longDescription: string;
  definitionStatement: string;
  idealFor: string;
  notIdealFor: string;
  pricingCriteria: string;
  choosingTips: string[];
  comparisonSummary: string;
  highlights: string[];
  faqs: FaqItem[];
  image: string;
  imageSmall: string;
  imageSrcSet: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition?: string;
  whatsappMessage: string;
  badgeText?: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "empadinha-frango",
    slug: "empadinha-de-frango",
    name: "Empadinha de frango",
    categoryLabel: "Salgado Caseiro",
    description: "Massa delicada com recheio saboroso de frango, preparada de forma caseira.",
    longDescription:
      "A empadinha de frango da Caseiritos da Lia combina massa leve e delicada com um recheio bem temperado de frango, preparada manualmente para oferecer aquele sabor acolhedor de receita caseira.",
    definitionStatement:
      "A empadinha de frango da Caseiritos da Lia é um salgado assado artesanal feito em pequenos lotes com massa delicada e recheio caseiro de frango, produzido sob encomenda.",
    idealFor: "Lanches da tarde, cafés especiais, encontros em família e encomendas sob medida.",
    notIdealFor:
      "Não é indicada para quem busca salgados industrializados de entrega imediata em aplicativo sem conversa prévia de encomenda.",
    pricingCriteria:
      "Na Caseiritos da Lia, o valor da empadinha de frango depende da quantidade, dos tamanhos escolhidos e da disponibilidade de agenda. Os preços atualizados ficam no catálogo do WhatsApp e são explicados diretamente no atendimento.",
    choosingTips: [
      "Informe pelo WhatsApp quantas pessoas vão consumir para definir o tamanho e a quantidade adequados.",
      "Consulte a antecedência recomendada diretamente na conversa para garantir produção fresca.",
      "Combine a empadinha de frango com doces do cardápio para montar uma mesa completa de café ou lanche.",
    ],
    comparisonSummary: "Porção individual salgada assada, prática para servir à mão.",
    highlights: [
      "Massa delicada e preparo artesanal manual",
      "Recheio saboroso de frango preparado com carinho",
      "Tamanhos, sabores e preços conversados diretamente pelo WhatsApp",
    ],
    faqs: [
      {
        question: "Como funciona a encomenda da empadinha de frango da Caseiritos da Lia?",
        answer:
          "Você escolhe a empadinha de frango no site e clica em \"Falar pelo WhatsApp\". No atendimento direto, combinamos tamanhos, quantidades, preços e a data de entrega.",
      },
      {
        question: "Onde consulto os tamanhos e preços da empadinha de frango?",
        answer:
          "Todos os tamanhos e valores da empadinha de frango são informados pelo WhatsApp da Caseiritos da Lia e também podem ser visualizados no catálogo oficial do WhatsApp.",
      },
      {
        question: "Para quais ocasiões a empadinha de frango é mais indicada?",
        answer:
          "A empadinha de frango é indicada para lanches da tarde, cafés compartilhados, reuniões em família e mesas de salgados artesanais.",
      },
      {
        question: "Qual a diferença entre a empadinha de frango e a torta de frango da Caseiritos da Lia?",
        answer:
          "A empadinha de frango vem em porções individuais práticas para servir à mão, enquanto a torta de frango é preparada em formato maior para fatiar e compartilhar à mesa.",
      },
    ],
    image: "/imagens/empadinha-de-frango-caseira-896.webp",
    imageSmall: "/imagens/empadinha-de-frango-caseira-480.webp",
    imageSrcSet:
      "/imagens/empadinha-de-frango-caseira-480.webp 480w, /imagens/empadinha-de-frango-caseira-896.webp 896w",
    imageWidth: 896,
    imageHeight: 1200,
    imageAlt: "Empadinhas de frango caseiras douradas da Caseiritos da Lia",
    imagePosition: "object-[50%_65%]",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Empadinha de frango da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre tamanhos, preços e disponibilidade.",
    badgeText: "Caseira e Delicada",
    seoTitle: "Empadinha de Frango Artesanal Caseira | Caseiritos da Lia",
    seoDescription:
      "Empadinha de frango caseira com massa delicada e recheio saboroso. Tamanhos e preços conversados no WhatsApp. Confira o catálogo da Caseiritos da Lia!",
    primaryKeyword: "empadinha de frango artesanal",
    secondaryKeywords: [
      "empadinha de frango caseira",
      "salgado artesanal sob encomenda",
      "empadinha para lanche",
      "encomendar empadinha no whatsapp",
    ],
  },
  {
    id: "torta-frango",
    slug: "torta-de-frango",
    name: "Torta de frango",
    categoryLabel: "Salgado Caseiro",
    description: "Torta de frango caseira, perfeita para compartilhar em qualquer momento.",
    longDescription:
      "Preparada com cuidado manual do recheio à cobertura decorada, a torta de frango da Caseiritos da Lia é uma opção prática e cheia de sabor caseiro para reunir quem você gosta.",
    definitionStatement:
      "A torta de frango da Caseiritos da Lia é uma torta salgada artesanal assada sob encomenda, pensada para fatiar e compartilhar em refeições, cafés e encontros.",
    idealFor: "Almoços em família, reuniões, cafés compartilhados e comemorações.",
    notIdealFor:
      "Não é indicada para quem procura exclusivamente salgados em miniatura já prontos para retirada sem agendamento.",
    pricingCriteria:
      "O valor da torta de frango varia conforme o tamanho escolhido e os detalhes combinados no atendimento. Todas as opções e preços estão no catálogo do WhatsApp.",
    choosingTips: [
      "Informe no WhatsApp o número aproximado de pessoas para receber orientação sobre o tamanho mais adequado.",
      "Combine o horário de retirada ou entrega conforme a sua refeição ou evento.",
      "Compare com a empadinha de frango se preferir porções individuais em vez de fatias.",
    ],
    comparisonSummary: "Torta salgada inteira com decoração artesanal, ideal para fatiar à mesa.",
    highlights: [
      "Assada com massa caseira e acabamento artesanal",
      "Formato prático para dividir entre família e convidados",
      "Tamanhos e valores explicados direto no atendimento pelo WhatsApp",
    ],
    faqs: [
      {
        question: "Como escolher o tamanho da torta de frango da Caseiritos da Lia?",
        answer:
          "Os tamanhos disponíveis são apresentados e explicados diretamente pelo WhatsApp da Caseiritos da Lia, considerando quantas pessoas serão servidas.",
      },
      {
        question: "A torta de frango da Caseiritos da Lia tem preço fixo no site?",
        answer:
          "Não. Todos os preços, tamanhos e sabores são conversados pelo WhatsApp e constam no catálogo oficial do WhatsApp da marca.",
      },
      {
        question: "A torta de frango é feita sob encomenda?",
        answer:
          "Sim. A Caseiritos da Lia produz de forma artesanal sob encomenda para que a torta de frango chegue fresca para o seu momento.",
      },
      {
        question: "Quando escolher torta de frango em vez de empadinha?",
        answer:
          "A torta de frango é indicada para servir à mesa em fatias durante almoços ou cafés em grupo; a empadinha funciona melhor como salgado individual.",
      },
    ],
    image: "/imagens/torta-de-frango-caseira-960.webp",
    imageSmall: "/imagens/torta-de-frango-caseira-480.webp",
    imageSrcSet:
      "/imagens/torta-de-frango-caseira-480.webp 480w, /imagens/torta-de-frango-caseira-960.webp 960w",
    imageWidth: 960,
    imageHeight: 536,
    imageAlt: "Torta de frango caseira dourada com decoração artesanal da Caseiritos da Lia",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Torta de frango da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre tamanhos, preços e disponibilidade.",
    badgeText: "Ideal para Compartilhar",
    seoTitle: "Torta de Frango Caseira Sob Encomenda | Caseiritos da Lia",
    seoDescription:
      "Torta de frango caseira perfeita para lanches e momentos especiais. Tamanhos, sabores e preços conversados no WhatsApp. Fale com a Caseiritos da Lia!",
    primaryKeyword: "torta de frango caseira",
    secondaryKeywords: [
      "torta de frango artesanal",
      "torta salgada sob encomenda",
      "torta de frango para compartilhar",
      "encomendar torta de frango whatsapp",
    ],
  },
  {
    id: "pastel-doce",
    slug: "pastel-doce",
    name: "Pastel doce",
    categoryLabel: "Doce Caseiro",
    description: "Pastel doce artesanal e delicado, feito com carinho para adoçar o seu dia.",
    longDescription:
      "Com massa macia e acabamento delicado, o pastel doce artesanal da Caseiritos da Lia traz equilíbrio na medida certa para acompanhar um café passado na hora ou presentear em momentos especiais.",
    definitionStatement:
      "O pastel doce da Caseiritos da Lia é um doce caseiro artesanal preparado com massa delicada e acabamento polvilhado, vendido sob encomenda pelo WhatsApp.",
    idealFor: "Café da manhã, lanche da tarde, lembrancinhas e mesas de doces caseiros.",
    notIdealFor:
      "Não é indicado para quem procura doces refrigerados de colher, para os quais os flãns e o pudim são opções mais adequadas.",
    pricingCriteria:
      "O preço do pastel doce varia conforme a quantidade, a embalagem e o tamanho solicitado. Os detalhes ficam disponíveis no catálogo e na conversa pelo WhatsApp.",
    choosingTips: [
      "Consulte no WhatsApp as opções de tamanhos e quantidades disponíveis para a sua ocasião.",
      "Combine o pastel doce com os sequilhos doces e salgados para montar uma bandeja variada para o café.",
      "Alinhe a data desejada com antecedência diretamente com a Caseiritos da Lia.",
    ],
    comparisonSummary: "Doce assado/frito de massa delicada para acompanhar café e lanches.",
    highlights: [
      "Preparo artesanal feito com atenção aos detalhes",
      "Textura leve que combina com café ou chá",
      "Quantidades, tamanhos e valores combinados diretamente no WhatsApp",
    ],
    faqs: [
      {
        question: "Como faço para encomendar o pastel doce da Caseiritos da Lia?",
        answer:
          "Clique em \"Falar pelo WhatsApp\" na página do produto para conversar com a Caseiritos da Lia sobre sabores, quantidades, preços e disponibilidade.",
      },
      {
        question: "Onde vejo os preços e tamanhos do pastel doce?",
        answer:
          "Todos os tamanhos, sabores e valores do pastel doce são explicados pelo WhatsApp e constam no catálogo oficial do WhatsApp.",
      },
      {
        question: "Qual a diferença entre o pastel doce e os sequilhos?",
        answer:
          "O pastel doce é um doce de massa macia e recheada/dobrada, enquanto os sequilhos são biscoitos leves oferecidos tanto na versão doce quanto salgada.",
      },
      {
        question: "Posso incluir o pastel doce em uma encomenda mista com salgados?",
        answer:
          "Sim. No atendimento pelo WhatsApp é possível combinar diferentes itens do cardápio artesanal da Caseiritos da Lia no mesmo pedido.",
      },
    ],
    image: "/imagens/pastel-doce-artesanal-960.webp",
    imageSmall: "/imagens/pastel-doce-artesanal-480.webp",
    imageSrcSet:
      "/imagens/pastel-doce-artesanal-480.webp 480w, /imagens/pastel-doce-artesanal-960.webp 960w",
    imageWidth: 960,
    imageHeight: 995,
    imageAlt: "Bandeja de pastéis doces artesanais polvilhados da Caseiritos da Lia",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Pastel doce da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre tamanhos, preços e disponibilidade.",
    badgeText: "Doce Artesanal",
    seoTitle: "Pastel Doce Artesanal Feito com Carinho | Caseiritos da Lia",
    seoDescription:
      "Pastel doce artesanal e delicado para acompanhar seu café ou adoçar o dia. Tamanhos e preços conversados diretamente no WhatsApp da Caseiritos da Lia.",
    primaryKeyword: "pastel doce artesanal",
    secondaryKeywords: [
      "pastel doce caseiro",
      "doce caseiro para café",
      "pastel doce sob encomenda",
      "doces artesanais caseiritos da lia",
    ],
  },
  {
    id: "sequilhos",
    slug: "sequilhos-doces-e-salgados",
    name: "Sequilhos doces e salgados",
    categoryLabel: "Doces & Salgados",
    description:
      "Sequilhos artesanais doces e salgados que derretem na boca, perfeitos para acompanhar um café.",
    longDescription:
      "Os sequilhos doces e salgados da Caseiritos da Lia são produzidos em pequenos lotes com textura leve que derrete na boca, oferecendo opções para quem prefere o toque doce tradicional ou versões salgadas.",
    definitionStatement:
      "Os sequilhos doces e salgados da Caseiritos da Lia são biscoitos caseiros artesanais de textura leve e quebradiça, preparados nas versões doce e salgada sob encomenda.",
    idealFor: "Acompanhar o café diário, receber visitas em casa e montar kits sob encomenda.",
    notIdealFor:
      "Não são indicados para quem busca sobremesas cremosas de colher, como flãns ou pudim.",
    pricingCriteria:
      "Os valores dependem dos tamanhos dos potes ou embalagens e da escolha entre versões doces, salgadas ou mistas, sempre explicados pelo WhatsApp.",
    choosingTips: [
      "Pergunte pelo WhatsApp quais sabores de sequilhos doces e salgados estão disponíveis na semana.",
      "Escolha entre opções só doces, só salgadas ou variadas para atender diferentes paladares no café.",
      "Verifique os tamanhos de pote no catálogo do WhatsApp antes de fechar a quantidade.",
    ],
    comparisonSummary: "Biscoitos artesanais em potes, disponíveis em versões doces e salgadas.",
    highlights: [
      "Opções doces e salgadas feitas artesanalmente",
      "Textura macia e sabor tradicional de receita caseira",
      "Sabores disponíveis, tamanhos de pote e preços explicados no WhatsApp",
    ],
    faqs: [
      {
        question: "A Caseiritos da Lia faz sequilhos apenas doces ou também salgados?",
        answer:
          "A Caseiritos da Lia prepara sequilhos artesanais tanto na versão doce quanto na versão salgada, que podem ser consultados pelo WhatsApp.",
      },
      {
        question: "Como saber os tamanhos dos potes e os preços dos sequilhos?",
        answer:
          "Tamanhos, sabores e preços dos sequilhos doces e salgados são conversados diretamente pelo WhatsApp e também ficam no catálogo do WhatsApp.",
      },
      {
        question: "Sequilhos são bons para presentear ou receber visitas?",
        answer:
          "Sim. Por serem leves e combinarem com café e chá, os sequilhos funcionam bem tanto para consumo diário quanto para receber visitas e montar kits.",
      },
      {
        question: "Posso encomendar sequilhos doces e salgados juntos?",
        answer:
          "Sim. No atendimento pelo WhatsApp você combina exatamente os sabores e as quantidades que deseja pedir.",
      },
    ],
    image: "/imagens/sequilhos-doces-e-salgados-960.webp",
    imageSmall: "/imagens/sequilhos-doces-e-salgados-480.webp",
    imageSrcSet:
      "/imagens/sequilhos-doces-e-salgados-480.webp 480w, /imagens/sequilhos-doces-e-salgados-960.webp 960w",
    imageWidth: 960,
    imageHeight: 536,
    imageAlt: "Potes de sequilhos doces e salgados artesanais da Caseiritos da Lia",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Sequilhos doces e salgados da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre sabores, tamanhos e preços.",
    badgeText: "Doces e Salgados",
    seoTitle: "Sequilhos Doces e Salgados Artesanais | Caseiritos da Lia",
    seoDescription:
      "Sequilhos artesanais doces e salgados que derretem na boca, perfeitos para o café. Sabores, tamanhos e preços conversados no WhatsApp. Fale conosco!",
    primaryKeyword: "sequilhos doces e salgados artesanais",
    secondaryKeywords: [
      "sequilhos caseiros",
      "sequilhos artesanais para café",
      "biscoito sequilho caseiro",
      "encomendar sequilhos no whatsapp",
    ],
  },
  {
    id: "flans",
    slug: "flans",
    name: "Flãns",
    categoryLabel: "Doce Caseiro",
    description: "Sobremesa cremosa e delicada para deixar qualquer momento mais gostoso.",
    longDescription:
      "Preparados em porções individuais com camadas cremosas e apresentação cuidadosa, os flãns artesanais da Caseiritos da Lia levam doçura e praticidade para sobremesas do dia a dia ou eventos.",
    definitionStatement:
      "Os flãns da Caseiritos da Lia são sobremesas caseiras cremosas preparadas em porções individuais sob encomenda, com sabores e valores informados pelo WhatsApp.",
    idealFor: "Sobremesa após o almoço, jantares, pequenas reuniões e encomendas individuais.",
    notIdealFor:
      "Não são indicados para quem prefere sobremesas secas para acompanhar café fora de refrigeração, como sequilhos ou pastel doce.",
    pricingCriteria:
      "Os preços dos flãns consideram o sabor, o tamanho da porção e a quantidade encomendada, sempre confirmados pelo WhatsApp e no catálogo.",
    choosingTips: [
      "Confirme pelo WhatsApp os sabores de flãns disponíveis na produção.",
      "Solicite em porções individuais quando quiser praticidade para servir cada convidado.",
      "Compare com o pudim caseiro caso prefira uma sobremesa inteira tradicional com calda caramelizada.",
    ],
    comparisonSummary: "Sobremesa cremosa em porções individuais, prática para servir direto.",
    highlights: [
      "Consistência cremosa e sabor equilibrado",
      "Embalados com cuidado para conservar frescor e apresentação",
      "Sabores, quantidades e valores consultados no catálogo e atendimento do WhatsApp",
    ],
    faqs: [
      {
        question: "Os flãns da Caseiritos da Lia vêm em porções individuais?",
        answer:
          "Sim. Os flãns são preparados com apresentação cuidadosa em potes individuais, práticos para sobremesas e encontros.",
      },
      {
        question: "Onde verifico os sabores e preços dos flãns?",
        answer:
          "Os sabores disponíveis, tamanhos e preços dos flãns são informados diretamente pelo WhatsApp e exibidos no catálogo oficial do WhatsApp.",
      },
      {
        question: "Qual a diferença entre os flãns e o pudim da Caseiritos da Lia?",
        answer:
          "Os flãns são servidos em potes individuais com camadas cremosas variadas, enquanto o pudim segue a receita tradicional caramelizada.",
      },
      {
        question: "Como faço para pedir flãns para um almoço ou reunião?",
        answer:
          "Basta clicar no botão \"Falar pelo WhatsApp\" para combinar sabores, quantidades e o prazo de preparo com a Caseiritos da Lia.",
      },
    ],
    image: "/imagens/flans-caseiros-artesanais-960.webp",
    imageSmall: "/imagens/flans-caseiros-artesanais-480.webp",
    imageSrcSet:
      "/imagens/flans-caseiros-artesanais-480.webp 480w, /imagens/flans-caseiros-artesanais-960.webp 960w",
    imageWidth: 960,
    imageHeight: 768,
    imageAlt: "Flãns caseiros cremosos em potes individuais na bandeja da Caseiritos da Lia",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Flãns da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre sabores, tamanhos e preços.",
    badgeText: "Sobremesa Especial",
    seoTitle: "Flãns Caseiros Cremosos Sob Encomenda | Caseiritos da Lia",
    seoDescription:
      "Flãns caseiros cremosos e delicados para tornar qualquer momento especial. Consulte tamanhos, sabores e preços diretamente no WhatsApp e no catálogo.",
    primaryKeyword: "flãns caseiros artesanais",
    secondaryKeywords: [
      "flan caseiro no pote",
      "sobremesa cremosa sob encomenda",
      "flãns para festa e lanche",
      "doces caseiros whatsapp",
    ],
  },
  {
    id: "pudim",
    slug: "pudim",
    name: "Pudim",
    categoryLabel: "Doce Caseiro",
    description:
      "Pudim caseiro cremoso com calda caramelizada, preparado com carinho para deixar qualquer momento especial.",
    longDescription:
      "Clássico da confeitaria caseira, o pudim da Caseiritos da Lia é feito de forma artesanal para entregar textura lisa e cremosa envolta em calda caramelizada na medida certa.",
    definitionStatement:
      "O pudim da Caseiritos da Lia é uma sobremesa caseira artesanal de textura cremosa com calda caramelizada tradicional, preparado sob encomenda pelo WhatsApp.",
    idealFor: "Sobremesa de domingo, aniversários, almoços especiais e encomendas sob demanda.",
    notIdealFor:
      "Não é indicado para quem precisa de doces secos de transporte simples sem refrigeração, como sequilhos ou pastel doce.",
    pricingCriteria:
      "O valor do pudim caseiro varia conforme o tamanho escolhido para a sua encomenda. As opções de tamanho e preço são explicadas no WhatsApp e no catálogo.",
    choosingTips: [
      "Informe no WhatsApp quantas pessoas devem dividir o pudim para escolher o tamanho certo.",
      "Combine o horário de retirada ou entrega para manter o pudim refrigerado até a hora de servir.",
      "Considere combinar com flãns individuais se tiver convidados com preferências variadas.",
    ],
    comparisonSummary: "Sobremesa clássica caramelizada de textura cremosa para servir à mesa.",
    highlights: [
      "Textura cremosa e calda caramelizada tradicional",
      "Produção caseira feita sob encomenda",
      "Tamanhos e preços combinados diretamente pelo WhatsApp",
    ],
    faqs: [
      {
        question: "Como encomendar o pudim caseiro da Caseiritos da Lia?",
        answer:
          "Clique em \"Falar pelo WhatsApp\" para conversar diretamente com a Caseiritos da Lia sobre disponibilidade, tamanhos e preços do pudim.",
      },
      {
        question: "O pudim da Caseiritos da Lia tem tamanhos diferentes?",
        answer:
          "Sim, os tamanhos e os respectivos valores são conversados no WhatsApp e também ficam listados no catálogo oficial do WhatsApp.",
      },
      {
        question: "Qual a diferença entre o pudim e os flãns da Caseiritos da Lia?",
        answer:
          "O pudim traz a textura clássica cremosa com calda caramelizada tradicional, enquanto os flãns são preparados em porções individuais cremosas.",
      },
      {
        question: "O pudim é preparado na hora ou sob encomenda?",
        answer:
          "O pudim é produzido artesanalmente sob encomenda para preservar a cremosidade e a qualidade da calda até a entrega.",
      },
    ],
    image: "/imagens/pudim-caseiro-caramelizado-947.webp",
    imageSmall: "/imagens/pudim-caseiro-caramelizado-480.webp",
    imageSrcSet:
      "/imagens/pudim-caseiro-caramelizado-480.webp 480w, /imagens/pudim-caseiro-caramelizado-947.webp 947w",
    imageWidth: 947,
    imageHeight: 1000,
    imageAlt: "Pudim caseiro cremoso com calda caramelizada da Caseiritos da Lia",
    whatsappMessage:
      "Oii! Gostaria de falar sobre Pudim da Caseiritos da Lia!\n\nVi no site e gostaria de saber sobre tamanhos, preços e disponibilidade.",
    badgeText: "Clássico Caseiro",
    seoTitle: "Pudim Caseiro Cremoso com Calda | Caseiritos da Lia",
    seoDescription:
      "Pudim caseiro cremoso com calda caramelizada preparado com carinho. Tamanhos e preços conversados diretamente no WhatsApp da Caseiritos da Lia!",
    primaryKeyword: "pudim caseiro cremoso",
    secondaryKeywords: [
      "pudim com calda caramelizada",
      "pudim artesanal sob encomenda",
      "encomendar pudim caseiro whatsapp",
      "sobremesa tradicional caseira",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como faço para pedir os salgados e doces da Caseiritos da Lia?",
    answer:
      "Todo o atendimento e as vendas da Caseiritos da Lia acontecem diretamente pelo WhatsApp. Basta clicar em \"Falar pelo WhatsApp\" no site para conversar conosco, tirar dúvidas e combinar a sua encomenda.",
  },
  {
    question: "Como funcionam os preços e os tamanhos dos produtos?",
    answer:
      "Os tamanhos, sabores e preços não ficam fixos na página porque cada pedido é alinhado diretamente pelo WhatsApp conforme a sua necessidade. Você também pode conferir essas opções no catálogo oficial do WhatsApp.",
  },
  {
    question: "Onde posso consultar o catálogo completo da Caseiritos da Lia?",
    answer:
      "O catálogo completo da Caseiritos da Lia fica disponível diretamente no WhatsApp comercial pelo número (71) 98380-2004. Ao iniciar a conversa pelo botão principal do site, você visualiza o catálogo e recebe atendimento direto.",
  },
  {
    question: "Quais salgados e doces fazem parte do cardápio artesanal?",
    answer:
      "O cardápio da Caseiritos da Lia reúne seis especialidades caseiras: empadinha de frango, torta de frango, pastel doce, sequilhos doces e salgados, flãns e pudim caramelizado.",
  },
  {
    question: "Os produtos são feitos à pronta-entrega ou sob encomenda?",
    answer:
      "A Caseiritos da Lia trabalha de forma artesanal sob encomenda para garantir que cada salgado e doce chegue fresco. Pelo WhatsApp combinamos sabores, quantidades, horário e entrega.",
  },
  {
    question: "Como escolher entre empadinha de frango e torta de frango?",
    answer:
      "A empadinha de frango é indicada para servir em porções individuais durante lanches e cafés, enquanto a torta de frango é preparada em formato maior para fatiar e dividir à mesa.",
  },
  {
    question: "Para quem os produtos da Caseiritos da Lia não são indicados?",
    answer:
      "Os preparos da Caseiritos da Lia não são indicados para quem busca produtos industrializados de entrega automática sem diálogo prévio, pois todo atendimento e personalização são combinados pelo WhatsApp.",
  },
  {
    question: "Como acompanhar novidades e fotos da Caseiritos da Lia?",
    answer:
      "Além do site oficial e do atendimento pelo WhatsApp, você acompanha as publicações, novidades e preparos caseiros pelo perfil oficial no Instagram @caseiritosdaeliana.",
  },
];

export const ABOUT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "O que é a Caseiritos da Lia?",
    answer: BRAND_CANONICAL_DEFINITION,
  },
  {
    question: "Quem prepara os salgados e doces da Caseiritos da Lia?",
    answer:
      "Os produtos são preparados artesanalmente por Lia, que cuida manualmente das massas, recheios e sobremesas e também realiza o atendimento direto aos clientes pelo WhatsApp.",
  },
  {
    question: "Qual é o diferencial do preparo artesanal da Caseiritos da Lia?",
    answer:
      "A produção acontece em ritmo caseiro e sob encomenda, com atenção manual em cada receita e flexibilidade para combinar tamanhos e sabores direto com quem vai receber o pedido.",
  },
  {
    question: "Por que os preços não são cobrados automaticamente no site?",
    answer:
      "Porque a venda principal acontece pelo WhatsApp: lá você consulta o catálogo oficial e conversa sobre tamanhos, sabores, quantidades e valores adequados para o seu momento.",
  },
  {
    question: "Quais categorias de produtos a Caseiritos da Lia oferece?",
    answer:
      "A marca oferece salgados caseiros (empadinha de frango e torta de frango), biscoitos artesanais (sequilhos doces e salgados) e doces/sobremesas (pastel doce, flãns e pudim).",
  },
  {
    question: "Como acompanhar as novidades da Caseiritos da Lia?",
    answer:
      "As atualizações e fotos dos produtos são compartilhadas no Instagram oficial @caseiritosdaeliana, além do catálogo direto no WhatsApp.",
  },
];

export const CONTACT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Qual é o número oficial do WhatsApp da Caseiritos da Lia?",
    answer:
      "O número oficial para falar com a Caseiritos da Lia, acessar o catálogo e fazer encomendas é o WhatsApp (71) 98380-2004.",
  },
  {
    question: "Como funciona o passo a passo para encomendar pelo WhatsApp?",
    answer:
      "Primeiro você escolhe os sabores desejados no site ou no catálogo do WhatsApp; depois conversa conosco sobre tamanhos, sabores e preços; por fim combina quantidade, horário e entrega.",
  },
  {
    question: "O catálogo do WhatsApp mostra opções e informações dos produtos?",
    answer:
      "Sim. Ao abrir a conversa pelo botão \"Falar pelo WhatsApp\", você pode visualizar o catálogo da Caseiritos da Lia e tirar dúvidas diretamente no atendimento.",
  },
  {
    question: "Posso pedir mais de um produto diferente na mesma encomenda?",
    answer:
      "Sim. Durante a conversa no WhatsApp você pode combinar salgados e doces diferentes do cardápio artesanal de acordo com a disponibilidade.",
  },
  {
    question: "Qual é o Instagram oficial da Caseiritos da Lia?",
    answer:
      "O perfil oficial da marca no Instagram é @caseiritosdaeliana, acessível diretamente pelos links da página de Contato e do rodapé.",
  },
  {
    question: "O site possui checkout ou pagamento online?",
    answer:
      "Não. O site apresenta o cardápio artesanal e direciona o cliente para o WhatsApp oficial, onde todo orçamento, forma de pagamento e entrega são combinados.",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}
