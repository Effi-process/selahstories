import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Datenschutzerklärung - Selah Stories',
  description: 'Privacy policy and data protection information',
};

export default function DatenschutzPage() {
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

          <h1 className="text-text-heading mb-8">Datenschutzerklärung</h1>

          <div className="prose prose-lg max-w-none space-y-8 text-text-body">
            <section>
              <h2 className="text-text-heading">1. Datenschutz auf einen Blick</h2>
              <h3 className="text-text-heading text-xl mt-4">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">2. Hosting</h2>
              <p>
                Diese Website wird bei Vercel gehostet. Der Anbieter ist Vercel Inc., 340 S Lemon Ave
                #4133, Walnut, CA 91789, USA.
              </p>
              <p>
                Vercel erfasst in sogenannten Logfiles folgende Daten, die Ihr Browser übermittelt:
                IP-Adresse, die Adresse der vorher besuchten Website (Referer Anfrage-Header),
                Datum und Uhrzeit der Anfrage, Zeitzonendifferenz zur Greenwich Mean Time,
                Inhalt der Anforderung, HTTP-Statuscode, übertragene Datenmenge, Website, von der
                die Anforderung kommt und Informationen zu Browser und Betriebssystem.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">3. Allgemeine Hinweise und Pflichtinformationen</h2>
              <h3 className="text-text-heading text-xl mt-4">Datenschutz</h3>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
                Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
                gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">4. Datenerfassung auf dieser Website</h2>
              <h3 className="text-text-heading text-xl mt-4">Kontaktformular</h3>
              <p>
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus
                dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">5. Analyse-Tools und Werbung</h2>
              <p>
                Diese Website verwendet keine Tracking- oder Analyse-Tools von Drittanbietern.
                Es werden keine Cookies gesetzt, die nicht für den Betrieb der Website erforderlich sind.
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">6. Ihre Rechte</h2>
              <p>Sie haben folgende Rechte:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Recht auf Auskunft über Ihre gespeicherten Daten</li>
                <li>Recht auf Berichtigung unrichtiger Daten</li>
                <li>Recht auf Löschung Ihrer Daten</li>
                <li>Recht auf Einschränkung der Datenverarbeitung</li>
                <li>Recht auf Datenübertragbarkeit</li>
                <li>Recht auf Widerspruch gegen die Verarbeitung</li>
              </ul>
              <p className="mt-4">
                Für Auskunftsanfragen oder andere datenschutzrechtliche Anliegen wenden Sie sich
                bitte an: hello@selahstories.com
              </p>
            </section>

            <section>
              <h2 className="text-text-heading">7. SSL- bzw. TLS-Verschlüsselung</h2>
              <p>
                Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
                Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen
                Sie daran, dass die Adresszeile des Browsers von "http://" auf "https://" wechselt
                und an dem Schloss-Symbol in Ihrer Browserzeile.
              </p>
            </section>

            <section className="text-sm text-text-body/80">
              <p>Stand: Oktober 2025</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
