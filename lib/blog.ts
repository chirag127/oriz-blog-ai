import type { FaqItem } from '@chirag127/seo';
import { BASE_PATH, SITE_ORIGIN } from './site';

export interface PostSummary {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly hub: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly tldr: string;
  readonly author: string;
  readonly published: string;
  readonly updated: string;
  readonly lastChecked: string;
  readonly ymyl: boolean;
  readonly sensitive: boolean;
  readonly sources: readonly string[];
  readonly readingMinutes: number;
}

export interface PageSlice<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly totalPages: number;
  readonly totalItems: number;
}

export function normalizeDate(input: string | Date): string {
  if (input instanceof Date) {
    return input.toISOString().slice(0, 10);
  }
  const trimmed = String(input).trim();
  const iso = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
  return iso?.[1] ?? trimmed;
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function estimateReadingMinutes(rawMarkdown: string): number {
  const withoutFrontmatter = rawMarkdown.replace(/^---[\s\S]*?---\s*/, '');
  const withoutCode = withoutFrontmatter.replace(/```[\s\S]*?```/g, ' ');
  const words = withoutCode.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function paginateItems<T>(items: readonly T[], page: number, pageSize: number): PageSlice<T> {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const clampedPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (clampedPage - 1) * safeSize;
  return {
    items: items.slice(start, start + safeSize),
    page: clampedPage,
    totalPages,
    totalItems: items.length,
  };
}

/**
 * Deterministic build-time sort: pillars first, then newest updated date, then title.
 */
export function sortPosts<T extends Pick<PostSummary, 'type' | 'updated' | 'published' | 'title'>>(
  posts: readonly T[],
): T[] {
  return [...posts].sort((a, b) => {
    if (a.type !== b.type) return a.type === 'pillar' ? -1 : 1;
    const dateDiff = b.updated.localeCompare(a.updated) || b.published.localeCompare(a.published);
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title);
  });
}

/**
 * Build-time related posts scorer: prioritizes same category, same subcategory, shared tags, and pillar status.
 */
export function findRelatedPosts<T extends PostSummary>(
  current: PostSummary,
  allPosts: readonly T[],
  limit = 4,
): T[] {
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));

  const scored = allPosts
    .filter((candidate) => candidate.slug !== current.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === current.category) score += 5;
      if (candidate.subcategory === current.subcategory) score += 4;
      if (candidate.category === current.category && candidate.type === 'pillar') score += 3;
      for (const tag of candidate.tags) {
        if (currentTags.has(tag.toLowerCase())) score += 2;
      }
      if (candidate.type === 'pillar') score += 1;
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        b.candidate.updated.localeCompare(a.candidate.updated) ||
        a.candidate.title.localeCompare(b.candidate.title)
      );
    });

  return scored.slice(0, limit).map((row) => row.candidate);
}

/**
 * Extracts `### Question` / answer pairs under `## Frequently asked questions` for FAQPage JSON-LD.
 */
export function extractFaqsFromMarkdown(rawMarkdown: string): FaqItem[] {
  const lines = rawMarkdown.replace(/\r\n/g, '\n').split('\n');
  let inFaq = false;
  let currentQuestion: string | null = null;
  let answerLines: string[] = [];
  const items: FaqItem[] = [];

  const flush = () => {
    if (!currentQuestion) return;
    const answer = answerLines
      .join(' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (answer.length > 0) {
      items.push({ question: currentQuestion, answer });
    }
    currentQuestion = null;
    answerLines = [];
  };

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      if (inFaq) {
        flush();
        break;
      }
      if (/^##\s+Frequently asked questions\b/i.test(line)) {
        inFaq = true;
      }
      continue;
    }
    if (!inFaq) continue;

    const qMatch = /^###\s+(.+)$/.exec(line);
    if (qMatch?.[1]) {
      flush();
      currentQuestion = qMatch[1].trim();
      continue;
    }

    if (currentQuestion && line.trim().length > 0) {
      answerLines.push(line.trim());
    }
  }

  flush();
  return items;
}

/**
 * Resolves markdown links inside posts so in-hub links work under basePath `/blog/ai`
 * both on `workers.dev` previews and on `oriz.in/blog/ai/`.
 */
export function resolveHubHref(
  href: string,
  knownSlugs: ReadonlySet<string>,
): { readonly href: string; readonly internal: boolean } {
  if (!href || href.startsWith('#')) {
    return { href: href || '#', internal: true };
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) {
    return { href, internal: false };
  }
  const [rawPath, hashPart] = href.split('#');
  const hash = hashPart ? `#${hashPart}` : '';
  const path = rawPath ?? '';

  // Links already targeting this hub: /blog/ai/prompts/ -> /prompts/ (next/link adds basePath)
  if (path === BASE_PATH || path === `${BASE_PATH}/`) {
    return { href: `/${hash}`, internal: true };
  }
  if (path.startsWith(`${BASE_PATH}/`)) {
    return { href: `${path.slice(BASE_PATH.length)}${hash}`, internal: true };
  }

  // Flat post links /blog/<slug>/ that belong to this hub -> /<slug>/ (next/link adds basePath)
  const flatMatch = /^\/blog\/([a-z0-9-]+)\/?$/.exec(path);
  if (flatMatch?.[1] && knownSlugs.has(flatMatch[1])) {
    return { href: `/${flatMatch[1]}/${hash}`, internal: true };
  }

  // Cross-hub or root oriz.in paths stay absolute on oriz.in so next/link does not double-prefix basePath.
  if (path.startsWith('/')) {
    return { href: `${SITE_ORIGIN}${path}${hash}`, internal: false };
  }

  return { href, internal: true };
}
