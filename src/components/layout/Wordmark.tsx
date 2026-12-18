import Link from 'next/link';
import { site } from '@/content/site';

/** Name mark used in the header and footer. */
export function Wordmark() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name}, home`}>
      <span
        aria-hidden
        className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-display text-[0.8rem] font-semibold tracking-tight text-white transition-colors group-hover:bg-cobalt"
      >
        AQ
      </span>
      <span className="font-display text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
    </Link>
  );
}
