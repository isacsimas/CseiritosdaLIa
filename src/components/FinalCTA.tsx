import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { ScrollReveal } from './ScrollReveal.tsx';
import { buildWhatsAppLink } from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';

export const FinalCTA: React.FC = () => {
  return (
    <section className="mobile-defer-section relative overflow-hidden bg-gradient-to-r from-[#9F1239] via-[#BE123C] to-[#E11D48] py-12 sm:py-16 text-white">
      {/* Detalhes de textura e brilho sutis */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        
        <ScrollReveal variant="fade-up" duration={700} delay={0}>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-balance">
            Seu próximo sabor favorito pode estar aqui.
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" duration={700} delay={120}>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-xl text-rose-100/95 leading-relaxed text-balance">
            Tamanhos, sabores e preços são todos conversados pelo WhatsApp. Fale com a gente e confira também nosso catálogo completo!
          </p>
        </ScrollReveal>

        <ScrollReveal variant="scale" duration={700} delay={240}>
          <div className="mt-6 sm:mt-8 flex justify-center">
            <a
              href={buildWhatsAppLink("Oii! Gostaria de falar com a Caseiritos da Lia!\n\nVi os produtos no site e gostaria de conferir o catálogo do WhatsApp e saber mais informações sobre preços e tamanhos disponíveis.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('whatsapp_click', 'final_cta')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-[#9F1239] shadow-2xl transition-all duration-200 hover:bg-rose-50 hover:shadow-black/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-98"
            >
              <WhatsAppIcon className="h-5 w-5 fill-[#E11D48]" />
              <span>Falar pelo WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
