'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Custom hook for GSAP animations with automatic cleanup
 * Respects prefers-reduced-motion
 */
export function useGSAP<T extends HTMLElement = HTMLDivElement>() {
  const elementRef = useRef<T>(null);
  const ctx = useRef<gsap.Context | null>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !elementRef.current) {
      return;
    }

    // Create GSAP context for cleanup
    ctx.current = gsap.context(() => {}, elementRef.current);

    return () => {
      ctx.current?.revert();
    };
  }, []);

  return { elementRef, ctx: ctx.current };
}
