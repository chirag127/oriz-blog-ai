'use client';

import { type ComponentType, useEffect, useRef, useState } from 'react';

export interface ChartDatum {
  readonly label: string;
  readonly value: number;
}

export interface ChartProps {
  readonly type?: 'bar';
  readonly title: string;
  readonly unit?: string;
  readonly data: readonly ChartDatum[];
}

const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

/**
 * Bar chart for posts. The static HTML holds CSS bars and a data table, so the chart reads without JavaScript.
 * Recharts loads with a dynamic import only when the chart scrolls near the viewport.
 */
export function Chart({ type = 'bar', title, unit, data }: ChartProps) {
  const ref = useRef<HTMLElement>(null);
  const [Impl, setImpl] = useState<ComponentType<ChartProps> | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import('./ChartImpl')
          .then((mod) => {
            if (!cancelled) setImpl(() => mod.default);
          })
          .catch(() => {
            // Keep the CSS bars if the chart library fails to load.
          });
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <figure ref={ref} className="not-prose my-6 rounded-lg border bg-card p-4 text-card-foreground">
      <figcaption className="mb-3 text-sm font-semibold">
        {title}
        {unit ? <span className="font-normal text-muted-foreground"> ({unit})</span> : null}
      </figcaption>
      {Impl ? (
        <Impl type={type} title={title} unit={unit} data={data} />
      ) : (
        <ul className="flex flex-col gap-2" aria-hidden="true">
          {data.map((d) => (
            <li key={d.label} className="grid grid-cols-[minmax(0,10rem)_1fr] items-center gap-2 text-sm">
              <span className="truncate text-muted-foreground">{d.label}</span>
              <span className="flex items-center gap-2">
                <span className="h-4 rounded-sm bg-primary" style={{ width: `${(d.value / max) * 85}%` }} />
                <span className="tabular-nums">{numberFormat.format(d.value)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Show data table
        </summary>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="py-1 pr-4 font-medium">Item</th>
              <th className="py-1 font-medium">{unit ?? 'Value'}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-b last:border-0">
                <td className="py-1 pr-4">{d.label}</td>
                <td className="py-1 tabular-nums">{numberFormat.format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
