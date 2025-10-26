import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Impressum - Selah Stories',
  description: 'Legal information and contact details',
};

export default function ImpressumPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-32 pb-16">
        <div className="container-custom max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-body hover:text-text-heading transition-colors duration-300 mb-8"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <h1 className="text-text-heading mb-8">Impressum</h1>

          <div className="prose prose-lg max-w-none space-y-8 text-text-body">
            <section>
              <h2 className="text-text-heading">Angaben gemäß § 5 TMG</h2>
              <p>
                [Ihr Name / Firmenname]
                <br />
                [Straße und Hausnummer]
                <br />
                [PLZ Ort]
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">Kontakt</h2>
              <p>
                E-Mail: hello@selahstories.com
                <br />
                Telefon: [Ihre Telefonnummer]
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                <br />
                [Ihre USt-IdNr.]
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
              <p>
                [Ihr Name]
                <br />
                [Straße und Hausnummer]
                <br />
                [PLZ Ort]
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">EU-Streitschlichtung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-heading underline underline-offset-4 hover:text-accent transition-colors duration-300"
                >
                  https://ec.europa.eu/consumers/odr
                </a>
                <br />
                Unsere E-Mail-Adresse finden Sie oben im Impressum.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">Haftungsausschluss</h2>
              <h3 className="text-text-heading text-xl mt-4">Haftung für Inhalte</h3>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
                nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
                Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
                rechtswidrige Tätigkeit hinweisen.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
