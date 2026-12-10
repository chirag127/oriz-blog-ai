import { buildSitemap } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { getActiveCategories, getActiveSubcategories, getAllPosts } from '@/lib/source';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, subcategories] = await Promise.all([
    getAllPosts(),
    getActiveCategories(),
    getActiveSubcategories(),
  ]);
  const newest =
    posts
      .map((p) => p.updated)
      .sort()
      .at(-1) ?? '2026-01-01';
  return buildSitemap(
    [
      { path: '', lastModified: newest, priority: 1 },
      { path: 'glossary/', priority: 0.4 },
      ...categories.map((c) => ({ path: `${c.slug}/`, lastModified: newest, priority: 0.7 })),
      ...subcategories.map((s) => ({ path: `${s.category}/${s.subcategory}/`, priority: 0.5 })),
      ...posts.map((p) => ({
        path: `${p.slug}/`,
        lastModified: p.updated,
        priority: p.type === 'pillar' ? 0.9 : 0.8,
      })),
    ],
    { baseUrl: SITE_URL },
  );
}
