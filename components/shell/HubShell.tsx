'use client';

import { type SiteFooterProps, type SiteNav, SiteShell } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { withHubBase } from '@/lib/routes';
import { BASE_PATH } from '@/lib/site';

interface HubShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    AI
  </span>
);

function navigate(url: string): void {
  window.location.assign(withHubBase(url, BASE_PATH));
}

/**
 * Client wrapper around the oriz-kit shell: global oriz.in sections and the settings gear in the header, this
 * hub's categories in the left sidebar, Pagefind search (Ctrl+K). Nothing in the shell is sticky.
 */
export function HubShell({ nav, footer, children }: HubShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <SiteShell
      brand={{ name: 'Oriz AI Blog', href: '/', icon: BRAND_ICON }}
      nav={nav}
      currentPath={pathname}
      linkComponent={Link}
      footer={footer}
      contentWidth="full"
      search={{
        bundlePath: `${BASE_PATH}/pagefind/`,
        label: 'Search AI guides...',
        onNavigate: navigate,
      }}
    >
      {children}
    </SiteShell>
  );
}
