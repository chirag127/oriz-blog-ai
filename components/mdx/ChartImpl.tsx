'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ChartProps } from './Chart';

const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

/** Recharts horizontal bar chart, loaded lazily by `Chart`. Colors come from the theme tokens. */
export default function ChartImpl({ data, unit }: ChartProps) {
  const rows = data.map((d) => ({ label: d.label, value: d.value }));
  const height = Math.max(160, rows.length * 40 + 40);
  return (
    <div style={{ height }} role="img" aria-label="Bar chart; the data table below lists the same values.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }}>
          <CartesianGrid horizontal={false} stroke="var(--border)" />
          <XAxis
            type="number"
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            tickFormatter={(v: number) => numberFormat.format(v)}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={140}
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
          />
          <Tooltip
            cursor={{ fill: 'var(--accent)' }}
            contentStyle={{
              background: 'var(--popover)',
              color: 'var(--popover-foreground)',
              border: '1px solid var(--border)',
              borderRadius: 8,
            }}
            formatter={(v) => [`${numberFormat.format(Number(v))}${unit ? ` ${unit}` : ''}`, '']}
          />
          <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
