import { buildMetadata } from '@chirag127/seo';
import Link from 'next/link';
import { PageBreadcrumbs } from '@/components/shell/PageBreadcrumbs';
import { AI_GLOSSARY } from '@/lib/glossary';
import { site } from '@/lib/site';

export const metadata = buildMetadata({
  site,
  page: {
    title: 'AI glossary',
    description:
      'Plain-English definitions of RAG, MCP, tokens, quantization, embeddings and other AI terms.',
    path: 'glossary/',
  },
});

export default function GlossaryPage() {
  const entries = [...AI_GLOSSARY].sort((a, b) =>
    a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }),
  );
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6" data-pagefind-body>
      <PageBreadcrumbs
        items={[
          { title: 'Blog', href: 'https://oriz.in/blog/' },
          { title: 'AI', href: '/' },
          { title: 'Glossary' },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight">AI glossary</h1>
      <p className="text-lg text-muted-foreground">
        Short definitions of the terms used across these guides. In a post, the first use of each term opens
        the same definition in a popover.
      </p>
      <dl className="flex flex-col gap-4">
        {entries.map((entry) => (
          <div key={entry.id} id={entry.id} className="scroll-mt-4 rounded-lg border bg-card p-4">
            <dt className="text-lg font-semibold">
              {entry.term}
              {entry.aliases?.length ? (
                <span className="text-sm font-normal text-muted-foreground">
                  {' '}
                  ({entry.aliases.join(', ')})
                </span>
              ) : null}
            </dt>
            <dd className="mt-1">{entry.short}</dd>
            <dd className="mt-1 text-sm text-muted-foreground">{entry.detail}</dd>
            {entry.learnMoreSlug ? (
              <dd className="mt-2 text-sm">
                <Link href={`/${entry.learnMoreSlug}/`} className="font-medium underline underline-offset-4">
                  Read the guide
                </Link>
              </dd>
            ) : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
