import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { buildWhatsAppLink } from '../config.ts';
import { trackConversionEvent } from '../seo/analytics.ts';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50">
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionEvent('whatsapp_click', 'floating_whatsapp')}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#E11D48] text-white shadow-xl shadow-rose-950/25 transition-transform duration-200 md:hover:scale-110 hover:bg-[#BE123C] active:scale-95 md:animate-soft-pulse focus:outline-hidden"
        aria-label="Falar pelo WhatsApp da Caseiritos da Lia"
      >
        <WhatsAppIcon className="h-7 w-7 fill-current transition-transform duration-300 md:group-hover:rotate-6" />

        {/* Ponto indicador discreto */}
        <span className="absolute top-1 right-1 flex h-3.5 w-3.5">
          <span className="hidden md:inline-flex absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"></span>
        </span>
      </a>
    </div>
  );
};
