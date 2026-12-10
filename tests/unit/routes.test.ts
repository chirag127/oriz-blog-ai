import { describe, expect, it } from 'vitest';
import { buildStaticPaths, listingHref, parseHubPath, withHubBase } from '@/lib/routes';

const ctx = {
  slugs: new Set(['claude-code-vs-opencode']),
  categories: new Set(['coding-agents']),
  subcategories: new Set(['coding-agents/cli-agents']),
};

describe('parseHubPath', () => {
  it('parses posts, categories, subcategories and pages', () => {
    expect(parseHubPath(['claude-code-vs-opencode'], ctx)).toEqual({
      kind: 'post',
      slug: 'claude-code-vs-opencode',
    });
    expect(parseHubPath(['coding-agents'], ctx)).toEqual({
      kind: 'category',
      category: 'coding-agents',
      page: 1,
    });
    expect(parseHubPath(['coding-agents', 'page', '2'], ctx)).toEqual({
      kind: 'category',
      category: 'coding-agents',
      page: 2,
    });
    expect(parseHubPath(['coding-agents', 'cli-agents'], ctx)).toEqual({
      kind: 'subcategory',
      category: 'coding-agents',
      subcategory: 'cli-agents',
      page: 1,
    });
    expect(parseHubPath(['page', '3'], ctx)).toEqual({ kind: 'all', page: 3 });
  });

  it('rejects unknown paths and page 1 or 0', () => {
    expect(parseHubPath(['nope'], ctx)).toBeNull();
    expect(parseHubPath(['coding-agents', 'mcp'], ctx)).toBeNull();
    expect(parseHubPath(['coding-agents', 'page', '1'], ctx)).toBeNull();
    expect(parseHubPath(['page', '0'], ctx)).toBeNull();
    expect(parseHubPath(['a', 'b', 'c', 'd', 'e'], ctx)).toBeNull();
  });
});

describe('listingHref', () => {
  it('uses the base for page 1 and /page/n/ after', () => {
    expect(listingHref('/prompts/', 1)).toBe('/prompts/');
    expect(listingHref('/prompts', 2)).toBe('/prompts/page/2/');
    expect(listingHref('/', 3)).toBe('/page/3/');
  });
});

describe('buildStaticPaths', () => {
  it('lists posts, listings and extra pages', () => {
    const paths = buildStaticPaths({
      slugs: ['a', 'b'],
      categories: [{ slug: 'prompts', count: 13 }],
      subcategories: [{ category: 'prompts', subcategory: 'prompt-basics', count: 1 }],
      totalPosts: 25,
      pageSize: 12,
    });
    expect(paths).toEqual([
      ['a'],
      ['b'],
      ['page', '2'],
      ['page', '3'],
      ['prompts'],
      ['prompts', 'page', '2'],
      ['prompts', 'prompt-basics'],
    ]);
  });
});

describe('withHubBase', () => {
  it('adds the base path once', () => {
    expect(withHubBase('/rag/', '/blog/ai')).toBe('/blog/ai/rag/');
    expect(withHubBase('/blog/ai/rag/', '/blog/ai')).toBe('/blog/ai/rag/');
    expect(withHubBase('https://oriz.in/x/', '/blog/ai')).toBe('https://oriz.in/x/');
  });
});
