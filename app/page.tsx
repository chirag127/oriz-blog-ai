import { buildMetadata, JsonLd, webSiteJsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { Pagination } from '@/components/blog/Pagination';
import { PostCard, PostGrid } from '@/components/blog/PostCard';
import { PageBreadcrumbs } from '@/components/shell/PageBreadcrumbs';
import { paginateItems } from '@/lib/blog';
import { PAGE_SIZE, SITE_URL, site } from '@/lib/site';
import { getActiveCategories, getAllPosts } from '@/lib/source';
import { getCategory } from '@/lib/taxonomy';

export const metadata = buildMetadata({
  site,
  page: { title: site.name, description: site.description ?? '', path: '' },
});

export default async function HomePage() {
  const posts = await getAllPosts();
  const categories = await getActiveCategories();
  const pillars = posts.filter((p) => p.type === 'pillar');
  const newest = [...posts].sort(
    (a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title),
  );
  const slice = paginateItems(newest, 1, PAGE_SIZE);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <JsonLd data={webSiteJsonLd({ name: site.name, url: SITE_URL, description: site.description })} />
      <div className="flex flex-col gap-4">
        <PageBreadcrumbs items={[{ title: 'Blog', href: 'https://oriz.in/blog/' }, { title: 'AI' }]} />
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">AI tools and automation</h1>
        <p className="max-w-3xl text-lg text-muted-foreground">{site.tagline}</p>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Every guide is written for India first, shows its sources and the date its facts were last checked.
          No company paid for a mention.
        </p>
      </div>

      <section aria-labelledby="categories-heading" className="flex flex-col gap-4">
        <h2 id="categories-heading" className="text-xl font-semibold">
          Categories
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ slug, count }) => {
            const cat = getCategory(slug);
            return (
              <Link
                key={slug}
                href={`/${slug}/`}
                className="flex flex-col gap-1 rounded-lg border bg-card p-4 transition-colors hover:border-foreground/30 hover:bg-accent/40"
              >
                <span className="font-semibold">{cat?.shortName ?? slug}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground">{cat?.description}</span>
                <span className="mt-auto pt-2 text-xs text-muted-foreground">
                  {count} {count === 1 ? 'guide' : 'guides'}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {pillars.length > 0 ? (
        <section aria-labelledby="pillars-heading" className="flex flex-col gap-4">
          <h2 id="pillars-heading" className="text-xl font-semibold">
            Complete guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="latest-heading" className="flex flex-col gap-4">
        <h2 id="latest-heading" className="text-xl font-semibold">
          Latest guides
        </h2>
        <PostGrid posts={slice.items} />
        <Pagination base="/" page={1} totalPages={slice.totalPages} />
      </section>
    </div>
  );
}
