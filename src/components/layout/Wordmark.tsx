import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import avatar from '../../../public/images/avatar.webp';

/** Name mark used in the header and footer: Abdul's photo in a gradient ring, then his name. */
export function Wordmark({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name}, home`}>
      <span aria-hidden className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand p-[2px] shadow-glow transition-transform duration-500 group-hover:scale-105">
        <Image src={avatar} alt="" width={36} height={36} className="h-full w-full rounded-full bg-white object-cover" />
      </span>
      <span className={cn('whitespace-nowrap font-display text-[0.98rem] font-bold tracking-tight sm:text-[1.02rem]', light ? 'text-white' : 'text-ink')}>
        {site.name}
      </span>
    </Link>
  );
}
