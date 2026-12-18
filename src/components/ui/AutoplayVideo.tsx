'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

type Props = {
  src: string;
  poster?: string;
  playbackRate?: number;
  className?: string;
  label?: string;
  /** Show native controls (used on case study pages). */
  controls?: boolean;
};

/**
 * Muted, looping video that only downloads and plays while it is on screen,
 * and pauses again when it scrolls away. Falls back to the poster frame.
 */
export function AutoplayVideo({ src, poster, playbackRate = 1, className, label, controls }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce && !controls) return; // keep the poster frame only

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = video.dataset.src ?? '';
          video.playbackRate = playbackRate;
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [playbackRate, controls]);

  return (
    <video
      ref={ref}
      data-src={src}
      data-rate={playbackRate}
      data-autoplay=""
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      aria-label={label}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
