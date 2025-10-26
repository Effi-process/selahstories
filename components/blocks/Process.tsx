'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Erstgespräch',
    description:
      'Wir beginnen mit einem Gespräch über deine Vision, deine Ziele und deine Stil-Vorlieben. So verstehe ich genau, was du dir wünschst.',
    icon: (
      <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Planung & Vorbereitung',
    description:
      'Gemeinsam planen wir die Details: Location, Styling, Moodboards und Zeitplan. Ich gebe dir Tipps zur Garderobe und bereite alles für ein reibungsloses Shooting vor.',
    icon: (
      <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Das Shooting',
    description:
      'Am Shooting-Tag schaffe ich eine entspannte, natürliche Atmosphäre, in der du ganz du selbst sein kannst. Wir halten authentische Momente mit viel Liebe zum Detail fest.',
    icon: (
      <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Bearbeitung & Lieferung',
    description:
      'Ich bearbeite jedes Bild sorgfältig bis zur Perfektion und bewahre dabei eine natürliche, zeitlose Ästhetik. Deine finale Galerie erhältst du innerhalb von 2-3 Wochen.',
    icon: (
      <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Animate timeline line
      gsap.fromTo(
        lineRef.current,
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );

      // Animate steps
      stepsRef.current.forEach((step, index) => {
        gsap.from(step, {
          x: index % 2 === 0 ? -60 : 60,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="section-spacing">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm text-text-body mb-4 tracking-wide uppercase font-medium">
            So läuft's ab
          </p>
          <h2 className="text-text-heading mb-6">Der Ablauf</h2>
          <p className="text-lg text-text-body leading-relaxed">
            Ein reibungsloses, angenehmes Erlebnis vom ersten Kontakt bis zur finalen Lieferung.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Center Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <line
                ref={lineRef}
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                className="text-border"
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => {
                  stepsRef.current[index] = el;
                }}
                className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'lg:grid-flow-dense'
                }`}
              >
                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:col-start-2 lg:pl-12'
                  }`}
                >
                  <div className="inline-block mb-4">
                    <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-text-heading">
                      {step.icon}
                    </div>
                  </div>

                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-4xl font-heading text-accent font-light">
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-heading text-text-heading">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-text-body leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Center Dot - Desktop */}
                <div className="hidden lg:block absolute left-1/2 top-8 -translate-x-1/2">
                  <div className="w-4 h-4 rounded-full bg-accent border-4 border-background" />
                </div>

                {/* Spacer for grid */}
                <div className={`hidden lg:block ${index % 2 === 0 ? '' : 'lg:col-start-1'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contact" className="btn btn-primary">
            Projekt starten
          </a>
        </div>
      </div>
    </section>
  );
}
