import { AI_GLOSSARY } from './glossary';

interface MdastNode {
  type: string;
  value?: string;
  children?: MdastNode[];
  name?: string;
  attributes?: Array<{ type: string; name: string; value: string }>;
}

interface TermPattern {
  readonly id: string;
  readonly phrase: string;
}

const SKIP_PARENTS = new Set([
  'heading',
  'link',
  'linkReference',
  'code',
  'inlineCode',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
  'html',
  'blockquote',
  'tableCell',
]);

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PATTERNS: readonly TermPattern[] = AI_GLOSSARY.flatMap((entry) =>
  [entry.term, ...(entry.aliases ?? [])].map((phrase) => ({ id: entry.id, phrase })),
).sort((a, b) => b.phrase.length - a.phrase.length);

const PHRASE_TO_ID = new Map<string, string>(PATTERNS.map((p) => [p.phrase.toLowerCase(), p.id]));

const COMBINED_REGEX = new RegExp(`\\b(${PATTERNS.map((p) => escapeRegex(p.phrase)).join('|')})\\b`, 'gi');

function isUppercaseAcronym(phrase: string): boolean {
  return phrase.length <= 5 && phrase === phrase.toUpperCase() && /[A-Z]/.test(phrase);
}

const ACRONYM_IDS = new Set(
  PATTERNS.filter((p) => isUppercaseAcronym(p.phrase)).map((p) => `${p.id}:${p.phrase.toLowerCase()}`),
);

function createGlossaryNode(id: string, matchedText: string): MdastNode {
  return {
    type: 'mdxJsxTextElement',
    name: 'GlossaryTerm',
    attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
    children: [{ type: 'text', value: matchedText }],
  };
}

function transformTextNode(value: string, seenIds: Set<string>): MdastNode[] | null {
  COMBINED_REGEX.lastIndex = 0;
  const result: MdastNode[] = [];
  let cursor = 0;
  let changed = false;

  for (const match of value.matchAll(COMBINED_REGEX)) {
    const matched = match[0];
    const index = match.index;
    if (index === undefined) continue;
    const lower = matched.toLowerCase();
    const id = PHRASE_TO_ID.get(lower);
    if (!id || seenIds.has(id)) continue;

    // Require acronyms like RAG, MCP, BYOK, WCAG, OIDAR, C2PA to match uppercase so ordinary words are not caught.
    if (ACRONYM_IDS.has(`${id}:${lower}`) && matched !== matched.toUpperCase()) {
      continue;
    }

    if (index > cursor) {
      result.push({ type: 'text', value: value.slice(cursor, index) });
    }
    result.push(createGlossaryNode(id, matched));
    seenIds.add(id);
    cursor = index + matched.length;
    changed = true;
  }

  if (!changed) return null;
  if (cursor < value.length) {
    result.push({ type: 'text', value: value.slice(cursor) });
  }
  return result;
}

function walk(node: MdastNode, seenIds: Set<string>, insideParagraph: boolean): void {
  if (SKIP_PARENTS.has(node.type) || !node.children) return;
  const inPara = insideParagraph || node.type === 'paragraph';

  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];
    if (!child) continue;
    if (inPara && child.type === 'text' && typeof child.value === 'string') {
      const replacement = transformTextNode(child.value, seenIds);
      if (replacement) {
        node.children.splice(i, 1, ...replacement);
        i += replacement.length - 1;
      }
    } else {
      walk(child, seenIds, inPara);
    }
  }
}

/**
 * Remark plugin: wraps the first prose occurrence of each glossary term in `<GlossaryTerm id="...">`.
 * Runs at build time so zero runtime scanning or AI calls are needed.
 */
export function remarkGlossary() {
  return (tree: MdastNode) => {
    const seenIds = new Set<string>();
    walk(tree, seenIds, false);
  };
}
