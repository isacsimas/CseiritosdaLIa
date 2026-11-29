import React, { useState } from 'react';
import { ProductItem } from '../config.ts';
import { Utensils } from 'lucide-react';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F3CBD2] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E11D48]/40 hover:shadow-xl hover:shadow-rose-950/8">
      
      {/* Container da Imagem com proporção 4:3 fixa e sem filtros */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-50">
        {!imgError ? (
          <img
            src={product.image}
            srcSet={product.imageSrcSet}
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px"
            width={product.imageWidth}
            height={product.imageHeight}
            alt={product.imageAlt}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-500 will-change-transform group-hover:scale-105`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-50 to-pink-100 p-6 text-center">
            <div>
              <Utensils className="mx-auto h-8 w-8 text-[#BE123C]/50" />
              <p className="mt-2 text-sm font-semibold text-[#881337]">{product.name}</p>
            </div>
          </div>
        )}

        {/* Badge de especialidade */}
        {product.badgeText && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-0.5 text-xs font-semibold text-[#881337] shadow-sm backdrop-blur-xs">
              {product.badgeText}
            </span>
          </div>
        )}
      </div>

      {/* Conteúdo textual do produto */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        
        {/* Categoria */}
        <span className="text-[11px] font-bold tracking-widest text-[#BE123C] uppercase">
          {product.categoryLabel}
        </span>

        {/* Nome do produto */}
        <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#4C0519] transition-colors">
          {product.name}
        </h3>

        {/* Descrição curta */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5F3039]">
          {product.description}
        </p>

      </div>
    </article>
  );
};
