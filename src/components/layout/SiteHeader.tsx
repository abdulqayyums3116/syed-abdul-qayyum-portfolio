'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { nav, site } from '@/content/site';
import { cn } from '@/lib/cn';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { Wordmark } from './Wordmark';

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80">
      {/* Blur lives on its own layer: backdrop-filter on the header itself would trap the fixed mobile menu inside it. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75" />
      <div className="container flex h-16 items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-[0.95rem] text-slate transition-colors hover:text-ink',
                    isActive(pathname, item.href) && 'bg-mist font-medium text-ink',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('secondary', 'hidden min-h-10 sm:inline-flex')}>
            Resume
            <Download className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-inset ring-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper md:hidden">
          <nav aria-label="Main" className="container py-6">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between py-4 font-display text-2xl font-medium',
                      isActive(pathname, item.href) ? 'text-cobalt' : 'text-ink',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('primary', 'mt-8 w-full')}>
              Download resume
              <Download className="h-4 w-4" aria-hidden />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
