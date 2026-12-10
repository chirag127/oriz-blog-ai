import { Wrench } from 'lucide-react';
import { resolveToolLink } from '@/lib/tools';

interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
  readonly label?: string;
}

/** Inline link to a free oriz.in tool, resolved at build time from `lib/tools.ts`. */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  const def = resolveToolLink(app, tool, label);
  return (
    <a
      href={def.href}
      title={def.description}
      className="inline-flex items-baseline gap-1 rounded-sm font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
    >
      <Wrench className="size-3.5 shrink-0 self-center" aria-hidden="true" />
      {def.label}
    </a>
  );
}
