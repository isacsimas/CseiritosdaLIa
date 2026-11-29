import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { CaseritosLogo } from './CaseritosLogo.tsx';
import { ScrollReveal } from './ScrollReveal.tsx';
import {
  BRAND_CANONICAL_DEFINITION,
  HERO_IMAGE_ASSET,
  LAST_UPDATED_DISPLAY,
  buildWhatsAppLink,
} from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';
import { ArrowDown, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    const productsEl = document.getElementById('produtos');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF5F6] via-[#FFFBF7] to-[#FFFBF7] pt-5 pb-10 sm:pt-8 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      {/* Elementos decorativos de fundo sutis (ocultos no mobile para evitar custo de blur na GPU) */}
      <div
        className="pointer-events-none hidden md:block absolute -top-24 -right-24 h-80 w-80 rounded-full bg-rose-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden md:block absolute top-1/2 -left-20 h-72 w-72 rounded-full bg-pink-100/50 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          
          {/* Coluna de Conteúdo Editorial */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <ScrollReveal variant="fade-up" duration={600} delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-white/95 md:bg-white/80 px-3.5 py-1 shadow-xs md:backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#881337] uppercase">
                  Alimentos Artesanais & Caseiros
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" duration={750} delay={80}>
              <h1 className="mt-3.5 sm:mt-4 text-balance font-display text-3xl font-extrabold tracking-tight text-[#4C0519] sm:text-5xl lg:text-[54px] leading-[1.12]">
                Um pedacinho de carinho em cada mordida.
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" duration={750} delay={160}>
              <p className="mt-4 sm:mt-5 text-balance text-base sm:text-lg text-[#5F3039] leading-relaxed max-w-xl mx-auto lg:mx-0">
                {BRAND_CANONICAL_DEFINITION}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" duration={700} delay={240}>
              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_click', 'hero_cta')}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E11D48] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-900/20 transition-all duration-200 hover:bg-[#BE123C] hover:shadow-xl hover:shadow-rose-900/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-98"
                >
                  <WhatsAppIcon className="h-5 w-5 fill-current" />
                  <span>Falar pelo WhatsApp</span>
                </a>

                <a
                  href="#produtos"
                  onClick={scrollToProducts}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#BE123C]/30 bg-white/90 px-6 py-3 text-base font-semibold text-[#881337] transition-all duration-200 hover:border-[#BE123C] hover:bg-rose-50/70 hover:text-[#4C0519]"
                >
                  <span>Ver nossos produtos</span>
                  <ArrowDown className="h-4 w-4 text-[#BE123C]" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-in" duration={750} delay={320}>
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-[#7A3E48]">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                  Venda principal pelo WhatsApp
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                  Tamanhos, sabores e preços no WhatsApp
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                  Atualizado em {LAST_UPDATED_DISPLAY}
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Coluna Visual: Composição Fotográfica com Selo da Caseiritos */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              
              {/* Moldura deitada (4:3) enquadrando toda a mesa artesanal */}
              <ScrollReveal variant="scale" duration={850} delay={120}>
                <div className="relative overflow-hidden rounded-3xl border border-[#F3CBD2] bg-white p-2 shadow-2xl shadow-rose-950/10">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-rose-50">
                    <img
                      src={HERO_IMAGE_ASSET.src}
                      srcSet={HERO_IMAGE_ASSET.srcSet}
                      sizes="(max-width: 1023px) 92vw, 560px"
                      width={HERO_IMAGE_ASSET.width}
                      height={HERO_IMAGE_ASSET.height}
                      alt={HERO_IMAGE_ASSET.alt}
                      className="h-full w-full object-cover object-[50%_72%] transition-transform duration-700 md:hover:scale-103"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Selo circular da Caseiritos da Lia centralizado no círculo */}
              <ScrollReveal
                variant="fade-in"
                duration={700}
                delay={240}
                className="absolute -bottom-4 left-2 sm:-bottom-6 sm:-left-5"
              >
                <div className="flex items-center justify-center rounded-full bg-white/95 p-1.5 shadow-xl shadow-rose-950/15 border border-rose-100 md:backdrop-blur-xs transition-transform duration-300 md:hover:scale-105">
                  <CaseritosLogo size={92} showTextBeside={false} />
                </div>
              </ScrollReveal>

              {/* Card flutuante artesanal */}
              <ScrollReveal
                variant="slide-left"
                duration={700}
                delay={300}
                className="absolute -top-3 right-2 sm:-top-4 sm:-right-4"
              >
                <div className="rounded-2xl border border-rose-100/80 bg-white/95 px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg shadow-rose-950/10 md:backdrop-blur-xs">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-[#BE123C]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#4C0519]">100% Caseiro</p>
                      <p className="text-[11px] text-[#7A3E48]">Feito sob encomenda</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
