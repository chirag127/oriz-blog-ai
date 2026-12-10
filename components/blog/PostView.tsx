import { AdSlot } from '@chirag127/ads';
import {
  articleJsonLd,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  JsonLd,
  type JsonLdObject,
} from '@chirag127/seo';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import { CalendarDays, Clock, ShieldAlert } from 'lucide-react';
import { getMDXComponents } from '@/components/mdx';
import { PageBreadcrumbs } from '@/components/shell/PageBreadcrumbs';
import { formatDisplayDate } from '@/lib/blog';
import { ANALYTICS_IDS, toAbsoluteUrl } from '@/lib/site';
import { getCategoryLabel, getRelatedForPost, getSubcategoryLabel, type LoadedPost } from '@/lib/source';
import { PostCard } from './PostCard';

interface PostViewProps {
  readonly post: LoadedPost;
}

function sourceLabel(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.length > 40 ? `${parsed.pathname.slice(0, 40)}...` : parsed.pathname;
    return `${parsed.hostname.replace(/^www\./, '')}${path === '/' ? '' : path}`;
  } catch {
    return url;
  }
}

export async function PostView({ post }: PostViewProps) {
  const related = await getRelatedForPost(post, 4);
  const components = getMDXComponents();
  const Body = post.body;
  const categoryLabel = getCategoryLabel(post.category);
  const subcategoryLabel = getSubcategoryLabel(post.category, post.subcategory);
  const url = toAbsoluteUrl(`/${post.slug}/`);
  const crumbs = [
    { title: 'Blog', href: 'https://oriz.in/blog/' },
    { title: 'AI', href: '/' },
    { title: categoryLabel, href: `/${post.category}/` },
    { title: post.title },
  ];

  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      authorUrl: 'https://oriz.in/about/',
      publisherName: 'Oriz',
    }),
    breadcrumbListJsonLd([
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: 'AI', url: toAbsoluteUrl('/') },
      { name: categoryLabel, url: toAbsoluteUrl(`/${post.category}/`) },
      { name: post.title, url },
    ]),
  ];
  if (post.faqs.length > 0) jsonLd.push(faqPageJsonLd(post.faqs));

  const tocItems = post.toc.filter((item) => item.depth <= 3);
  const showAd = !post.sensitive && Boolean(ANALYTICS_IDS.adsenseSlotArticle);

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 xl:grid-cols-[minmax(0,1fr)_15rem]">
      <JsonLd data={jsonLd} />
      <article className="flex min-w-0 flex-col gap-6" data-pagefind-body>
        <PageBreadcrumbs items={crumbs} />
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground" data-pagefind-ignore>
            {categoryLabel} / {subcategoryLabel}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
          <p className="text-lg text-muted-foreground">{post.description}</p>
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground"
            data-pagefind-ignore
          >
            <span>By {post.author}</span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-4" aria-hidden="true" />
              Updated <time dateTime={post.updated}>{formatDisplayDate(post.updated)}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" aria-hidden="true" />
              {post.readingMinutes} min read
            </span>
            <span>
              Last checked <time dateTime={post.lastChecked}>{formatDisplayDate(post.lastChecked)}</time>
            </span>
          </div>
        </header>

        {post.ymyl ? (
          <p className="flex gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm">
            <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              This guide covers money or legal rules. It is general information, not financial, tax or legal
              advice. Facts were last checked on {formatDisplayDate(post.lastChecked)}; confirm on the
              official source before you act.
            </span>
          </p>
        ) : null}

        <aside aria-label="TL;DR" className="rounded-lg border bg-muted/50 p-4">
          <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted-foreground">TL;DR</p>
          <p className="leading-relaxed">{post.tldr}</p>
        </aside>

        {tocItems.length > 0 ? (
          <div data-pagefind-ignore>
            <InlineTOC items={tocItems}>On this page</InlineTOC>
          </div>
        ) : null}

        <div className="prose max-w-none dark:prose-invert">
          <Body components={components} />
        </div>

        {post.sources.length > 0 ? (
          <section aria-labelledby="sources-heading" className="flex flex-col gap-2" data-pagefind-ignore>
            <h2 id="sources-heading" className="text-xl font-semibold">
              Sources
            </h2>
            <ol className="list-decimal space-y-1 pl-6 text-sm">
              {post.sources.map((source) => (
                <li key={source}>
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words underline underline-offset-4"
                  >
                    {sourceLabel(source)}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {showAd ? <AdSlot slot={ANALYTICS_IDS.adsenseSlotArticle} /> : null}

        {related.length > 0 ? (
          <section aria-labelledby="related-heading" className="flex flex-col gap-3" data-pagefind-ignore>
            <h2 id="related-heading" className="text-xl font-semibold">
              Related guides
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        ) : null}
      </article>

      {tocItems.length > 0 ? (
        <aside className="hidden xl:block" aria-label="On this page" data-pagefind-ignore>
          <nav className="flex flex-col gap-2 text-sm">
            <p className="font-semibold">On this page</p>
            <ul className="flex flex-col gap-1.5 border-l pl-3">
              {tocItems.map((item) => (
                <li key={item.url} className={item.depth >= 3 ? 'pl-3' : undefined}>
                  <a
                    href={item.url}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      ) : null}
    </div>
  );
}
