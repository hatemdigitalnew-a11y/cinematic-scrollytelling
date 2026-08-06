import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hatem Al-Khatib | Technology & Artificial Intelligence Director',
  description:
    'Official executive website of Hatem Al-Khatib, Technology & Artificial Intelligence Director with 18+ years of experience shaping enterprise technology strategy, AI adoption, digital transformation, and business innovation.',
  keywords: [
    'Hatem Al-Khatib',
    'Technology Director',
    'Artificial Intelligence Director',
    'Enterprise Technology Leader',
    'Digital Transformation Director',
    'AI Executive Advisor',
    'Software Engineering Leadership',
    'Enterprise Architecture',
    'Jordan',
    'Saudi Arabia',
    'UAE',
    'Amman',
    'Digital Transformation',
  ],
  authors: [{ name: 'Hatem Al-Khatib' }],
  openGraph: {
    title: 'Hatem Al-Khatib | Technology & Artificial Intelligence Director',
    description:
      'Executive technology leader shaping enterprise technology strategy, AI adoption, digital transformation, and business innovation.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable} dark scroll-smooth`}>
      <body className="bg-[#0a0a0c] text-zinc-100 antialiased selection:bg-blue-500/30 selection:text-white overflow-x-hidden min-h-screen">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
