'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  once?: boolean;
}

/**
 * Hook for scroll-triggered animations
 */
export function useScrollAnimation(
  animation: (ctx: gsap.Context) => void,
  options: ScrollAnimationOptions = {}
) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !elementRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      animation(ctx);
    }, elementRef.current);

    return () => {
      ctx.revert();
    };
  }, [animation, options]);

  return elementRef;
}
