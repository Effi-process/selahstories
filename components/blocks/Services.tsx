'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Branding Fotografie',
    description:
      'Hebe deine Marke mit authentischen, hochwertigen Bildern hervor, die deine Essenz einfangen. Perfekt für Unternehmer, Kreative und Unternehmen, die einen bleibenden Eindruck hinterlassen wollen.',
    features: ['Personal Branding Sessions', 'Business Portraits', 'Lifestyle Content', 'Editorial Aufnahmen'],
    price: 'ab 450€',
    featured: true,
  },
  {
    title: 'Paar Shootings',
    description:
      'Feiere deine Liebesgeschichte mit intimen, natürlichen Portraits, die eure einzigartige Verbindung widerspiegeln. Von Verlobungen bis Jubiläen.',
    features: ['Verlobungs-Shootings', 'Jahrestags-Sessions', 'Intime Portraits', 'Outdoor & Studio Optionen'],
    price: 'ab 280€',
    featured: false,
  },
  {
    title: 'Kreativ & Thematisch',
    description:
      'Erwecke deine kreative Vision zum Leben mit gestylten, thematischen Fotografie-Sessions. Perfekt für künstlerische Projekte, persönlichen Ausdruck oder einzigartige Konzepte.',
    features: ['Konzeptionelle Shootings', 'Fashion Portraits', 'Saisonale Themen', 'Custom Projekte'],
    price: 'ab 320€',
    featured: false,
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Stagger animation for cards
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 30%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-spacing bg-white"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm text-text-body mb-4 tracking-wide uppercase font-medium">
            Was ich anbiete
          </p>
          <h2 className="text-text-heading mb-6">Leistungen & Pakete</h2>
          <p className="text-lg text-text-body leading-relaxed">
            Jede Session ist auf deine Bedürfnisse zugeschnitten und garantiert authentische Ergebnisse,
            die deine Persönlichkeit und Vision widerspiegeln.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className={`card group ${
                service.featured
                  ? 'md:col-span-2 lg:col-span-1 lg:row-span-1 border-2 border-accent'
                  : ''
              }`}
            >
              {service.featured && (
                <div className="inline-block px-3 py-1 bg-accent text-text-heading text-xs font-semibold uppercase tracking-wide rounded mb-4">
                  Empfohlen
                </div>
              )}

              <h3 className="text-2xl md:text-3xl font-heading text-text-heading mb-4">
                {service.title}
              </h3>

              <p className="text-text-body mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text-body"
                  >
                    <svg
                      className="w-5 h-5 text-accent flex-shrink-0 mt-0.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 border-t border-border">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-text-body mb-1">Preis ab</p>
                    <p className="text-2xl font-semibold text-text-heading">
                      {service.price}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="btn btn-primary"
                  >
                    Anfragen
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-text-body">
            Suchst du etwas Individuelles?{' '}
            <a
              href="#contact"
              className="text-text-heading underline underline-offset-4 hover:text-accent transition-colors duration-300"
            >
              Lass uns über dein Projekt sprechen
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
