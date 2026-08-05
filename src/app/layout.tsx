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
  title: 'Hatem Alkhatib | AI Trainer, Digital Marketing Expert & Web Developer',
  description:
    'Official portfolio of Hatem Alkhatib, AI Trainer, Digital Marketing Expert, SEO Consultant, and Web Developer helping businesses grow through AI, automation, and modern web technologies.',
  keywords: [
    'Hatem Alkhatib',
    'AI Trainer',
    'Digital Marketing Expert',
    'SEO Consultant',
    'Web Developer',
    'React Developer',
    'WordPress Expert',
    'AI Automation',
    'Jordan',
    'Amman',
    'Digital Transformation',
    'Next.js',
    'SEO',
    'Artificial Intelligence',
  ],
  authors: [{ name: 'Hatem Alkhatib' }],
  openGraph: {
    title: 'Hatem Alkhatib | AI Trainer, Digital Marketing Expert & Web Developer',
    description:
      'Helping businesses grow through SEO, AI automation, and modern web technologies.',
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
