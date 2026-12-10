import { describe, expect, it } from 'vitest';
import { AI_GLOSSARY } from '@/lib/glossary';
import { remarkGlossary } from '@/lib/remark-glossary';
import { resolveToolLink } from '@/lib/tools';

interface Node {
  type: string;
  value?: string;
  name?: string;
  children?: Node[];
  attributes?: { type: string; name: string; value: string }[];
}

function paragraph(text: string): Node {
  return { type: 'paragraph', children: [{ type: 'text', value: text }] };
}

function terms(tree: Node): string[] {
  const found: string[] = [];
  const walk = (n: Node) => {
    if (n.name === 'GlossaryTerm') found.push(n.attributes?.[0]?.value ?? '');
    for (const c of n.children ?? []) walk(c);
  };
  walk(tree);
  return found;
}

describe('remarkGlossary', () => {
  it('wraps the first occurrence of each term only', () => {
    const tree: Node = {
      type: 'root',
      children: [paragraph('RAG uses embeddings. RAG again.'), paragraph('More RAG.')],
    };
    remarkGlossary()(tree);
    expect(terms(tree)).toEqual(['rag', 'embeddings']);
  });

  it('skips headings, links and lowercase acronyms', () => {
    const tree: Node = {
      type: 'root',
      children: [
        { type: 'heading', children: [{ type: 'text', value: 'RAG' }] },
        { type: 'paragraph', children: [{ type: 'link', children: [{ type: 'text', value: 'MCP' }] }] },
        paragraph('a rag doll'),
      ],
    };
    remarkGlossary()(tree);
    expect(terms(tree)).toEqual([]);
  });

  it('has unique ids', () => {
    const ids = AI_GLOSSARY.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('resolveToolLink', () => {
  it('resolves known tools and falls back for unknown ones', () => {
    expect(resolveToolLink('text', 'summarize').href).toBe('https://oriz.in/text/summarize/');
    expect(resolveToolLink('foo', 'bar').href).toBe('https://oriz.in/foo/bar/');
    expect(resolveToolLink('text', 'rewrite', 'Rewrite it').label).toBe('Rewrite it');
  });
});
