import type { Crumb } from '@chirag127/layout';
import Link from 'next/link';
import { PageBreadcrumbs } from '@/components/shell/PageBreadcrumbs';
import type { PostSummary } from '@/lib/blog';
import { listingHref } from '@/lib/routes';
import { Pagination } from './Pagination';
import { PostGrid } from './PostCard';

interface ChipLink {
  readonly title: string;
  readonly href: string;
  readonly count: number;
  readonly active?: boolean;
}

interface ListingViewProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly base: string;
  readonly page: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly posts: readonly PostSummary[];
  readonly chips?: readonly ChipLink[];
  readonly showCategory?: boolean;
}

export function ListingView({
  title,
  description,
  crumbs,
  base,
  page,
  totalPages,
  totalItems,
  posts,
  chips = [],
  showCategory,
}: ListingViewProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <PageBreadcrumbs items={crumbs} />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
          {page > 1 ? <span className="text-muted-foreground"> (page {page})</span> : null}
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">{description}</p>
        <p className="text-sm text-muted-foreground">
          {totalItems} {totalItems === 1 ? 'guide' : 'guides'}
        </p>
      </header>
      {chips.length > 0 ? (
        <nav aria-label="Subcategories" className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.href}
              href={listingHref(chip.href, 1)}
              aria-current={chip.active ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent ${
                chip.active ? 'bg-accent font-medium' : 'text-muted-foreground'
              }`}
            >
              {chip.title} <span className="tabular-nums">({chip.count})</span>
            </Link>
          ))}
        </nav>
      ) : null}
      <PostGrid posts={posts} showCategory={showCategory} />
      <Pagination base={base} page={page} totalPages={totalPages} />
    </div>
  );
}
