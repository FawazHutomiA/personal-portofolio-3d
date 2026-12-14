import type { Metadata, Viewport } from 'next';
import { Baloo_2, Nunito, Space_Mono } from 'next/font/google';
import { site } from '@/content/site';
import './globals.css';

const display = Baloo_2({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-body' });
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: `${site.name} — Portofolio`,
  description: site.description.id,
  openGraph: { title: `${site.name} — Portofolio`, description: site.description.en, type: 'website' },
};

export const viewport: Viewport = { themeColor: site.accent };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
