import type { CSSProperties } from 'react';

/**
 * A figure such as "3 sec" or "Top 5" whose number counts up when its Reveal wrapper scrolls into view.
 * CSS only, so it works in server components: the full value is always in the accessible text, and browsers
 * without @property show the final number straight away.
 */
export function RevealCount({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return <span className={className}>{value}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {m[1]}
        <span className="count-up" style={{ '--n': m[2] } as CSSProperties} />
        {m[3]}
      </span>
    </span>
  );
}
