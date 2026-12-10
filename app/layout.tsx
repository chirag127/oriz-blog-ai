import { AdsProvider, adsInitScript } from '@chirag127/ads';
import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { HubShell } from '@/components/shell/HubShell';
import { ANALYTICS_IDS, site } from '@/lib/site';
import { buildHubSidebarNav } from '@/lib/source';
import './globals.css';

export const metadata = buildMetadata({ site });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

const INIT_SCRIPT = `${themeInitScript};${adsInitScript}`;

export default async function RootLayout({ children }: { readonly children: ReactNode }) {
  const nav = await buildHubSidebarNav();
  const year = new Date().getFullYear();
  const posthog =
    ANALYTICS_IDS.posthogKey && ANALYTICS_IDS.posthogHost
      ? { key: ANALYTICS_IDS.posthogKey, host: ANALYTICS_IDS.posthogHost }
      : undefined;
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: small init script prevents theme and ad flash */}
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
        <Analytics
          cloudflareToken={ANALYTICS_IDS.cloudflareToken}
          ga4Id={ANALYTICS_IDS.ga4Id}
          clarityId={ANALYTICS_IDS.clarityId}
          posthog={posthog}
        />
      </head>
      <body className="min-h-svh antialiased">
        <AdsProvider enabled={ANALYTICS_IDS.adsEnabled} client={ANALYTICS_IDS.adsenseClient}>
          <HubShell
            nav={nav}
            footer={{
              brandName: 'Oriz AI Blog',
              tagline:
                'India-first, source-checked guides to AI assistants, coding agents, local models and automation.',
              columns: [
                {
                  title: 'AI hub',
                  items: [
                    { title: 'All guides', href: '/' },
                    { title: 'Glossary', href: '/glossary/' },
                    { title: 'Coding agents', href: '/coding-agents/' },
                    { title: 'Pricing in INR', href: '/pricing/' },
                  ],
                },
                {
                  title: 'Oriz',
                  items: [
                    { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
                    { title: 'Free tools', href: 'https://oriz.in/tools/' },
                    { title: 'Privacy', href: 'https://oriz.in/legal/privacy/' },
                    { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-ai' },
                  ],
                },
              ],
              bottom: `© ${year} Oriz by Chirag Singhal. No affiliate links. Prices and offers change; check the provider before you pay.`,
            }}
          >
            {children}
          </HubShell>
        </AdsProvider>
        <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" />
      </body>
    </html>
  );
}
