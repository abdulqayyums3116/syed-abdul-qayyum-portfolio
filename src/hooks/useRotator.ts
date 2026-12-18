'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Steps through `count` items, moving on every `ms` milliseconds.
 *
 * A JS timer drives it (not a CSS animationend), so it keeps going when the visitor has reduced motion on or
 * the pointer rests on it. It only waits while the block is off screen or the browser tab is hidden, and picks
 * up where it left off. Choosing an item starts a fresh interval.
 *
 * Put `ref` on the root and spread `paused` as `data-paused` so the CSS progress bar stops with the timer.
 */
export function useRotator<T extends HTMLElement>(count: number, ms = 6000) {
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const [paused, setPaused] = useState(true);
  const ref = useRef<T>(null);
  const left = useRef(ms);

  const select = useCallback((i: number) => {
    setActive(i);
    setRound((r) => r + 1);
  }, []);

  // Watch whether the block is on screen and the tab is visible.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    const update = () => setPaused(!inView || document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.2 });
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // A new item gets the full interval.
  useEffect(() => {
    left.current = ms;
  }, [active, round, ms]);

  useEffect(() => {
    if (paused || count < 2) return;
    const started = Date.now();
    const id = window.setTimeout(() => {
      setActive((a) => (a + 1) % count);
      setRound((r) => r + 1);
    }, left.current);
    return () => {
      window.clearTimeout(id);
      left.current = Math.max(0, left.current - (Date.now() - started));
    };
  }, [paused, active, round, count]);

  return { ref, active, round, select, paused };
}
