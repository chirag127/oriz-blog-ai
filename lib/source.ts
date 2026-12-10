import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { FaqItem } from '@chirag127/seo';
import { pageSchema } from 'fumadocs-core/source/schema';
import type { TOCItemType } from 'fumadocs-core/toc';
import { defineDocs } from 'fumadocs-mdx/macro';
import type { MDXContent } from 'mdx/types';
import { z } from 'zod';
import {
  estimateReadingMinutes,
  extractFaqsFromMarkdown,
  findRelatedPosts,
  normalizeDate,
  type PostSummary,
  sortPosts,
} from './blog';
import { AI_CATEGORIES, formatSlugLabel, getCategory, getSubcategory } from './taxonomy';

const postSchema = pageSchema.extend({
  title: z.string(),
  description: z.string(),
  slug: z.string(),
  hub: z.string().default('ai'),
  category: z.string(),
  subcategory: z.string(),
  tags: z.array(z.string()).default([]),
  type: z.enum(['pillar', 'supporting']),
  tldr: z.string(),
  author: z.string(),
  published: z.union([z.string(), z.date()]),
  updated: z.union([z.string(), z.date()]),
  lastChecked: z.union([z.string(), z.date()]),
  ymyl: z.boolean().default(false),
  sensitive: z.boolean().default(false),
  sources: z.array(z.string()).default([]),
});

const blogCollection = defineDocs({
  dir: 'content',
  docs: {
    schema: postSchema,
    async: true,
  },
});

type RawDoc = (typeof blogCollection.docs)[number];

export interface LoadedPost extends PostSummary {
  readonly body: MDXContent;
  readonly toc: readonly TOCItemType[];
  readonly faqs: readonly FaqItem[];
  readonly filePath: string;
}

const rawDocs: readonly RawDoc[] = blogCollection.docs;

const summaryCache = new Map<string, PostSummary>();
let allSummariesPromise: Promise<readonly PostSummary[]> | null = null;

async function toSummary(doc: RawDoc): Promise<PostSummary> {
  const cached = summaryCache.get(doc.slug);
  if (cached) return cached;
  const rawText = await doc.getText('raw');
  const summary: PostSummary = {
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    hub: doc.hub,
    category: doc.category,
    subcategory: doc.subcategory,
    tags: doc.tags,
    type: doc.type,
    tldr: doc.tldr,
    author: doc.author,
    published: normalizeDate(doc.published),
    updated: normalizeDate(doc.updated),
    lastChecked: normalizeDate(doc.lastChecked),
    ymyl: doc.ymyl,
    sensitive: doc.sensitive,
    sources: doc.sources,
    readingMinutes: estimateReadingMinutes(rawText),
  };
  summaryCache.set(doc.slug, summary);
  return summary;
}

export function getAllSlugs(): string[] {
  return rawDocs.map((doc) => doc.slug);
}

export function getKnownSlugSet(): ReadonlySet<string> {
  return new Set(getAllSlugs());
}

export async function getAllPosts(): Promise<readonly PostSummary[]> {
  allSummariesPromise ??= Promise.all(rawDocs.map(toSummary)).then((list) => sortPosts(list));
  return allSummariesPromise;
}

export async function getPostsByCategory(categorySlug: string): Promise<readonly PostSummary[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.category === categorySlug);
}

export async function getPostsBySubcategory(
  categorySlug: string,
  subcategorySlug: string,
): Promise<readonly PostSummary[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.category === categorySlug && post.subcategory === subcategorySlug);
}

export async function getLoadedPost(slug: string): Promise<LoadedPost | null> {
  const doc = rawDocs.find((entry) => entry.slug === slug);
  if (!doc) return null;
  const [summary, compiled, rawText] = await Promise.all([toSummary(doc), doc.load(), doc.getText('raw')]);
  return {
    ...summary,
    body: compiled.body,
    toc: compiled.toc,
    faqs: extractFaqsFromMarkdown(rawText),
    filePath: doc.info.path,
  };
}

export async function getRelatedForPost(post: PostSummary, limit = 4): Promise<readonly PostSummary[]> {
  const all = await getAllPosts();
  return findRelatedPosts(post, all, limit);
}

/**
 * Builds the left sidebar navigation tree: every hub category as a collapsible group,
 * with its active subcategories (plus all taxonomy subcategories that have posts) and a category hub link.
 */
export async function buildHubSidebarNav(): Promise<SiteNav> {
  const posts = await getAllPosts();
  const countByCat = new Map<string, number>();
  const countBySub = new Map<string, number>();

  for (const post of posts) {
    countByCat.set(post.category, (countByCat.get(post.category) ?? 0) + 1);
    const key = `${post.category}/${post.subcategory}`;
    countBySub.set(key, (countBySub.get(key) ?? 0) + 1);
  }

  const groups: NavGroup[] = AI_CATEGORIES.filter((category) => (countByCat.get(category.slug) ?? 0) > 0).map(
    (category, index) => {
      // Only subcategories with at least one post get a listing page, so only those are linked.
      const items = category.subcategories
        .filter((sub) => (countBySub.get(`${category.slug}/${sub.slug}`) ?? 0) > 0)
        .map((sub) => ({
          title: sub.name,
          href: `/${category.slug}/${sub.slug}/`,
          badge: countBySub.get(`${category.slug}/${sub.slug}`),
        }));

      // Include any subcategory present in content that is not yet in taxonomy.ts.
      const knownSubs = new Set(category.subcategories.map((s) => s.slug));
      for (const post of posts) {
        if (post.category === category.slug && !knownSubs.has(post.subcategory)) {
          knownSubs.add(post.subcategory);
          items.push({
            title: formatSlugLabel(post.subcategory),
            href: `/${category.slug}/${post.subcategory}/`,
            badge: countBySub.get(`${category.slug}/${post.subcategory}`),
          });
        }
      }

      return {
        title: category.shortName,
        defaultOpen: index === 0,
        hub: {
          title: `All ${category.shortName}`,
          href: `/${category.slug}/`,
          badge: countByCat.get(category.slug) ?? 0,
        },
        items,
      };
    },
  );

  return {
    label: 'AI blog categories',
    items: [
      { title: 'AI Hub Home', href: '/', badge: posts.length },
      { title: 'Glossary', href: '/glossary/' },
    ],
    groups,
    bottomItems: [{ title: 'All Oriz blog hubs', href: 'https://oriz.in/blog/' }],
  };
}

/** Categories that have at least one post, in taxonomy order. */
export async function getActiveCategories(): Promise<readonly { slug: string; count: number }[]> {
  const posts = await getAllPosts();
  return AI_CATEGORIES.map((c) => ({
    slug: c.slug,
    count: posts.filter((p) => p.category === c.slug).length,
  })).filter((c) => c.count > 0);
}

/** Category and subcategory pairs that have at least one post. */
export async function getActiveSubcategories(): Promise<
  readonly { category: string; subcategory: string; count: number }[]
> {
  const posts = await getAllPosts();
  const counts = new Map<string, number>();
  for (const post of posts) {
    const key = `${post.category}/${post.subcategory}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [category = '', subcategory = ''] = key.split('/');
    return { category, subcategory, count };
  });
}

export function getCategoryLabel(slug: string): string {
  return getCategory(slug)?.name ?? formatSlugLabel(slug);
}

export function getSubcategoryLabel(categorySlug: string, subcategorySlug: string): string {
  return getSubcategory(categorySlug, subcategorySlug)?.name ?? formatSlugLabel(subcategorySlug);
}
