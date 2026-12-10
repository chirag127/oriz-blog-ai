import { describe, expect, it } from 'vitest';
import {
  estimateReadingMinutes,
  extractFaqsFromMarkdown,
  findRelatedPosts,
  normalizeDate,
  type PostSummary,
  paginateItems,
  resolveHubHref,
  sortPosts,
} from '@/lib/blog';

function post(overrides: Partial<PostSummary>): PostSummary {
  return {
    slug: 'x',
    title: 'X',
    description: '',
    hub: 'ai',
    category: 'prompts',
    subcategory: 'prompt-basics',
    tags: [],
    type: 'supporting',
    tldr: '',
    author: 'A',
    published: '2026-01-01',
    updated: '2026-01-01',
    lastChecked: '2026-01-01',
    ymyl: false,
    sensitive: false,
    sources: [],
    readingMinutes: 1,
    ...overrides,
  };
}

describe('normalizeDate', () => {
  it('keeps ISO dates and converts Date objects', () => {
    expect(normalizeDate('2026-12-11')).toBe('2026-12-11');
    expect(normalizeDate(new Date('2026-12-11T00:00:00Z'))).toBe('2026-12-11');
    expect(normalizeDate('2026-12-11T10:00:00Z')).toBe('2026-12-11');
  });
});

describe('estimateReadingMinutes', () => {
  it('ignores frontmatter and code blocks', () => {
    const words = Array.from({ length: 440 }, () => 'word').join(' ');
    const code = `\n\`\`\`js\n${Array.from({ length: 1000 }, () => 'x').join(' ')}\n\`\`\`\n`;
    expect(estimateReadingMinutes(`---\ntitle: t\n---\n${words}${code}`)).toBe(2);
  });
});

describe('paginateItems', () => {
  it('slices pages and clamps out-of-range numbers', () => {
    const items = Array.from({ length: 25 }, (_, i) => i);
    expect(paginateItems(items, 1, 12).items).toHaveLength(12);
    expect(paginateItems(items, 3, 12).items).toEqual([24]);
    expect(paginateItems(items, 9, 12).page).toBe(3);
    expect(paginateItems([], 1, 12).totalPages).toBe(1);
  });
});

describe('sortPosts', () => {
  it('puts pillars first, then newest updated', () => {
    const sorted = sortPosts([
      post({ slug: 'old', updated: '2026-01-01' }),
      post({ slug: 'new', updated: '2026-06-01' }),
      post({ slug: 'pillar', type: 'pillar', updated: '2025-01-01' }),
    ]);
    expect(sorted.map((p) => p.slug)).toEqual(['pillar', 'new', 'old']);
  });
});

describe('findRelatedPosts', () => {
  it('excludes the current post and prefers same subcategory and shared tags', () => {
    const current = post({ slug: 'a', tags: ['rag'] });
    const all = [
      current,
      post({ slug: 'same-sub', tags: ['rag'] }),
      post({ slug: 'other-cat', category: 'pricing', subcategory: 'api-and-token-costs' }),
    ];
    const related = findRelatedPosts(current, all, 2);
    expect(related.map((p) => p.slug)).toEqual(['same-sub', 'other-cat']);
  });
});

describe('extractFaqsFromMarkdown', () => {
  it('reads question and answer pairs under the FAQ heading only', () => {
    const md = [
      '## Intro',
      '### Not a FAQ',
      'nope',
      '## Frequently asked questions',
      '### Is it free?',
      'Yes, see [the guide](/blog/x/) and **check** `prices`.',
      '',
      '### Second?',
      'Two lines',
      'joined.',
      '## Related',
      '### Outside',
      'ignored',
    ].join('\n');
    expect(extractFaqsFromMarkdown(md)).toEqual([
      { question: 'Is it free?', answer: 'Yes, see the guide and check prices.' },
      { question: 'Second?', answer: 'Two lines joined.' },
    ]);
  });
});

describe('resolveHubHref', () => {
  const slugs = new Set(['rag-retrieval-augmented-generation-guide']);
  it('maps flat posts of this hub to app paths', () => {
    expect(resolveHubHref('/blog/rag-retrieval-augmented-generation-guide/', slugs)).toEqual({
      href: '/rag-retrieval-augmented-generation-guide/',
      internal: true,
    });
  });
  it('maps hub category links to app paths', () => {
    expect(resolveHubHref('/blog/ai/prompts/', slugs)).toEqual({ href: '/prompts/', internal: true });
    expect(resolveHubHref('/blog/ai/', slugs)).toEqual({ href: '/', internal: true });
  });
  it('sends other-hub slugs and root paths to oriz.in', () => {
    expect(resolveHubHref('/blog/whatsapp-telegram-ai-bots/', slugs)).toEqual({
      href: 'https://oriz.in/blog/whatsapp-telegram-ai-bots/',
      internal: false,
    });
  });
  it('keeps external links and hashes', () => {
    expect(resolveHubHref('https://example.com/', slugs).internal).toBe(false);
    expect(resolveHubHref('#faq', slugs)).toEqual({ href: '#faq', internal: true });
  });
});
