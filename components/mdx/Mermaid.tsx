'use client';

import { useEffect, useId, useRef, useState } from 'react';

interface MermaidProps {
  readonly chart: string;
}

function isDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

/**
 * Mermaid diagram from a fenced `mermaid` block. The static HTML shows the diagram source; mermaid.js loads
 * with a dynamic import only when the diagram nears the viewport, and re-renders when the theme changes.
 */
export function Mermaid({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setVisible(true);
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setDark(isDark());
    const observer = new MutationObserver(() => setDark(isDark()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: dark ? 'dark' : 'default',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        });
        const result = await mermaid.render(`${id}-${dark ? 'd' : 'l'}`, chart);
        if (!cancelled) setSvg(result.svg);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [visible, dark, chart, id]);

  return (
    <div ref={ref} className="not-prose my-6 overflow-x-auto rounded-lg border bg-card p-4">
      {svg && !failed ? (
        <div
          className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid output rendered with securityLevel strict
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <pre className="text-xs whitespace-pre-wrap text-muted-foreground">
          <code>{chart}</code>
        </pre>
      )}
    </div>
  );
}
