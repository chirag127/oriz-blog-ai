import type { SiteConfig } from '@chirag127/seo';

export const BASE_PATH = '/blog/ai';
export const SITE_ORIGIN = 'https://oriz.in';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const PAGE_SIZE = 12;

export const site: SiteConfig = {
  name: 'Oriz AI Blog',
  url: SITE_URL,
  tagline:
    'Practical guides to AI assistants, coding agents, local models, Indian-language AI and automation.',
  description:
    'India-first guides to ChatGPT, Gemini, Claude, Perplexity, coding agents, local LLMs, BHASHINI, Sarvam, AI pricing in rupees and automation workflows.',
  locale: 'en_IN',
  defaultOgImage: `${BASE_PATH}/og-default.svg`,
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export const ANALYTICS_IDS = {
  cloudflareToken: process.env.NEXT_PUBLIC_CLOUDFLARE_BEACON_TOKEN || undefined,
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || undefined,
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || undefined,
  posthogKey: process.env.NEXT_PUBLIC_POSTHOG_KEY || undefined,
  posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST || undefined,
  adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED,
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || undefined,
  adsenseSlotArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || '',
  adsenseSlotListing: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING || '',
} as const;

export function toAbsoluteUrl(appPath: string): string {
  const clean = appPath.startsWith('/') ? appPath : `/${appPath}`;
  if (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`)) {
    return `${SITE_ORIGIN}${clean}`;
  }
  return `${SITE_ORIGIN}${BASE_PATH}${clean}`;
}
