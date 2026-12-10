'use client';

import { type Crumb, SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

interface PageBreadcrumbsProps {
  readonly items: readonly Crumb[];
}

/** Kit breadcrumbs with next/link, so in-hub links get the base path. */
export function PageBreadcrumbs({ items }: PageBreadcrumbsProps) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} />;
}
