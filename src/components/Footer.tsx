import React from 'react';
import { CaseritosLogo } from './CaseritosLogo.tsx';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { ScrollReveal } from './ScrollReveal.tsx';
import {
  BRAND_CANONICAL_DEFINITION,
  BRAND_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LAST_UPDATED_DISPLAY,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
  getSafeExternalUrl,
} from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';
import { Instagram, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer id="contato" className="mobile-defer-section relative overflow-hidden border-t border-[#F7CCD5] bg-[#2A050E] text-[#FFF5F7]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 items-start">
          
          {/* Coluna da Marca */}
          <div className="md:col-span-5">
            <ScrollReveal variant="slide-right" duration={700} delay={0}>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CaseritosLogo size={52} showTextBeside={false} />
                  <div>
                    <span className="font-display text-2xl font-bold tracking-tight text-white block">
                      {BRAND_NAME}
                    </span>
                    <p className="text-xs font-medium text-rose-300">
                      Sabores caseiros feitos sob encomenda.
                    </p>
                  </div>
                </div>
                
                <p className="max-w-md text-sm text-rose-200/80 leading-relaxed pt-2">
                  {BRAND_CANONICAL_DEFINITION}
                </p>
                {/* GEO: inserir cidade/região atendida e endereço/ponto de retirada real (se houver) aqui */}
              </div>
            </ScrollReveal>
          </div>

          {/* Coluna de Navegação Rápida */}
          <div className="md:col-span-4">
            <ScrollReveal variant="fade-up" duration={700} delay={100}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-bold tracking-widest text-rose-300 uppercase">
                    Navegação
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="/" onClick={(e) => handleLink(e, '/')} className="text-rose-100/80 hover:text-white transition-colors">
                        Início
                      </a>
                    </li>
                    <li>
                      <a href="/#produtos" onClick={(e) => handleLink(e, '/#produtos')} className="text-rose-100/80 hover:text-white transition-colors">
                        Produtos
                      </a>
                    </li>
                    <li>
                      <a href="/sobre" onClick={(e) => handleLink(e, '/sobre')} className="text-rose-100/80 hover:text-white transition-colors">
                        Sobre
                      </a>
                    </li>
                    <li>
                      <a href="/#encomendas" onClick={(e) => handleLink(e, '/#encomendas')} className="text-rose-100/80 hover:text-white transition-colors">
                        Encomendas
                      </a>
                    </li>
                    <li>
                      <a href="/contato" onClick={(e) => handleLink(e, '/contato')} className="text-rose-100/80 hover:text-white transition-colors">
                        Contato
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold tracking-widest text-rose-300 uppercase">
                    Institucional
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="/#perguntas-frequentes" onClick={(e) => handleLink(e, '/#perguntas-frequentes')} className="text-rose-100/80 hover:text-white transition-colors">
                        Dúvidas Frequentes
                      </a>
                    </li>
                    <li>
                      <a href="/politica-de-privacidade" onClick={(e) => handleLink(e, '/politica-de-privacidade')} className="text-rose-100/80 hover:text-white transition-colors">
                        Privacidade
                      </a>
                    </li>
                    <li>
                      <a href="/termos-de-uso" onClick={(e) => handleLink(e, '/termos-de-uso')} className="text-rose-100/80 hover:text-white transition-colors">
                        Termos de Uso
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Coluna de Redes e Atendimento */}
          <div className="md:col-span-3">
            <ScrollReveal variant="slide-left" duration={700} delay={200}>
              <div className="space-y-4">
                <p className="text-xs font-bold tracking-widest text-rose-300 uppercase">
                  Atendimento Direto
                </p>

                <div className="flex flex-col gap-3">
                  {/* WhatsApp Link */}
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', 'footer_card')}
                    className="group flex items-center gap-3 rounded-xl border border-rose-900/60 bg-rose-950/60 p-3 text-sm text-rose-100 transition-colors hover:border-rose-700 hover:bg-rose-900/50"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E11D48] text-white">
                      <WhatsAppIcon className="h-4 w-4 fill-current" />
                    </div>
                    <div>
                      <span className="block font-semibold text-white">WhatsApp {WHATSAPP_DISPLAY}</span>
                      <span className="text-xs text-rose-300">Atendimento e catálogo</span>
                    </div>
                  </a>

                  {/* Instagram Link */}
                  <a
                    href={getSafeExternalUrl(INSTAGRAM_URL, 'https://www.instagram.com/')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('instagram_click', 'footer_card')}
                    className="group flex items-center gap-3 rounded-xl border border-rose-900/60 bg-rose-950/60 p-3 text-sm text-rose-100 transition-colors hover:border-rose-700 hover:bg-rose-900/50"
                    aria-label={`Seguir no Instagram ${INSTAGRAM_HANDLE}`}
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block font-semibold text-white">Instagram</span>
                      <span className="text-xs text-rose-300">{INSTAGRAM_HANDLE}</span>
                    </div>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* Linha de Rodapé Final e Copyright */}
        <ScrollReveal variant="fade-in" duration={700} delay={240}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between border-t border-rose-900/60 pt-6 text-xs text-rose-300/70 gap-4">
            <p>© {BRAND_NAME}. Atualizado em {LAST_UPDATED_DISPLAY}.</p>
            
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-rose-200 hover:text-white transition-colors"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
