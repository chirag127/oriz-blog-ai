import { Callout as FdCallout } from 'fumadocs-ui/components/callout';
import type { ReactNode } from 'react';

type FdType = 'info' | 'warn' | 'error' | 'success' | 'warning' | 'idea';

const TYPE_MAP: Record<string, FdType> = {
  note: 'info',
  info: 'info',
  tip: 'idea',
  idea: 'idea',
  warning: 'warning',
  warn: 'warn',
  error: 'error',
  success: 'success',
};

interface CalloutProps {
  readonly type?: string;
  readonly title?: ReactNode;
  readonly children?: ReactNode;
}

/** Post callout: `note`, `tip` and `warning` map onto the Fumadocs callout styles. */
export function Callout({ type = 'note', title, children }: CalloutProps) {
  return (
    <FdCallout type={TYPE_MAP[type] ?? 'info'} title={title}>
      {children}
    </FdCallout>
  );
}
