import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Highlights } from './components/Highlights.tsx';
import { ProductsSection } from './components/ProductsSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { OrdersSection } from './components/OrdersSection.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { FinalCTA } from './components/FinalCTA.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ProductDetailPage,
  TermsPage,
} from './components/InternalPages.tsx';
import { getProductBySlug } from './config.ts';
import { initAnalytics, trackConversionEvent } from './seo/analytics.ts';
import { applyDocumentMeta, getRouteMeta, normalizePathname } from './seo/metadata.ts';
import { buildSchemaGraph } from './seo/schema.ts';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(
      initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
    )
  );

  useEffect(() => {
    initAnalytics();

    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const origin = window.location.origin;
    const meta = getRouteMeta(currentPath, origin);
    applyDocumentMeta(meta);

    const schema = buildSchemaGraph(currentPath, origin);
    let jsonLdScript = document.getElementById('seo-jsonld') as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'seo-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(schema);

    if (currentPath.startsWith('/produtos/')) {
      const slug = currentPath.replace('/produtos/', '');
      if (getProductBySlug(slug)) {
        trackConversionEvent('product_view', slug);
      }
    }
  }, [currentPath]);

  const navigate = useCallback(
    (target: string) => {
      if (typeof window === 'undefined') return;

      if (target.startsWith('/#')) {
        const hashId = target.slice(2);
        if (currentPath !== '/') {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
          window.setTimeout(() => {
            document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          window.history.replaceState({}, '', target);
          document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      const nextPath = normalizePathname(target);
      if (nextPath !== currentPath) {
        window.history.pushState({}, '', nextPath);
        setCurrentPath(nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath]
  );

  const renderMainContent = () => {
    if (currentPath === '/') {
      return (
        <>
          <Hero />
          <Highlights />
          <ProductsSection />
          <AboutSection onNavigate={navigate} />
          <OrdersSection />
          <FaqSection />
          <FinalCTA />
        </>
      );
    }

    if (currentPath === '/sobre') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (currentPath === '/contato') {
      return <ContactPage onNavigate={navigate} />;
    }

    if (currentPath === '/politica-de-privacidade') {
      return <PrivacyPolicyPage onNavigate={navigate} />;
    }

    if (currentPath === '/termos-de-uso') {
      return <TermsPage onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/produtos/')) {
      const slug = currentPath.replace('/produtos/', '');
      const product = getProductBySlug(slug);
      if (product) {
        return <ProductDetailPage product={product} onNavigate={navigate} />;
      }
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFBF7] text-[#2D1518] selection:bg-rose-200 selection:text-rose-900 flex flex-col font-sans">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">{renderMainContent()}</main>

      <Footer onNavigate={navigate} />

      <FloatingWhatsApp />
    </div>
  );
}
