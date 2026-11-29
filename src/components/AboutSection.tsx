import React from 'react';
import {
  ABOUT_IMAGE_ASSET,
  BRAND_CANONICAL_DEFINITION,
  BRAND_FOUNDER,
  BRAND_NAME,
} from '../config.ts';
import { ScrollReveal } from './ScrollReveal.tsx';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';

interface AboutSectionProps {
  onNavigate?: (path: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section id="sobre" className="mobile-defer-section relative scroll-mt-16 overflow-hidden bg-[#FFF5F6] py-10 sm:py-16 border-y border-[#F7D6DC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          
          {/* Lado Esquerdo: Foto da Lia com preparo artesanal */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              
              <ScrollReveal variant="scale" duration={850} delay={0}>
                <div className="overflow-hidden rounded-3xl border-2 border-white bg-white p-2.5 shadow-xl shadow-rose-950/10">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-rose-100">
                    <img
                      src={ABOUT_IMAGE_ASSET.src}
                      srcSet={ABOUT_IMAGE_ASSET.srcSet}
                      sizes="(max-width: 1023px) 92vw, 512px"
                      width={ABOUT_IMAGE_ASSET.width}
                      height={ABOUT_IMAGE_ASSET.height}
                      alt={ABOUT_IMAGE_ASSET.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-700 md:hover:scale-103"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Emblema decorativo de selo */}
              <ScrollReveal
                variant="slide-left"
                duration={700}
                delay={240}
                className="absolute -bottom-5 right-2 sm:-bottom-8 sm:-right-6"
              >
                <div className="rounded-2xl border border-rose-100 bg-white/95 p-3.5 sm:p-4 shadow-xl shadow-rose-950/10 md:backdrop-blur-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F3] text-[#BE123C]">
                      <Heart className="h-6 w-6 fill-[#E11D48] text-[#E11D48]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#4C0519]">Preparo artesanal</p>
                      <p className="text-[11px] text-[#7A3E48]">Produzido por {BRAND_FOUNDER.name}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>

          {/* Lado Direito: Resposta direta + pilares factuais */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <ScrollReveal variant="fade-up" duration={600} delay={80}>
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#881337] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
                Nossa Essência
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" duration={700} delay={160}>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#4C0519] sm:text-4xl lg:text-5xl">
                O que é a {BRAND_NAME} e como funciona o preparo?
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" duration={700} delay={240}>
              <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#5F3039]">
                {BRAND_CANONICAL_DEFINITION} {BRAND_FOUNDER.shortBio}
              </p>
            </ScrollReveal>

            {/* Três pilares visuais factuais */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <ScrollReveal variant="fade-up" duration={650} delay={80} className="h-full">
                <div className="h-full rounded-2xl border border-rose-200/60 bg-white/80 p-3.5 sm:p-4">
                  <p className="font-display text-base font-bold text-[#4C0519]">Cuidado Manual</p>
                  <p className="mt-1 text-xs text-[#7A3E48]">Massas e recheios preparados manualmente em pequenos lotes.</p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" duration={650} delay={160} className="h-full">
                <div className="h-full rounded-2xl border border-rose-200/60 bg-white/80 p-3.5 sm:p-4">
                  <p className="font-display text-base font-bold text-[#4C0519]">Receitas Caseiras</p>
                  <p className="mt-1 text-xs text-[#7A3E48]">Seis opções doces e salgadas feitas para cafés e lanches.</p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" duration={650} delay={240} className="h-full">
                <div className="h-full rounded-2xl border border-rose-200/60 bg-white/80 p-3.5 sm:p-4">
                  <p className="font-display text-base font-bold text-[#4C0519]">Sob Encomenda</p>
                  <p className="mt-1 text-xs text-[#7A3E48]">Tamanhos, sabores e preços combinados direto no WhatsApp.</p>
                </div>
              </ScrollReveal>
            </div>

            <div className="mt-5">
              <a
                href="/sobre"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('/sobre');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#BE123C] hover:text-[#4C0519] hover:underline"
              >
                <span>Conhecer mais sobre a {BRAND_NAME}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
