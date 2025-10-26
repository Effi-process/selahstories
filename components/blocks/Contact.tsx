'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Zod validation schema
type ContactFormData = {
  name: string;
  email: string;
  service: string;
  message: string;
};

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(formRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call - replace with actual endpoint
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Form data:', data);

      setSubmitStatus('success');
      reset();

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-spacing">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <p className="text-sm text-text-body mb-4 tracking-wide uppercase font-medium">
              Kontakt aufnehmen
            </p>
            <h2 className="text-text-heading mb-6">Lass uns zusammenarbeiten</h2>
            <p className="text-lg text-text-body leading-relaxed">
              Bereit, deine Vision zum Leben zu erwecken? Füll das Formular aus und
              ich melde mich innerhalb von 24 Stunden bei dir.
            </p>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-background-light rounded-hair p-10 md:p-12 space-y-8"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-heading mb-2">
                Vollständiger Name *
              </label>
              <input
                id="name"
                type="text"
                {...register('name')}
                className={`w-full px-4 py-3 bg-background border rounded-hair text-text-heading focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 ${
                  errors.name ? 'border-red-500' : 'border-border'
                }`}
                placeholder="Dein Name"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-heading mb-2">
                E-Mail-Adresse *
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className={`w-full px-4 py-3 bg-background border rounded-hair text-text-heading focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 ${
                  errors.email ? 'border-red-500' : 'border-border'
                }`}
                placeholder="deine@email.de"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-text-heading mb-2">
                Gewünschte Leistung *
              </label>
              <select
                id="service"
                {...register('service')}
                className={`w-full px-4 py-3 bg-background border rounded-hair text-text-heading focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 ${
                  errors.service ? 'border-red-500' : 'border-border'
                }`}
              >
                <option value="">Wähle eine Leistung</option>
                <option value="branding">Branding-Fotografie</option>
                <option value="couples">Paar-Shootings</option>
                <option value="creative">Kreativ & Thematisch</option>
                <option value="other">Sonstiges / Individuell</option>
              </select>
              {errors.service && (
                <p className="mt-2 text-sm text-red-500">{errors.service.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text-heading mb-2">
                Deine Nachricht *
              </label>
              <textarea
                id="message"
                rows={5}
                {...register('message')}
                className={`w-full px-4 py-3 bg-background border rounded-hair text-text-heading focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 resize-none ${
                  errors.message ? 'border-red-500' : 'border-border'
                }`}
                placeholder="Erzähl mir von deiner Vision, Projekt-Details, Wunschterminen, etc."
              />
              {errors.message && (
                <p className="mt-2 text-sm text-red-500">{errors.message.message}</p>
              )}
            </div>

            {/* GDPR Notice */}
            <p className="text-xs text-text-body leading-relaxed">
              Mit dem Absenden dieses Formulars stimmst du der Verarbeitung deiner
              persönlichen Daten gemäß unserer Datenschutzerklärung zu. Deine Daten
              werden ausschließlich zur Beantwortung deiner Anfrage verwendet.
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Wird gesendet...' : 'Nachricht senden'}
            </button>

            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-hair text-green-800 text-center">
                Vielen Dank! Deine Nachricht wurde erfolgreich gesendet. Ich melde mich bald bei dir.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-hair text-red-800 text-center">
                Hoppla! Da ist etwas schiefgelaufen. Bitte versuche es erneut oder kontaktiere mich direkt.
              </div>
            )}
          </form>

          {/* Contact Info */}
          <div className="mt-12 text-center space-y-4">
            <p className="text-text-body">
              Oder schreib mir direkt per E-Mail:
            </p>
            <a
              href="mailto:hello@selahstories.com"
              className="text-xl font-medium text-text-heading hover:text-accent transition-colors duration-300"
            >
              hello@selahstories.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
