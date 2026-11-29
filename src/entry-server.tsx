import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { ALL_INDEXABLE_ROUTES, getRouteMeta } from './seo/metadata.ts';
import { buildSchemaGraph } from './seo/schema.ts';
import {
  ABOUT_FAQ_ITEMS,
  BRAND_CANONICAL_DEFINITION,
  BRAND_FOUNDER,
  BRAND_NAME,
  CONTACT_FAQ_ITEMS,
  FAQ_ITEMS,
  INDEXNOW_KEY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LAST_UPDATED_DISPLAY,
  LAST_UPDATED_ISO,
  PRODUCTS,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from './config.ts';

export {
  ABOUT_FAQ_ITEMS,
  ALL_INDEXABLE_ROUTES,
  BRAND_CANONICAL_DEFINITION,
  BRAND_FOUNDER,
  BRAND_NAME,
  CONTACT_FAQ_ITEMS,
  FAQ_ITEMS,
  INDEXNOW_KEY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LAST_UPDATED_DISPLAY,
  LAST_UPDATED_ISO,
  PRODUCTS,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
};

export function render(url: string, originOverride?: string) {
  const html = renderToString(<App initialPath={url} />);
  const meta = getRouteMeta(url, originOverride);
  const schemaJson = JSON.stringify(buildSchemaGraph(url, originOverride)).replace(
    /</g,
    '\\u003c'
  );

  return {
    html,
    meta,
    schemaJson,
  };
}
