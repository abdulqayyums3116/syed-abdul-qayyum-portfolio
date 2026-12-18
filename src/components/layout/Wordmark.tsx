import Link from 'next/link';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

/** Name mark used in the header and footer. */
export function Wordmark({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name}, home`}>
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-display text-[0.8rem] font-bold tracking-tight text-white shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105"
      >
        AQ
      </span>
      <span className={cn('font-display text-[1.02rem] font-bold tracking-tight', light ? 'text-white' : 'text-ink')}>
        {site.shortName}
      </span>
    </Link>
  );
}
