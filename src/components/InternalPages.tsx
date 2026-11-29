import React, { useState } from 'react';
import {
  ABOUT_FAQ_ITEMS,
  ABOUT_IMAGE_ASSET,
  BRAND_CANONICAL_DEFINITION,
  BRAND_FOUNDER,
  BRAND_NAME,
  CONTACT_FAQ_ITEMS,
  FaqItem,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LAST_UPDATED_DISPLAY,
  PRODUCTS,
  ProductItem,
  READY_MESSAGES,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
  getSafeExternalUrl,
} from '../config.ts';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { trackConversionEvent } from '../seo/analytics.ts';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Heart,
  Instagram,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

interface BreadcrumbEntry {
  label: string;
  href?: string;
}

const Breadcrumb: React.FC<{ items: BreadcrumbEntry[]; onNavigate: (path: string) => void }> = ({
  items,
  onNavigate,
}) => (
  <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#7A3E48]">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={item.label}>
          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#BE123C]/60" aria-hidden="true" />}
          {item.href && !isLast ? (
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href!);
              }}
              className="font-medium text-[#881337] hover:text-[#E11D48] hover:underline"
            >
              {item.label}
            </a>
          ) : (
            <span className="font-semibold text-[#4C0519]" aria-current={isLast ? 'page' : undefined}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);

