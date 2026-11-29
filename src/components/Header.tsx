import React, { useState } from 'react';
import { CaseritosLogo } from './CaseritosLogo.tsx';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { buildWhatsAppLink, getSafeExternalUrl, INSTAGRAM_URL } from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';
import { Menu, X, Instagram } from 'lucide-react';

interface HeaderProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath = '/', onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '/' },
    { label: 'Produtos', href: '/#produtos' },
    { label: 'Sobre', href: '/sobre' },
    { label: 'Encomendas', href: '/#encomendas' },
    { label: 'Contato', href: '/contato' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
      return;
    }

    if (href.startsWith('/#') && currentPath === '/') {
      e.preventDefault();
      const targetId = href.slice(2);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F7D6DC] bg-[#FFFBF7]/95 backdrop-blur-md transition-all duration-200 shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:py-3 sm:px-6 lg:px-8">
        {/* Zona 1: Marca com Logo oficial Caseiritos da Lia */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="group flex items-center gap-3 focus:outline-hidden"
          aria-label="Caseiritos da Lia - Ir para o início"
        >
          <CaseritosLogo size={46} showTextBeside={true} />
        </a>

        {/* Zona 2: Links de navegação desktop */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[15px] font-medium text-[#4C0519]/80 transition-colors duration-150 hover:text-[#BE123C] hover:underline underline-offset-8"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Botão de ação WhatsApp + Instagram + Menu mobile */}
        <div className="flex items-center gap-2.5">
          <a
            href={getSafeExternalUrl(INSTAGRAM_URL, 'https://www.instagram.com/')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('instagram_click', 'header_icon')}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5CCD4] bg-white text-[#BE123C] hover:bg-rose-50 hover:border-[#BE123C] hover:text-[#9F1239] transition-all"
            aria-label="Instagram @caseiritosdaeliana"
            title="Siga @caseiritosdaeliana no Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('whatsapp_click', 'header_cta')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-900/10 transition-all duration-200 hover:bg-[#BE123C] hover:shadow-lg hover:shadow-rose-900/20 active:scale-95 whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 fill-current" />
            <span>Falar pelo WhatsApp</span>
          </a>

          {/* Botão Menu Hambúrguer (Mobile) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5CCD4] bg-white text-[#4C0519] transition-colors hover:bg-rose-50 lg:hidden focus:outline-hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile desdobrável */}
      {mobileMenuOpen && (
        <div className="border-b border-[#F5CCD4] bg-[#FFFBF7] px-4 pt-3 pb-6 shadow-xl lg:hidden animate-in fade-in slide-in-from-top-3 duration-200">
          <nav className="flex flex-col space-y-2" aria-label="Navegação mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#4C0519] hover:bg-rose-50 hover:text-[#BE123C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 space-y-2.5">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackConversionEvent('whatsapp_click', 'mobile_menu_cta');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D48] py-3 text-center text-sm font-semibold text-white shadow-md shadow-rose-900/15 hover:bg-[#BE123C] active:scale-98 transition-all"
              >
                <WhatsAppIcon className="h-5 w-5 fill-current" />
                <span>Falar pelo WhatsApp</span>
              </a>

              <a
                href={getSafeExternalUrl(INSTAGRAM_URL, 'https://www.instagram.com/')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackConversionEvent('instagram_click', 'mobile_menu');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white py-2.5 text-center text-sm font-semibold text-[#881337] shadow-xs hover:bg-rose-50 transition-all"
              >
                <Instagram className="h-4 w-4 text-[#BE123C]" />
                <span>Instagram @caseiritosdaeliana</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
