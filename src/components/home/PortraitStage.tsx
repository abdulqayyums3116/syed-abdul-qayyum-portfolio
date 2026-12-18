'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Bot, Code2, Users } from 'lucide-react';
import { site } from '@/content/site';
import portrait from '../../../public/images/portrait.webp';

const orbitLogos = [
  { src: '/logos/react.webp', name: 'React' },
  { src: '/logos/n8n-mark.webp', name: 'n8n' },
  { src: '/logos/nextjs.webp', name: 'Next.js' },
  { src: '/logos/python-mark.webp', name: 'Python' },
  { src: '/logos/make-mark.webp', name: 'Make.com' },
  { src: '/logos/figma.webp', name: 'Figma' },
  { src: '/logos/typescript.webp', name: 'TypeScript' },
];

/**
 * The hero's signature moment: Abdul's cut-out portrait standing in a rotating gradient ring,
 * tech badges orbiting behind him, glass cards floating in front. Tilts slightly with the pointer.
 */
export function PortraitStage({ projectCount }: { projectCount: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const nearX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const nearY = useTransform(sy, [-0.5, 0.5], [-14, 14]);

  return (
    <div
      className="relative mx-auto w-full max-w-[min(88vw,540px)] [perspective:1200px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative aspect-square [container-type:inline-size] [transform-style:preserve-3d]">
        {/* Soft colour glow behind everything */}
        <div aria-hidden className="absolute inset-[4%] rounded-full bg-[conic-gradient(from_90deg,#2f5bff,#a855f7,#06b6d4,#2f5bff)] opacity-40 blur-3xl animate-spin-slow" />

        {/* Dashed outer orbit line */}
        <div aria-hidden className="absolute inset-[1%] rounded-full border-2 border-dashed border-cobalt/20 animate-spin-rev" />

        {/* Orbiting tech badges (behind the portrait) */}
        <div aria-hidden className="orbit" style={{ '--dur': '46s' } as React.CSSProperties}>
          {orbitLogos.map((logo, i) => (
            <div
              key={logo.name}
              className="orbit-item"
              style={{ '--a': `${(360 / orbitLogos.length) * i}deg`, '--r': '46cqw' } as React.CSSProperties}
            >
              <div className="-ml-[5.5cqw] -mt-[5.5cqw] grid h-[11cqw] w-[11cqw] place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt="" className="h-[60%] w-[60%] object-contain" loading="lazy" />
              </div>
            </div>
          ))}
        </div>

        {/* Gradient ring + disc */}
        <div aria-hidden className="absolute inset-[9%] rounded-full bg-[conic-gradient(from_0deg,#2f5bff,#a855f7,#06b6d4,#10b981,#2f5bff)] p-[0.9cqw] animate-spin-slow">
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#eef2ff_45%,#e4dcff_100%)]" />
        </div>

        {/* Portrait: head rises above the ring, shoulders stay inside it */}
        <div
          className="portrait-mask absolute inset-0"
          style={{ transform: 'translateZ(40px)' }}
        >
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            sizes="(min-width: 1024px) 430px, 72vw"
            className="absolute bottom-[9%] left-1/2 h-auto w-[72%] -translate-x-1/2"
          />
        </div>

        {/* Floating glass cards in front */}
        <motion.div style={{ x: nearX, y: nearY, translateZ: 90 }} className="pointer-events-none absolute inset-0">
          <div className="glass animate-float absolute left-0 top-[16%] sm:left-[-4%] flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-lift sm:px-4 sm:py-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-signal text-white sm:h-9 sm:w-9">
              <Bot className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="flex items-center gap-1.5 text-[0.7rem] font-medium text-signal sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-ring" />
                Running
              </span>
              <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">n8n + Make.com</span>
            </span>
          </div>

          <div className="glass animate-float absolute right-0 top-[44%] sm:right-[-3%] flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-lift [animation-delay:-2s] sm:px-4 sm:py-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-white sm:h-9 sm:w-9">
              <Code2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-bold text-ink sm:text-lg">{projectCount}</span>
              <span className="block text-[0.7rem] text-slate sm:text-xs">projects shipped</span>
            </span>
          </div>

          <div className="glass animate-float absolute bottom-[3%] left-[4%] flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-lift [animation-delay:-4s] sm:px-4 sm:py-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-sun text-white sm:h-9 sm:w-9">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">Team lead</span>
              <span className="block text-[0.7rem] text-slate sm:text-xs">{site.company}</span>
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
