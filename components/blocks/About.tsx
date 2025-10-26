'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Parallax on image
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Content fade in
      gsap.from(contentRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-spacing bg-background-light">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative overflow-hidden rounded-hair order-2 lg:order-1">
            <div
              ref={imageRef}
              className="w-full bg-accent-subtle"
              style={{ aspectRatio: '3/4' }}
            >
              {/* Placeholder - replace with actual portrait */}
              <div className="w-full h-full flex items-center justify-center text-text-body">
                <span className="text-sm opacity-50">Portrait</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="order-1 lg:order-2">
            <p className="text-sm text-text-body mb-4 tracking-wide uppercase font-medium">
              Über mich
            </p>

            <h2 className="text-text-heading mb-6">
              Bilder erschaffen, die
              <br />
              <em className="font-light italic text-accent">berühren & inspirieren</em>
            </h2>

            <div className="space-y-6 text-text-body leading-relaxed">
              <p>
                Hi, ich bin die kreative Kraft hinter Selah Stories. Fotografie ist
                für mich mehr als nur Bilder zu machen – es geht darum, authentische
                Momente festzuhalten, echte Geschichten zu erzählen und visuelle
                Erzählungen zu schaffen, die tief berühren.
              </p>

              <p>
                Mit jahrelanger Erfahrung in Branding-Fotografie und kreativer
                Portraitfotografie hatte ich das Privileg, mit Unternehmern, Paaren
                und Kreativen zu arbeiten, die Authentizität und Kunstfertigkeit in
                ihrem visuellen Storytelling schätzen.
              </p>

              <p>
                Mein Ansatz ist einfach: Ich glaube daran, eine angenehme, natürliche
                Umgebung zu schaffen, in der du ganz du selbst sein kannst. Jede Session
                wird individuell auf deine einzigartige Persönlichkeit, deinen Stil und
                deine Vision zugeschnitten.
              </p>

              <blockquote className="border-l-2 border-accent pl-6 my-8 italic text-lg text-text-heading">
                "Fotografie ist die Kunst der eingefrorenen Zeit... die Fähigkeit,
                Emotionen und Gefühle in einem Bild festzuhalten."
              </blockquote>

              <p>
                Ob du deine Marke aufbaust, die Liebe feierst oder kreative Konzepte
                erkundest – ich bin hier, um deine Vision mit Sorgfalt, Kreativität
                und Hingabe zum Leben zu erwecken.
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="btn btn-primary">
                Zusammenarbeiten
              </a>
              <a href="#work" className="btn">
                Arbeiten ansehen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
