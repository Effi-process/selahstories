import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/motion/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Selah Stories - Photography & Branding',
  description: 'High-end photography focusing on authentic branding shootings, couple sessions, and creative themed photography.',
  keywords: ['photography', 'branding', 'portrait', 'couple photography', 'creative photography'],
  authors: [{ name: 'Selah Stories' }],
  metadataBase: new URL('https://selahstories.com'),
  openGraph: {
    title: 'Selah Stories - Photography & Branding',
    description: 'High-end photography focusing on authentic branding shootings, couple sessions, and creative themed photography.',
    type: 'website',
    locale: 'de_DE',
    siteName: 'Selah Stories',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selah Stories - Photography & Branding',
    description: 'High-end photography focusing on authentic branding shootings.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={inter.variable}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
