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

/** How many previews may play at once. Decoding many videos together is what makes a page stutter. */
const MAX_PLAYING = 3;

/* One shared manager for every preview on the page: it plays only the few videos that are
   mostly on screen and closest to the middle of it, and pauses the rest. */
const visible = new Set<HTMLVideoElement>();
let scheduled = false;

function settle() {
  scheduled = false;
  const mid = window.innerHeight / 2;
  const ranked = [...visible].sort((a, b) => {
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    return Math.abs(ra.top + ra.height / 2 - mid) - Math.abs(rb.top + rb.height / 2 - mid);
  });
  ranked.forEach((video, i) => {
    if (i < MAX_PLAYING) {
      video.playbackRate = Number(video.dataset.rate ?? 1);
      if (video.paused) video.play().catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  });
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(settle);
}

/**
 * Muted, looping preview. It downloads only when it comes near the screen, plays while it is
 * mostly in view, and pauses when it scrolls away. Falls back to the poster frame.
 */
export function AutoplayVideo({ src, poster, playbackRate = 1, className, label, controls }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce && !controls) return; // keep the poster frame only

    // Start downloading a little before the video scrolls into view.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !video.getAttribute('src')) {
          video.src = video.dataset.src ?? '';
          loader.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );

    // Play only while at least half of it is visible.
    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) visible.add(video);
        else {
          visible.delete(video);
          if (!video.paused) video.pause();
        }
        schedule();
      },
      { threshold: [0, 0.5, 1] },
    );

    const onLoaded = () => {
      video.playbackRate = playbackRate;
    };
    video.addEventListener('loadedmetadata', onLoaded);
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
      visible.delete(video);
      video.removeEventListener('loadedmetadata', onLoaded);
    };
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
