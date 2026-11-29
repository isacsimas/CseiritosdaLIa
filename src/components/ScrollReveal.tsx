import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'fade-up'
  | 'fade-in'
  | 'slide-left'
  | 'slide-right'
  | 'scale';

export type RevealDuration = 500 | 600 | 650 | 700 | 750 | 800 | 850 | 900;
export type RevealDelay = 0 | 80 | 100 | 120 | 160 | 200 | 240 | 300 | 320;

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  duration?: RevealDuration;
  delay?: RevealDelay;
  className?: string;
}

const VARIANT_CLASSES: Record<RevealVariant, string> = {
  'fade-up': 'reveal-fade-up',
  'fade-in': 'reveal-fade-in',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
  scale: 'reveal-scale',
};

const DURATION_CLASSES: Record<RevealDuration, string> = {
  500: 'duration-[500ms]',
  600: 'duration-[600ms]',
  650: 'duration-[650ms]',
  700: 'duration-[700ms]',
  750: 'duration-[750ms]',
  800: 'duration-[800ms]',
  850: 'duration-[850ms]',
  900: 'duration-[900ms]',
};

const DELAY_CLASSES: Record<RevealDelay, string> = {
  0: 'delay-0',
  80: 'delay-[80ms]',
  100: 'delay-[100ms]',
  120: 'delay-[120ms]',
  160: 'delay-[160ms]',
  200: 'delay-[200ms]',
  240: 'delay-[240ms]',
  300: 'delay-[300ms]',
  320: 'delay-[320ms]',
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'fade-up',
  duration = 700,
  delay = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (!('IntersectionObserver' in window)) return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return false;
  });

  useEffect(() => {
    if (isVisible) return;

    const el = ref.current;
    if (!el || typeof window === 'undefined') {
      setIsVisible(true);
      return;
    }

    let rafId1 = 0;
    let rafId2 = 0;
    let observer: IntersectionObserver | null = null;
    let active = true;

    const revealNow = () => {
      if (!active) return;
      active = false;
      setIsVisible(true);
      observer?.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };

    const revealWithPaint = () => {
      rafId1 = window.requestAnimationFrame(() => {
        rafId2 = window.requestAnimationFrame(() => {
          revealNow();
        });
      });
    };

    const handleScrollFallback = () => {
      if (!el || !active) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        revealNow();
      }
    };

    try {
      const initialRect = el.getBoundingClientRect();
      if (initialRect.top <= window.innerHeight * 0.96) {
        revealWithPaint();
        return () => {
          active = false;
          window.cancelAnimationFrame(rafId1);
          window.cancelAnimationFrame(rafId2);
        };
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
              revealNow();
              break;
            }
          }
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px -28px 0px',
        }
      );

      observer.observe(el);
      window.addEventListener('scroll', handleScrollFallback, { passive: true });
    } catch {
      revealNow();
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId1);
      window.cancelAnimationFrame(rafId2);
      observer?.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, [isVisible]);

  const variantClass = VARIANT_CLASSES[variant];
  const durationClass = DURATION_CLASSES[duration];
  const delayClass = DELAY_CLASSES[delay];
  const stateClass = isVisible ? 'reveal-visible' : `reveal-hidden ${variantClass}`;

  return (
    <div
      ref={ref}
      className={`reveal-element ${durationClass} ${delayClass} ${stateClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
