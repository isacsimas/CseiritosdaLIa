declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID =
  (import.meta.env?.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';

const VALID_GA_ID = /^G-[A-Z0-9]{6,20}$/i;

let analyticsInitialized = false;

/**
 * Inicializa o Google Analytics 4 apenas quando VITE_GA_MEASUREMENT_ID estiver configurado.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || analyticsInitialized) return;
  if (!VALID_GA_ID.test(GA_MEASUREMENT_ID)) return;

  analyticsInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

/**
 * Registra cliques nos CTAs principais quando o GA4 estiver ativo.
 */
export function trackConversionEvent(
  eventName: 'whatsapp_click' | 'instagram_click' | 'product_view',
  label: string
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, {
    event_category: 'conversion',
    event_label: label,
  });
}
