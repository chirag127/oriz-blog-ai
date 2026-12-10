// Pure route helpers for the single catch-all route `app/[...path]/page.tsx`.
// Next.js cannot hold `/[post]/` and `/[category]/` side by side, so one route parses every hub path.

export type HubRoute =
  | { readonly kind: 'post'; readonly slug: string }
  | { readonly kind: 'category'; readonly category: string; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: string;
      readonly subcategory: string;
      readonly page: number;
    }
  | { readonly kind: 'all'; readonly page: number };

export interface RouteContext {
  readonly slugs: ReadonlySet<string>;
  readonly categories: ReadonlySet<string>;
  /** Keys in the form `category/subcategory`. */
  readonly subcategories: ReadonlySet<string>;
}

function parsePageNumber(value: string | undefined): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;
  const n = Number(value);
  return n >= 2 ? n : null;
}

/** Parses a path (without the base path) into a hub route, or null when no such page exists. */
export function parseHubPath(path: readonly string[], ctx: RouteContext): HubRoute | null {
  const [a, b, c, d, ...rest] = path;
  if (rest.length > 0 || !a) return null;

  if (a === 'page' && b && !c) {
    const page = parsePageNumber(b);
    return page ? { kind: 'all', page } : null;
  }

  if (!b) {
    if (ctx.slugs.has(a)) return { kind: 'post', slug: a };
    if (ctx.categories.has(a)) return { kind: 'category', category: a, page: 1 };
    return null;
  }

  if (!ctx.categories.has(a)) return null;

  if (b === 'page' && c && !d) {
    const page = parsePageNumber(c);
    return page ? { kind: 'category', category: a, page } : null;
  }

  if (!ctx.subcategories.has(`${a}/${b}`)) return null;
  if (!c) return { kind: 'subcategory', category: a, subcategory: b, page: 1 };
  if (c === 'page' && d) {
    const page = parsePageNumber(d);
    return page ? { kind: 'subcategory', category: a, subcategory: b, page } : null;
  }
  return null;
}

/** Listing URL for a page number. `base` ends with a slash, for example `/prompts/` or `/`. */
export function listingHref(base: string, page: number): string {
  const clean = base.endsWith('/') ? base : `${base}/`;
  return page <= 1 ? clean : `${clean}page/${page}/`;
}

export function totalPages(count: number, pageSize: number): number {
  return Math.max(1, Math.ceil(count / Math.max(1, pageSize)));
}

export interface StaticPathInput {
  readonly slugs: readonly string[];
  readonly categories: readonly { readonly slug: string; readonly count: number }[];
  readonly subcategories: readonly {
    readonly category: string;
    readonly subcategory: string;
    readonly count: number;
  }[];
  readonly totalPosts: number;
  readonly pageSize: number;
}

/** Every path the catch-all route exports. The home page (`/`) is a separate route. */
export function buildStaticPaths(input: StaticPathInput): string[][] {
  const paths: string[][] = input.slugs.map((slug) => [slug]);
  for (let n = 2; n <= totalPages(input.totalPosts, input.pageSize); n += 1) {
    paths.push(['page', String(n)]);
  }
  for (const cat of input.categories) {
    paths.push([cat.slug]);
    for (let n = 2; n <= totalPages(cat.count, input.pageSize); n += 1) {
      paths.push([cat.slug, 'page', String(n)]);
    }
  }
  for (const sub of input.subcategories) {
    paths.push([sub.category, sub.subcategory]);
    for (let n = 2; n <= totalPages(sub.count, input.pageSize); n += 1) {
      paths.push([sub.category, sub.subcategory, 'page', String(n)]);
    }
  }
  return paths;
}

/** Puts the hub base path in front of an app path for full page loads (search results, fallback links). */
export function withHubBase(url: string, basePath: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return url;
  const base = basePath.replace(/\/+$/, '');
  if (url === base || url.startsWith(`${base}/`)) return url;
  return `${base}${url.startsWith('/') ? url : `/${url}`}`;
}
