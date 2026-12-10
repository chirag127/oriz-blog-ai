import Link from 'next/link';
import type { ReactNode } from 'react';
import { getGlossaryEntry } from '@/lib/glossary';

interface GlossaryTermProps {
  readonly id: string;
  readonly children?: ReactNode;
}

/**
 * Glossary popover added by `remarkGlossary` at build time. It uses the native Popover API, so it needs no
 * JavaScript and closes with Escape or a click outside.
 */
export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const entry = getGlossaryEntry(id);
  if (!entry) return <>{children}</>;
  const popoverId = `glossary-${entry.id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help rounded-sm underline decoration-dotted decoration-muted-foreground underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg backdrop:bg-black/30"
      >
        <strong className="block text-base">{entry.term}</strong>
        <span className="mt-1 block">{entry.short}</span>
        <span className="mt-2 block text-muted-foreground">{entry.detail}</span>
        <span className="mt-3 flex flex-wrap gap-3">
          {entry.learnMoreSlug ? (
            <Link href={`/${entry.learnMoreSlug}/`} className="font-medium underline underline-offset-4">
              Read the guide
            </Link>
          ) : null}
          <Link href={`/glossary/#${entry.id}`} className="underline underline-offset-4">
            Glossary
          </Link>
        </span>
      </span>
    </>
  );
}
