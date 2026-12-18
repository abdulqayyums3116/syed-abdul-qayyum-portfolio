'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

type Props = {
  as?: 'div' | 'section' | 'li' | 'article' | 'header';
  delay?: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Fades and lifts its children in the first time they scroll into view.
 * Content is only hidden when scripts run (see .js [data-reveal] in globals.css),
 * so it stays readable if JavaScript fails.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      // The huge top margin counts anything already scrolled past as visible, even after a fast jump.
      { rootMargin: '100000px 0px -8% 0px', threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      // @ts-expect-error -- ref type differs per tag; all are HTMLElements.
      ref={ref}
      data-reveal=""
      className={cn(className, shown && 'is-in')}
      style={delay ? ({ '--d': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
