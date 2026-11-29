import React, { useState } from 'react';
import { LOGO_IMAGE_ASSET } from '../config.ts';

interface LogoProps {
  className?: string;
  size?: number;
  showTextBeside?: boolean;
}

const SIZE_CLASS_MAP: Record<number, string> = {
  40: 'h-10 w-10',
  46: 'h-11 w-11 sm:h-12 sm:w-12',
  52: 'h-[52px] w-[52px]',
  56: 'h-14 w-14',
  92: 'h-22 w-22 sm:h-24 sm:w-24',
  100: 'h-24 w-24 sm:h-28 sm:w-28',
};

/**
 * Logomarca oficial da Caseiritos da Lia
 * Renderiza exatamente a imagem oficial enviada pela marca.
 */
export const CaseritosLogo: React.FC<LogoProps> = ({
  className = '',
  size = 56,
  showTextBeside = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const sizeClasses = SIZE_CLASS_MAP[size] ?? 'h-14 w-14';
  const containerLayout = showTextBeside
    ? 'inline-flex items-center gap-3'
    : 'flex items-center justify-center';

  return (
    <div className={`${containerLayout} ${className}`}>
      {!imgError ? (
        <img
          src={LOGO_IMAGE_ASSET.src}
          srcSet={LOGO_IMAGE_ASSET.srcSet}
          sizes={`${size}px`}
          alt={LOGO_IMAGE_ASSET.alt}
          width={size}
          height={size}
          decoding="async"
          onError={() => setImgError(true)}
          className={`${sizeClasses} block aspect-square shrink-0 rounded-full object-cover object-center bg-white transition-transform duration-300 md:hover:rotate-3 md:hover:scale-105`}
        />
      ) : (
        <div
          className={`${sizeClasses} aspect-square shrink-0 rounded-full bg-[#E11D48] text-white flex items-center justify-center font-display font-bold text-lg`}
          aria-label="Caseiritos da Lia"
        >
          CL
        </div>
      )}

      {showTextBeside && (
        <div className="flex flex-col leading-tight">
          <span className="font-display text-xl font-bold tracking-tight text-[#4C0519] md:text-2xl">
            Caseiritos
          </span>
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#BE123C] uppercase">
            da Lia
          </span>
        </div>
      )}
    </div>
  );
};
