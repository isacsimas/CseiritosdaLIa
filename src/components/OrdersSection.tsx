import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { ScrollReveal } from './ScrollReveal.tsx';
import {
  BRAND_NAME,
  READY_MESSAGES,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
} from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';
import { CalendarClock } from 'lucide-react';

export const OrdersSection: React.FC = () => {
  return (
    <section id="encomendas" className="mobile-defer-section relative scroll-mt-16 py-10 sm:py-16 bg-[#FFFBF7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Card Destaque Grande e Chamativo com paleta Rosa + Vermelho Cereja */}
          <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] border-2 border-[#F7CCD5] bg-gradient-to-br from-[#FFF0F3] via-[#FFE8ED] to-[#FFF5F7] p-6 sm:p-10 lg:p-12 shadow-xl shadow-rose-950/5">
            
            {/* Efeitos de luz no fundo (ocultos no mobile para evitar custo de blur na GPU) */}
            <div
              className="pointer-events-none hidden md:block absolute -top-32 -right-32 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none hidden md:block absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-3xl text-center">
              
              <ScrollReveal variant="fade-up" duration={600} delay={80}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold tracking-wider text-[#BE123C] uppercase shadow-xs">
                  <CalendarClock className="h-3.5 w-3.5 text-[#E11D48]" />
                  Canal Principal de Vendas
                </span>
              </ScrollReveal>

              {/* Título em forma de pergunta */}
              <ScrollReveal variant="fade-up" duration={700} delay={160}>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#4C0519] sm:text-4xl lg:text-5xl">
                  Como encomendar na {BRAND_NAME} pelo WhatsApp?
                </h2>
              </ScrollReveal>

              {/* Resposta direta de 40–60 palavras */}
              <ScrollReveal variant="fade-up" duration={700} delay={240}>
                <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-relaxed text-[#5F3039]">
                  Na {BRAND_NAME}, todo pedido é combinado diretamente pelo WhatsApp {WHATSAPP_DISPLAY}, onde ficam o atendimento principal e o catálogo oficial. Por lá explicamos os tamanhos, os sabores disponíveis e os preços de cada produto antes de confirmar a produção sob encomenda.
                </p>
              </ScrollReveal>
              {/* GEO: inserir dado real de antecedência mínima (em horas/dias) e região de entrega/retirada aqui */}

              {/* Três passos semânticos (<ol>) alinhados ao Schema HowTo */}
              <ol className="mt-7 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-3 text-left list-none p-0">
                <li className="h-full">
                  <ScrollReveal variant="fade-up" duration={650} delay={0} className="h-full">
                    <div className="h-full rounded-2xl bg-white/90 p-4 sm:p-5 shadow-xs border border-rose-100">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-[#BE123C] font-bold text-sm">
                        1
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold text-[#4C0519]">
                        Veja o Catálogo
                      </h3>
                      <p className="mt-1 text-xs text-[#7A3E48]">
                        Confira os produtos no site da {BRAND_NAME} e acesse também nosso catálogo completo no WhatsApp.
                      </p>
                    </div>
                  </ScrollReveal>
                </li>

                <li className="h-full">
                  <ScrollReveal variant="fade-up" duration={650} delay={100} className="h-full">
                    <div className="h-full rounded-2xl bg-white/90 p-4 sm:p-5 shadow-xs border border-rose-100">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-[#BE123C] font-bold text-sm">
                        2
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold text-[#4C0519]">
                        Tamanhos e Sabores
                      </h3>
                      <p className="mt-1 text-xs text-[#7A3E48]">
                        Conversamos sobre os tamanhos, sabores disponíveis e valores diretamente pelo WhatsApp.
                      </p>
                    </div>
                  </ScrollReveal>
                </li>

                <li className="h-full">
                  <ScrollReveal variant="fade-up" duration={650} delay={200} className="h-full">
                    <div className="h-full rounded-2xl bg-white/90 p-4 sm:p-5 shadow-xs border border-rose-100">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-[#BE123C] font-bold text-sm">
                        3
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold text-[#4C0519]">
                        Feche seu Pedido
                      </h3>
                      <p className="mt-1 text-xs text-[#7A3E48]">
                        Combinamos quantidade, horário e detalhes de entrega ou retirada para receber tudo fresco.
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              </ol>

              {/* Botão em Vermelho Cereja em Destaque Absoluto */}
              <ScrollReveal variant="fade-up" duration={700} delay={240}>
                <div className="mt-7 sm:mt-8">
                  <a
                    href={buildWhatsAppLink(READY_MESSAGES.encomenda)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', 'orders_cta')}
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#E11D48] px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-rose-950/20 transition-all duration-200 hover:bg-[#BE123C] hover:shadow-2xl hover:shadow-rose-950/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-98"
                  >
                    <WhatsAppIcon className="h-6 w-6 fill-current" />
                    <span>Falar pelo WhatsApp</span>
                  </a>
                </div>
              </ScrollReveal>

            </div>

          </div>

      </div>
    </section>
  );
};
