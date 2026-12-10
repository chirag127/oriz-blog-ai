import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { resolveHubHref } from '@/lib/blog';
import { getKnownSlugSet } from '@/lib/source';
import { Callout } from './Callout';
import { Chart } from './Chart';
import { GlossaryTerm } from './GlossaryTerm';
import { H2, H3, H4 } from './Heading';
import { Mermaid } from './Mermaid';
import { ToolLink } from './ToolLink';

const KNOWN_SLUGS = getKnownSlugSet();

/** Post links: in-hub links go through next/link (adds the base path); other hubs and sites stay absolute. */
function HubLink({ href = '', children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const resolved = resolveHubHref(href, KNOWN_SLUGS);
  if (resolved.internal && !resolved.href.startsWith('#')) {
    return (
      <Link href={resolved.href} {...rest}>
        {children}
      </Link>
    );
  }
  if (
    !resolved.internal &&
    /^https?:\/\//.test(resolved.href) &&
    !resolved.href.startsWith('https://oriz.in/')
  ) {
    return (
      <a href={resolved.href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={resolved.href} {...rest}>
      {children}
    </a>
  );
}

/** MDX components for posts: Fumadocs defaults plus the hub components the content uses. */
export function getMDXComponents(): MDXComponents {
  return {
    ...defaultMdxComponents,
    a: HubLink,
    h2: H2,
    h3: H3,
    h4: H4,
    Callout,
    Chart,
    GlossaryTerm,
    Mermaid,
    ToolLink,
  };
}
