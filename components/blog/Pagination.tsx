import Link from 'next/link';
import { listingHref } from '@/lib/routes';

interface PaginationProps {
  readonly base: string;
  readonly page: number;
  readonly totalPages: number;
}

const LINK =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm transition-colors hover:bg-accent';

export function Pagination({ base, page, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-2" data-pagefind-ignore>
      {page > 1 ? (
        <Link href={listingHref(base, page - 1)} className={LINK} rel="prev">
          Previous
        </Link>
      ) : null}
      {pages.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${LINK} bg-primary text-primary-foreground`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={listingHref(base, n)} className={LINK}>
            {n}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={listingHref(base, page + 1)} className={LINK} rel="next">
          Next
        </Link>
      ) : null}
    </nav>
  );
}
