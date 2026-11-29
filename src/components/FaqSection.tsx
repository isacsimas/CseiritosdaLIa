import React, { useState } from 'react';
import {
  BRAND_NAME,
  FAQ_ITEMS,
  LAST_UPDATED_DISPLAY,
} from '../config.ts';
import { ScrollReveal } from './ScrollReveal.tsx';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="perguntas-frequentes"
      className="mobile-defer-section relative scroll-mt-16 bg-[#FFF5F6] py-10 sm:py-16 border-t border-[#F7D6DC]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <ScrollReveal variant="fade-up" duration={600} delay={0}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#BE123C] uppercase">
              <HelpCircle className="h-3.5 w-3.5 text-[#E11D48]" />
              Dúvidas Comuns
            </span>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" duration={700} delay={80}>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#4C0519] sm:text-4xl">
              Perguntas frequentes sobre a {BRAND_NAME}
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" duration={700} delay={160}>
            <p className="mt-2.5 text-base sm:text-lg text-[#5F3039]">
              Respostas diretas sobre como encomendar, consultar o catálogo no WhatsApp, escolher tamanhos e acompanhar os sabores artesanais.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <ScrollReveal key={item.question} variant="fade-up" duration={650} delay={0}>
                <div className="overflow-hidden rounded-2xl border border-[#F3CBD2] bg-white shadow-xs transition-colors hover:border-[#E11D48]/40">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base sm:text-lg font-bold text-[#4C0519] transition-colors hover:text-[#BE123C] focus:outline-hidden"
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
                    className={isOpen ? 'block px-5 pb-5 pt-0.5' : 'hidden'}
                  >
                    <p className="text-sm sm:text-base leading-relaxed text-[#5F3039]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#7A3E48]">
          Informações atualizadas em {LAST_UPDATED_DISPLAY}.
        </p>
      </div>
    </section>
  );
};
