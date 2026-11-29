import React from 'react';
import {
  BRAND_NAME,
  PRODUCTS,
  ProductItem,
  buildWhatsAppLink,
} from '../config.ts';
import { ProductCard } from './ProductCard.tsx';
import { ScrollReveal, RevealDelay } from './ScrollReveal.tsx';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { trackConversionEvent } from '../seo/analytics.ts';

const CARD_STAGGER_DELAYS: RevealDelay[] = [0, 100, 200];

export const ProductsSection: React.FC = () => {

  return (
    <section id="produtos" className="mobile-defer-section relative scroll-mt-16 py-10 sm:py-16 bg-[#FFFBF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção em formato citável (Resposta primeiro) */}
        <div className="text-center max-w-3xl mx-auto">
          <ScrollReveal variant="fade-up" duration={600} delay={0}>
            <span className="text-xs font-bold tracking-widest text-[#BE123C] uppercase">
              Cardápio Artesanal
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" duration={700} delay={80}>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#4C0519] sm:text-4xl lg:text-5xl">
              Quais salgados e doces a {BRAND_NAME} prepara?
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" duration={700} delay={160}>
            <p className="mt-3 text-base sm:text-lg text-[#5F3039] leading-relaxed">
              A {BRAND_NAME} prepara seis especialidades caseiras sob encomenda: empadinha de frango, torta de frango, pastel doce, sequilhos doces e salgados, flãns e pudim caramelizado. Todos os itens são produzidos artesanalmente em pequenos lotes para cafés, lanches e encontros.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fade-in" duration={750} delay={240}>
            <p className="mt-2.5 text-sm font-medium text-[#881337]">
              Tamanhos, sabores disponíveis e preços são conversados diretamente pelo WhatsApp e constam no catálogo do WhatsApp.
            </p>
          </ScrollReveal>
        </div>

        {/* Grade centralizada de produtos */}
        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-5 sm:gap-6">
          {PRODUCTS.map((product: ProductItem, idx: number) => (
            <div
              key={product.id}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)]"
            >
              <ScrollReveal
                variant="fade-up"
                duration={700}
                delay={CARD_STAGGER_DELAYS[idx % 3] ?? 0}
                className="h-full"
              >
                <ProductCard product={product} />
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Chamada única do cardápio para o WhatsApp e Catálogo */}
        <ScrollReveal variant="fade-up" duration={700} delay={120}>
          <div className="mt-8 sm:mt-10 mx-auto max-w-2xl rounded-3xl border border-[#F3CBD2] bg-white/90 p-5 sm:p-7 text-center shadow-sm">
            <p className="font-display text-xl sm:text-2xl font-bold text-[#4C0519]">
              Gostou de algum sabor?
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#5F3039] leading-relaxed">
              Tamanhos, sabores e preços são todos conversados pelo WhatsApp. Nosso atendimento e vendas acontecem por lá e você também pode conferir tudo direto no nosso <strong>catálogo do WhatsApp</strong>.
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_click', 'produtos_cta')}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E11D48] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/15 transition-all duration-200 hover:bg-[#BE123C] hover:shadow-xl hover:shadow-rose-900/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-98"
              >
                <WhatsAppIcon className="h-5 w-5 fill-current" />
                <span>Falar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
