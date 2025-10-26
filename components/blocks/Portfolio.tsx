'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Placeholder portfolio items - replace with real images
const portfolioItems = [
  {
    id: 1,
    title: 'Brand Story',
    category: 'Branding',
    image: '/images/portfolio/1.jpg',
    aspectRatio: '3/4',
  },
  {
    id: 2,
    title: 'Love & Connection',
    category: 'Couples',
    image: '/images/portfolio/2.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 3,
    title: 'Creative Vision',
    category: 'Themed',
    image: '/images/portfolio/3.jpg',
    aspectRatio: '3/4',
  },
  {
    id: 4,
    title: 'Authentic Moments',
    category: 'Branding',
    image: '/images/portfolio/4.jpg',
    aspectRatio: '4/5',
  },
  {
    id: 5,
    title: 'Editorial Grace',
    category: 'Themed',
    image: '/images/portfolio/5.jpg',
    aspectRatio: '3/4',
  },
  {
    id: 6,
    title: 'Together',
    category: 'Couples',
    image: '/images/portfolio/6.jpg',
    aspectRatio: '4/3',
  },
];

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Alle');

  const categories = ['Alle', 'Branding', 'Paare', 'Kreativ'];

  const getCategoryFilter = (selected: string) => {
    if (selected === 'Alle') return portfolioItems;
    const categoryMap: { [key: string]: string } = {
      'Branding': 'Branding',
      'Paare': 'Couples',
      'Kreativ': 'Themed'
    };
    return portfolioItems.filter((item) => item.category === categoryMap[selected]);
  };

  const filteredItems = getCategoryFilter(selectedCategory);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !gridRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('.portfolio-item');

      if (items && items.length > 0) {
        gsap.from(items, {
          y: 80,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, gridRef);

    return () => {
      ctx.revert();
    };
  }, [filteredItems]);

  return (
    <section id="work" ref={sectionRef} className="section-spacing">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm text-text-body mb-4 tracking-wide uppercase font-medium">
            Ausgewählte Arbeiten
          </p>
          <h2 className="text-text-heading mb-6">Portfolio</h2>
          <p className="text-lg text-text-body leading-relaxed">
            Eine Sammlung von Momenten, eingefangen mit Intention, Emotion und Kunstfertigkeit.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-accent text-text-heading'
                  : 'bg-background-light text-text-body hover:bg-accent-subtle'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="portfolio-item group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-hair bg-accent-subtle">
                {/* Placeholder - replace with actual images */}
                <div
                  className="w-full bg-accent-subtle transition-transform duration-700 group-hover:scale-105"
                  style={{ aspectRatio: item.aspectRatio }}
                >
                  <div className="w-full h-full flex items-center justify-center text-text-body">
                    <span className="text-sm opacity-50">{item.category}</span>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-text-heading/0 group-hover:bg-text-heading/20 transition-all duration-500" />

                {/* Title Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-background/95 backdrop-blur-sm p-4 rounded-hair">
                    <p className="text-xs text-text-body uppercase tracking-wide mb-1">
                      {item.category}
                    </p>
                    <h3 className="text-xl font-heading text-text-heading">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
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
