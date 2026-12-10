import type { HTMLAttributes, ReactNode } from 'react';

type HeadingProps = HTMLAttributes<HTMLHeadingElement>;

/**
 * Plain headings with a self-link. They replace the Fumadocs heading, whose copy button adds
 * "Copy Anchor Link" text to search excerpts, and they need no client JavaScript.
 */
function inner(id: string | undefined, children: ReactNode) {
  return id ? (
    <a href={`#${id}`} className="text-inherit no-underline hover:underline">
      {children}
    </a>
  ) : (
    children
  );
}

function cls(className?: string): string {
  return `scroll-mt-4 ${className ?? ''}`.trim();
}

export function H2({ id, children, className, ...rest }: HeadingProps) {
  return (
    <h2 id={id} className={cls(className)} {...rest}>
      {inner(id, children)}
    </h2>
  );
}

export function H3({ id, children, className, ...rest }: HeadingProps) {
  return (
    <h3 id={id} className={cls(className)} {...rest}>
      {inner(id, children)}
    </h3>
  );
}

export function H4({ id, children, className, ...rest }: HeadingProps) {
  return (
    <h4 id={id} className={cls(className)} {...rest}>
      {inner(id, children)}
    </h4>
  );
}