const InlineFaqBlock: React.FC<{ title: string; items: FaqItem[]; idPrefix: string }> = ({
  title,
  items,
  idPrefix,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mt-10 sm:mt-14 border-t border-[#F7D6DC] pt-10">
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#4C0519]">
        {title}
      </h2>
      <div className="mt-5 space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `${idPrefix}-panel-${idx}`;
          const buttonId = `${idPrefix}-button-${idx}`;

          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-[#F3CBD2] bg-white shadow-xs"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left font-display text-base sm:text-lg font-bold text-[#4C0519] hover:text-[#BE123C] focus:outline-hidden"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#BE123C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={isOpen ? 'block px-5 pb-4 pt-0.5' : 'hidden'}
              >
                <p className="text-sm sm:text-base leading-relaxed text-[#5F3039]">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export const ProductDetailPage: React.FC<PageProps & { product: ProductItem }> = ({
  product,
  onNavigate,
}) => {
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <article className="py-8 sm:py-14 bg-[#FFFBF7]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          onNavigate={onNavigate}
          items={[
            { label: 'Início', href: '/' },
            { label: 'Produtos', href: '/#produtos' },
            { label: product.name },
          ]}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#F3CBD2] bg-white p-2.5 shadow-xl shadow-rose-950/10">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-rose-50">
                <img
                  src={product.image}
                  srcSet={product.imageSrcSet}
                  sizes="(max-width: 1023px) 100vw, 560px"
                  width={product.imageWidth}
                  height={product.imageHeight}
                  alt={product.imageAlt}
                  className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-rose-200 bg-[#FFF0F3] px-3.5 py-1 text-xs font-bold tracking-wider text-[#BE123C] uppercase">
                {product.categoryLabel}
              </span>
              <span className="text-xs text-[#7A3E48]">
                Atualizado em {LAST_UPDATED_DISPLAY}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#4C0519] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Resumo rápido citável no topo da página */}
            <div className="mt-4 rounded-2xl border border-[#F3CBD2] bg-white p-4 shadow-xs">
              <p className="text-xs font-bold tracking-wider text-[#BE123C] uppercase">
                Resumo rápido
              </p>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#4C0519]">
                {product.definitionStatement}
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-[#F7CCD5] bg-[#FFF5F6] p-5">
              <p className="text-sm sm:text-base font-medium text-[#4C0519]">
                Tamanhos, sabores e preços são todos conversados diretamente pelo WhatsApp {WHATSAPP_DISPLAY} e também constam no catálogo do WhatsApp.
              </p>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink(product.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_click', `produto_${product.slug}`)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E11D48] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/15 transition-all duration-200 hover:bg-[#BE123C]"
                >
                  <WhatsAppIcon className="h-5 w-5 fill-current" />
                  <span>Falar pelo WhatsApp</span>
                </a>
                <a
                  href="/#produtos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/#produtos');
                  }}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#BE123C]/30 bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#881337] transition-colors hover:border-[#BE123C] hover:bg-rose-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Voltar ao cardápio</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Blocos estruturados de cobertura completa do tema (Query Fan-Out) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-xs">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C0519]">
              O que é {product.name} da {BRAND_NAME}?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F3039]">
              {product.longDescription}
            </p>
            <ul className="mt-4 space-y-2 text-sm sm:text-base text-[#5F3039]">
              {product.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-xs">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C0519]">
              Para quem é indicado e quando não é indicado?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F3039]">
              <strong className="text-[#4C0519]">Indicado para:</strong> {product.idealFor}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F3039]">
              <strong className="text-[#4C0519]">Quando não é indicado:</strong> {product.notIdealFor}
            </p>
          </section>

          <section className="rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-xs lg:col-span-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C0519]">
              Do que depende o preço e como escolher {product.name}?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F3039]">
              {product.pricingCriteria}
            </p>
            {/* GEO: inserir faixa de preço real, peso ou tamanhos padrão deste produto aqui */}
            <h3 className="mt-5 font-display text-base sm:text-lg font-bold text-[#4C0519]">
              Dicas para acertar no pedido
            </h3>
            <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-sm sm:text-base text-[#5F3039]">
              {product.choosingTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ol>
          </section>
        </div>

        {/* Tabela comparativa com outras opções da Caseiritos da Lia */}
        <section className="mt-10 rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-xs">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C0519]">
            Comparação de {product.name} com outras opções da {BRAND_NAME}
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5F3039]">
            Veja como {product.name} se compara a outros itens artesanais do cardápio da {BRAND_NAME} para escolher a melhor combinação.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#F3CBD2] bg-[#FFF0F3] text-[#4C0519]">
                  <th scope="col" className="px-4 py-3 font-bold">Produto</th>
                  <th scope="col" className="px-4 py-3 font-bold">Categoria</th>
                  <th scope="col" className="px-4 py-3 font-bold">Característica</th>
                  <th scope="col" className="px-4 py-3 font-bold">Indicação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100 text-[#5F3039]">
                <tr className="bg-[#FFF5F6] font-medium text-[#4C0519]">
                  <td className="px-4 py-3">{product.name} (Atual)</td>
                  <td className="px-4 py-3">{product.categoryLabel}</td>
                  <td className="px-4 py-3">{product.comparisonSummary}</td>
                  <td className="px-4 py-3">{product.idealFor}</td>
                </tr>
                {relatedProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FFFBF7]">
                    <td className="px-4 py-3 font-semibold">
                      <a
                        href={`/produtos/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/produtos/${item.slug}`);
                        }}
                        className="text-[#BE123C] hover:underline"
                      >
                        {item.name}
                      </a>
                    </td>
                    <td className="px-4 py-3">{item.categoryLabel}</td>
                    <td className="px-4 py-3">{item.comparisonSummary}</td>
                    <td className="px-4 py-3">{item.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Outros sabores relacionados */}
        <section className="mt-10 sm:mt-14 border-t border-[#F7D6DC] pt-10">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#4C0519]">
            Outros sabores artesanais da {BRAND_NAME}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedProducts.map((item) => (
              <a
                key={item.id}
                href={`/produtos/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/produtos/${item.slug}`);
                }}
                className="group overflow-hidden rounded-2xl border border-[#F3CBD2] bg-white p-4 shadow-xs transition-all hover:-translate-y-1 hover:border-[#E11D48]/40 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-rose-50">
                  <img
                    src={item.imageSmall}
                    srcSet={item.imageSrcSet}
                    sizes="(max-width: 639px) 100vw, 320px"
                    width={item.imageWidth}
                    height={item.imageHeight}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-300 group-hover:scale-105`}
                  />
                </div>
                <span className="mt-3 block text-[11px] font-bold tracking-widest text-[#BE123C] uppercase">
                  {item.categoryLabel}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#4C0519] group-hover:text-[#BE123C]">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-[#5F3039] line-clamp-2">{item.description}</p>
              </a>
            ))}
          </div>
        </section>

        <InlineFaqBlock
          title={`Perguntas frequentes sobre ${product.name}`}
          items={product.faqs}
          idPrefix={`faq-${product.slug}`}
        />
      </div>
    </article>
  );
};

export const AboutPage: React.FC<PageProps> = ({ onNavigate }) => (
  <article className="py-8 sm:py-14 bg-[#FFFBF7]">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Início', href: '/' }, { label: 'Sobre' }]}
      />

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-[#F3CBD2] bg-white p-2.5 shadow-xl shadow-rose-950/10">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-rose-50">
              <img
                src={ABOUT_IMAGE_ASSET.src}
                srcSet={ABOUT_IMAGE_ASSET.srcSet}
                sizes="(max-width: 1023px) 100vw, 448px"
                width={ABOUT_IMAGE_ASSET.width}
                height={ABOUT_IMAGE_ASSET.height}
                alt={ABOUT_IMAGE_ASSET.alt}
                className="h-full w-full object-cover object-top"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-[#FFF0F3] px-3.5 py-1 text-xs font-bold text-[#881337] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
              Nossa Essência
            </span>
            <span className="text-xs text-[#7A3E48]">
              Atualizado em {LAST_UPDATED_DISPLAY}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#4C0519]">
            Sobre a {BRAND_NAME}
          </h1>

          <div className="mt-4 rounded-2xl border border-[#F3CBD2] bg-white p-4 shadow-xs">
            <p className="text-xs font-bold tracking-wider text-[#BE123C] uppercase">
              Resumo da marca
            </p>
            <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#4C0519]">
              {BRAND_CANONICAL_DEFINITION}
            </p>
          </div>

          <p className="mt-4 text-base leading-relaxed text-[#5F3039]">
            {BRAND_FOUNDER.shortBio}
          </p>
          {/* GEO: inserir data de fundação, história detalhada e cidade/região de atendimento real aqui */}
        </div>
      </div>

      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#F3CBD2] bg-white p-5">
          <Heart className="h-6 w-6 text-[#E11D48]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#4C0519]">Cuidado Manual</h2>
          <p className="mt-1.5 text-sm text-[#5F3039]">
            Massas e recheios preparados manualmente para entregar textura delicada e sabor caseiro.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F3CBD2] bg-white p-5">
          <Sparkles className="h-6 w-6 text-[#E11D48]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#4C0519]">Seis Especialidades</h2>
          <p className="mt-1.5 text-sm text-[#5F3039]">
            Empadinha de frango, torta de frango, pastel doce, sequilhos doces e salgados, flãns e pudim.
          </p>
        </div>
        <div className="rounded-2xl border border-[#F3CBD2] bg-white p-5">
          <MessageCircle className="h-6 w-6 text-[#E11D48]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#4C0519]">Atendimento Direto</h2>
          <p className="mt-1.5 text-sm text-[#5F3039]">
            Tamanhos, sabores e preços conversados diretamente pelo WhatsApp {WHATSAPP_DISPLAY} e exibidos no catálogo.
          </p>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('whatsapp_click', 'sobre_cta')}
          className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E11D48] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/15 hover:bg-[#BE123C]"
        >
          <WhatsAppIcon className="h-5 w-5 fill-current" />
          <span>Falar pelo WhatsApp</span>
        </a>
        <a
          href="/#produtos"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/#produtos');
          }}
          className="min-h-[48px] inline-flex items-center justify-center rounded-full border-2 border-[#BE123C]/30 bg-white px-6 py-3 text-base font-semibold text-[#881337] hover:border-[#BE123C]"
        >
          Ver todos os sabores do cardápio
        </a>
      </div>

      <InlineFaqBlock
        title={`Perguntas frequentes sobre a ${BRAND_NAME}`}
        items={ABOUT_FAQ_ITEMS}
        idPrefix="faq-sobre"
      />
    </div>
  </article>
);

export const ContactPage: React.FC<PageProps> = ({ onNavigate }) => (
  <article className="py-8 sm:py-14 bg-[#FFFBF7]">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Início', href: '/' }, { label: 'Contato' }]}
      />

      <p className="text-xs text-[#7A3E48]">
        Atualizado em {LAST_UPDATED_DISPLAY}
      </p>

      <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#4C0519]">
        Contato e Encomendas da {BRAND_NAME}
      </h1>

      <div className="mt-4 rounded-2xl border border-[#F3CBD2] bg-white p-4 shadow-xs">
        <p className="text-xs font-bold tracking-wider text-[#BE123C] uppercase">
          Resumo de atendimento
        </p>
        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#5F3039]">
          O canal principal de vendas da {BRAND_NAME} é o WhatsApp <strong>{WHATSAPP_DISPLAY}</strong>. Pelo WhatsApp você acessa o catálogo completo e conversa sobre tamanhos, sabores disponíveis, preços e prazos de entrega.
        </p>
      </div>
      {/* GEO: inserir horários reais de atendimento, cidade/região atendida e e-mail comercial aqui */}

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <a
          href={buildWhatsAppLink(READY_MESSAGES.encomenda)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('whatsapp_click', 'contato_card')}
          className="flex items-start gap-4 rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#E11D48]/50 hover:shadow-md"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E11D48] text-white">
            <WhatsAppIcon className="h-6 w-6 fill-current" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#4C0519]">WhatsApp e Catálogo</h2>
            <p className="mt-1 text-sm font-semibold text-[#BE123C]">{WHATSAPP_DISPLAY}</p>
            <p className="mt-2 text-sm text-[#5F3039]">
              Clique para falar diretamente conosco, consultar preços e tamanhos e fazer sua encomenda.
            </p>
          </div>
        </a>

        <a
          href={getSafeExternalUrl(INSTAGRAM_URL, 'https://www.instagram.com/')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('instagram_click', 'contato_card')}
          className="flex items-start gap-4 rounded-3xl border border-[#F3CBD2] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#E11D48]/50 hover:shadow-md"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white">
            <Instagram className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#4C0519]">Instagram Oficial</h2>
            <p className="mt-1 text-sm font-semibold text-[#BE123C]">{INSTAGRAM_HANDLE}</p>
            <p className="mt-2 text-sm text-[#5F3039]">
              Acompanhe nossas novidades, fotos dos preparos caseiros e atualizações do cardápio.
            </p>
          </div>
        </a>
      </div>

      <section className="mt-8 rounded-3xl border border-[#F3CBD2] bg-[#FFF5F6] p-6">
        <h2 className="font-display text-xl font-bold text-[#4C0519]">
          Como funciona o passo a passo da encomenda?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm sm:text-base text-[#5F3039] leading-relaxed">
          <li>
            Explore os itens no{' '}
            <a
              href="/#produtos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#produtos');
              }}
              className="font-semibold text-[#BE123C] underline"
            >
              cardápio artesanal da {BRAND_NAME}
            </a>{' '}
            ou abra o catálogo oficial pelo WhatsApp.
          </li>
          <li>Converse pelo WhatsApp {WHATSAPP_DISPLAY} sobre sabores disponíveis, tamanhos e preços.</li>
          <li>Confirme as quantidades, a data, o horário e a entrega ou retirada sob encomenda.</li>
        </ol>
      </section>

      <InlineFaqBlock
        title="Perguntas frequentes sobre contato e pedidos"
        items={CONTACT_FAQ_ITEMS}
        idPrefix="faq-contato"
      />
    </div>
  </article>
);

export const PrivacyPolicyPage: React.FC<PageProps> = ({ onNavigate }) => (
  <article className="py-8 sm:py-14 bg-[#FFFBF7]">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Início', href: '/' }, { label: 'Política de Privacidade' }]}
      />

      <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-wider text-[#BE123C] uppercase">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-[#E11D48]" />
          Transparência
        </span>
        <span className="font-normal normal-case text-[#7A3E48]">
          Atualizado em {LAST_UPDATED_DISPLAY}
        </span>
      </div>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#4C0519]">
        Política de Privacidade da {BRAND_NAME}
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-[#5F3039]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">1. Natureza deste site</h2>
          <p className="mt-2">
            O site da {BRAND_NAME} tem caráter informativo e comercial para apresentação dos nossos salgados e doces artesanais. Não disponibilizamos formulários de cadastro, login, área de membros ou armazenamento de dados pessoais em banco de dados pelo site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">2. Atendimento pelo WhatsApp e Instagram</h2>
          <p className="mt-2">
            Ao clicar nos botões para falar pelo WhatsApp {WHATSAPP_DISPLAY} ou acessar o perfil no Instagram ({INSTAGRAM_HANDLE}), você será direcionado para essas plataformas externas, que operam sob suas próprias políticas de privacidade e termos de serviço.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">3. Cookies e métricas de acesso</h2>
          <p className="mt-2">
            Por padrão, este site estático não grava cookies de rastreamento nem armazena identificadores no navegador. Caso ferramentas de medição de audiência sejam ativadas pelo responsável pelo site, os eventos servirão apenas para entender acessos e cliques nos canais de atendimento.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">4. Contato sobre privacidade</h2>
          <p className="mt-2">
            Para qualquer dúvida sobre esta política ou sobre o atendimento da {BRAND_NAME}, utilize nossa página de{' '}
            <a
              href="/contato"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contato');
              }}
              className="font-semibold text-[#BE123C] underline"
            >
              Contato pelo WhatsApp
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  </article>
);

export const TermsPage: React.FC<PageProps> = ({ onNavigate }) => (
  <article className="py-8 sm:py-14 bg-[#FFFBF7]">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <Breadcrumb
        onNavigate={onNavigate}
        items={[{ label: 'Início', href: '/' }, { label: 'Termos de Uso' }]}
      />

      <p className="text-xs text-[#7A3E48]">
        Atualizado em {LAST_UPDATED_DISPLAY}
      </p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#4C0519]">
        Termos de Uso e Atendimento da {BRAND_NAME}
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-[#5F3039]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">1. Apresentação do cardápio</h2>
          <p className="mt-2">
            As imagens e descrições exibidas no site da {BRAND_NAME} ilustram os produtos artesanais preparados sob encomenda. Como os pedidos são personalizados, tamanhos, sabores e preços são sempre conversados e confirmados diretamente pelo WhatsApp e no catálogo do WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">2. Pedidos e encomendas</h2>
          <p className="mt-2">
            Nenhuma venda é finalizada automaticamente pelo site. Todo orçamento, disponibilidade de agenda, formas de pagamento e detalhes de entrega são combinados diretamente no atendimento pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#4C0519]">3. Propriedade do conteúdo</h2>
          <p className="mt-2">
            A marca, logomarca, fotografias e textos deste site pertencem à {BRAND_NAME}, não sendo permitida a reprodução comercial sem autorização prévia.
          </p>
        </section>

        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 font-semibold text-[#BE123C] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para a página inicial</span>
          </a>
        </div>
      </div>
    </div>
  </article>
);

export const NotFoundPage: React.FC<PageProps> = ({ onNavigate }) => (
  <section className="py-16 sm:py-24 bg-[#FFFBF7] text-center">
    <div className="mx-auto max-w-2xl px-4 sm:px-6">
      <span className="inline-block rounded-full border border-rose-200 bg-[#FFF0F3] px-4 py-1 text-xs font-bold tracking-widest text-[#BE123C] uppercase">
        Erro 404
      </span>
      <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-[#4C0519]">
        Página não encontrada
      </h1>
      <p className="mt-4 text-base sm:text-lg text-[#5F3039]">
        O endereço que você acessou não existe ou mudou de lugar. Use os links abaixo para conhecer os salgados e doces artesanais da {BRAND_NAME}.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#E11D48] px-7 py-3.5 text-base font-semibold text-white shadow-md hover:bg-[#BE123C]"
        >
          Ir para a página inicial
        </a>
        <a
          href="/#produtos"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/#produtos');
          }}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full border-2 border-[#BE123C]/30 bg-white px-6 py-3 text-base font-semibold text-[#881337] hover:border-[#BE123C]"
        >
          Ver nossos produtos
        </a>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium text-[#881337]">
        <a
          href="/sobre"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/sobre');
          }}
          className="hover:underline"
        >
          Sobre a marca
        </a>
        <a
          href="/contato"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contato');
          }}
          className="hover:underline"
        >
          Contato pelo WhatsApp
        </a>
      </div>
    </div>
  </section>
);
