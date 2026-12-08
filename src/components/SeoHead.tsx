import React, { useEffect } from 'react';
import { DeliveryCity, Department, Product } from '../types/store';
import { AppPageRoute } from '../utils/routes';
import { buildStructuredDataObject, resolveSeoMetadata } from '../utils/seoMeta';

interface SeoHeadProps {
  route: AppPageRoute;
  activeDepartment: Department | 'all';
  activeProduct: Product | null;
  selectedCity: DeliveryCity;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const GSC_VERIFICATION = (import.meta.env.VITE_GSC_VERIFICATION || '').trim();

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  route,
  activeDepartment,
  activeProduct,
  selectedCity,
}) => {
  useEffect(() => {
    if (GA_MEASUREMENT_ID && /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) {
      const scriptId = 'pak-flowers-ga4';
      if (!document.getElementById(scriptId)) {
        const gaScript = document.createElement('script');
        gaScript.id = scriptId;
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push(args);
        };
        window.gtag('js', new Date());
        window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
      }
    }
    if (GSC_VERIFICATION) {
      upsertMeta('name', 'google-site-verification', GSC_VERIFICATION);
    }
  }, []);

  useEffect(() => {
    const pathname = window.location.pathname;
    const canonicalUrl = `${window.location.origin}${pathname}`;
    const meta = resolveSeoMetadata(pathname, selectedCity, activeDepartment, activeProduct);
    const imageUrl = meta.imagePath.startsWith('http')
      ? meta.imagePath
      : `${window.location.origin}${meta.imagePath}`;

    document.title = meta.title;
    upsertLink('canonical', canonicalUrl);
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', meta.imageAlt);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertMeta('name', 'twitter:image:alt', meta.imageAlt);

    const scriptId = 'pak-flowers-dynamic-ld';
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = scriptId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const structuredData = buildStructuredDataObject(canonicalUrl, imageUrl, meta);
    ldScript.textContent = JSON.stringify(structuredData);

    if (GA_MEASUREMENT_ID && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: meta.title,
        page_location: canonicalUrl,
        page_path: pathname,
      });
    }
  }, [route, activeDepartment, activeProduct, selectedCity]);

  return null;
};
