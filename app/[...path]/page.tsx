import { buildMetadata } from '@chirag127/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { PostView } from '@/components/blog/PostView';
import { paginateItems } from '@/lib/blog';
import { buildStaticPaths, type HubRoute, listingHref, parseHubPath } from '@/lib/routes';
import { PAGE_SIZE, site } from '@/lib/site';
import {
  getActiveCategories,
  getActiveSubcategories,
  getAllPosts,
  getAllSlugs,
  getCategoryLabel,
  getLoadedPost,
  getPostsByCategory,
  getPostsBySubcategory,
  getSubcategoryLabel,
} from '@/lib/source';
import { getCategory, getSubcategory } from '@/lib/taxonomy';

interface RouteProps {
  readonly params: Promise<{ path: string[] }>;
}

export const dynamicParams = false;

async function resolveRoute(path: readonly string[]): Promise<HubRoute | null> {
  const [categories, subcategories] = await Promise.all([getActiveCategories(), getActiveSubcategories()]);
  return parseHubPath(path, {
    slugs: new Set(getAllSlugs()),
    categories: new Set(categories.map((c) => c.slug)),
    subcategories: new Set(subcategories.map((s) => `${s.category}/${s.subcategory}`)),
  });
}

export async function generateStaticParams(): Promise<{ path: string[] }[]> {
  const [posts, categories, subcategories] = await Promise.all([
    getAllPosts(),
    getActiveCategories(),
    getActiveSubcategories(),
  ]);
  return buildStaticPaths({
    slugs: getAllSlugs(),
    categories,
    subcategories,
    totalPosts: posts.length,
    pageSize: PAGE_SIZE,
  }).map((path) => ({ path }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { path } = await params;
  const route = await resolveRoute(path);
  if (!route) return {};
  const pagePath = `${path.join('/')}/`;
  if (route.kind === 'post') {
    const post = (await getAllPosts()).find((p) => p.slug === route.slug);
    if (!post) return {};
    return buildMetadata({
      site,
      page: {
        title: post.title,
        description: post.description,
        path: pagePath,
        type: 'article',
        publishedTime: post.published,
        modifiedTime: post.updated,
        authors: [post.author],
        keywords: [...post.tags],
      },
    });
  }
  const suffix = route.page > 1 ? ` (page ${route.page})` : '';
  if (route.kind === 'category') {
    const cat = getCategory(route.category);
    return buildMetadata({
      site,
      page: {
        title: `${getCategoryLabel(route.category)}${suffix}`,
        description: cat?.description ?? site.description ?? '',
        path: pagePath,
      },
    });
  }
  if (route.kind === 'subcategory') {
    const sub = getSubcategory(route.category, route.subcategory);
    return buildMetadata({
      site,
      page: {
        title: `${getSubcategoryLabel(route.category, route.subcategory)}${suffix}`,
        description: sub?.description ?? getCategory(route.category)?.description ?? '',
        path: pagePath,
      },
    });
  }
  return buildMetadata({
    site,
    page: { title: `All AI guides${suffix}`, description: site.description ?? '', path: pagePath },
  });
}

export default async function HubPage({ params }: RouteProps) {
  const { path } = await params;
  const route = await resolveRoute(path);
  if (!route) notFound();

  if (route.kind === 'post') {
    const post = await getLoadedPost(route.slug);
    if (!post) notFound();
    return <PostView post={post} />;
  }

  if (route.kind === 'all') {
    const posts = [...(await getAllPosts())].sort(
      (a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title),
    );
    const slice = paginateItems(posts, route.page, PAGE_SIZE);
    return (
      <ListingView
        title="All AI guides"
        description={site.description ?? ''}
        crumbs={[
          { title: 'Blog', href: 'https://oriz.in/blog/' },
          { title: 'AI', href: '/' },
          { title: 'All guides' },
        ]}
        base="/"
        page={slice.page}
        totalPages={slice.totalPages}
        totalItems={slice.totalItems}
        posts={slice.items}
      />
    );
  }

  const subcategories = (await getActiveSubcategories()).filter((s) => s.category === route.category);
  const chips = subcategories.map((s) => ({
    title: getSubcategoryLabel(s.category, s.subcategory),
    href: `/${s.category}/${s.subcategory}/`,
    count: s.count,
    active: route.kind === 'subcategory' && route.subcategory === s.subcategory,
  }));
  const categoryLabel = getCategoryLabel(route.category);

  if (route.kind === 'category') {
    const posts = await getPostsByCategory(route.category);
    const slice = paginateItems(posts, route.page, PAGE_SIZE);
    return (
      <ListingView
        title={categoryLabel}
        description={getCategory(route.category)?.description ?? ''}
        crumbs={[
          { title: 'Blog', href: 'https://oriz.in/blog/' },
          { title: 'AI', href: '/' },
          { title: categoryLabel },
        ]}
        base={listingHref(`/${route.category}/`, 1)}
        page={slice.page}
        totalPages={slice.totalPages}
        totalItems={slice.totalItems}
        posts={slice.items}
        chips={chips}
        showCategory={false}
      />
    );
  }

  const posts = await getPostsBySubcategory(route.category, route.subcategory);
  const slice = paginateItems(posts, route.page, PAGE_SIZE);
  const subLabel = getSubcategoryLabel(route.category, route.subcategory);
  return (
    <ListingView
      title={subLabel}
      description={getSubcategory(route.category, route.subcategory)?.description ?? ''}
      crumbs={[
        { title: 'Blog', href: 'https://oriz.in/blog/' },
        { title: 'AI', href: '/' },
        { title: categoryLabel, href: `/${route.category}/` },
        { title: subLabel },
      ]}
      base={`/${route.category}/${route.subcategory}/`}
      page={slice.page}
      totalPages={slice.totalPages}
      totalItems={slice.totalItems}
      posts={slice.items}
      chips={chips}
      showCategory={false}
    />
  );
}
