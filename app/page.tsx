import { Navigation } from '@/components/ui/Navigation';
import { Hero } from '@/components/blocks/Hero';
import { Portfolio } from '@/components/blocks/Portfolio';
import { Services } from '@/components/blocks/Services';
import { About } from '@/components/blocks/About';
import { Process } from '@/components/blocks/Process';
import { Testimonials } from '@/components/blocks/Testimonials';
import { Contact } from '@/components/blocks/Contact';
import { Footer } from '@/components/ui/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
