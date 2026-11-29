import React from 'react';
import { Heart, Sparkles, UtensilsCrossed, MessageCircle } from 'lucide-react';
import { ScrollReveal, RevealDelay } from './ScrollReveal.tsx';

interface HighlightItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const highlights: HighlightItem[] = [
  {
    icon: Heart,
    title: 'Feito com carinho',
    description: 'Produtos preparados com atenção e cuidado.',
  },
  {
    icon: Sparkles,
    title: 'Sabor caseiro',
    description: 'Aquele sabor especial de comida feita em casa.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Produtos artesanais',
    description: 'Salgados e doces preparados para diferentes momentos.',
  },
  {
    icon: MessageCircle,
    title: 'Catálogo e atendimento',
    description: 'Tamanhos, sabores e preços são conversados pelo WhatsApp e estão no catálogo.',
  },
];

const STAGGER_DELAYS: RevealDelay[] = [0, 100, 200, 300];

export const Highlights: React.FC = () => {
  return (
    <section className="relative z-10 mt-2 sm:-mt-5 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <ScrollReveal
              key={idx}
              variant="fade-up"
              duration={650}
              delay={STAGGER_DELAYS[idx] ?? 0}
              className="h-full"
            >
              <div className="group relative h-full rounded-2xl border border-[#F5CCD4] bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/40 hover:shadow-md hover:shadow-rose-900/5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F3] text-[#BE123C] transition-colors duration-300 group-hover:bg-[#E11D48] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#4C0519] group-hover:text-[#BE123C] transition-colors leading-snug">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5F3039]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
