'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Initial fade in animation
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.from(overlayRef.current, {
        opacity: 0.3,
        duration: 1.2,
      })
        .from(
          titleRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 1,
          },
          0.3
        )
        .from(
          subtitleRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          0.5
        )
        .from(
          ctaRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          0.7
        );

      // Parallax effect on scroll
      gsap.to(overlayRef.current, {
        opacity: 0.9,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(sectionRef.current, {
        yPercent: 30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const scrollToWork = () => {
    const workSection = document.querySelector('#work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80 z-10" />
        {/* Placeholder for hero image */}
        <div className="w-full h-full bg-accent-subtle" />
      </div>

      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-white/50 z-10"
      />

      {/* Content */}
      <div className="relative z-20 container-custom text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm md:text-base text-text-body mb-6 tracking-wide uppercase font-medium">
            Fotografie & Visuelle Geschichten
          </p>

          <h1
            ref={titleRef}
            className="text-balance mb-6 text-text-heading"
          >
            Momente einfangen,
            <br />
            <em className="font-light italic text-accent">die zählen</em>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-text-body mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Authentische Branding-Fotografie und kreative Portraits,
            die deine einzigartige Geschichte mit Eleganz und Emotion erzählen.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn btn-primary text-base">
              Projekt starten
            </a>
            <button
              onClick={scrollToWork}
              className="btn text-base"
            >
              Portfolio ansehen
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToWork}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-text-body hover:text-text-heading transition-colors duration-300 group"
        aria-label="Nach unten scrollen"
      >
        <span className="text-xs uppercase tracking-wider font-medium">Scrollen</span>
        <svg
          className="w-6 h-6 animate-bounce"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </button>
    </section>
  );
}
