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
  metadataBase: new URL('https://www.hatemai.com'),
  title: 'Hatem Khatib | AI Expert & Technology Director in Jordan',
  description:
    'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
  alternates: {
    canonical: 'https://www.hatemai.com/',
  },
  keywords: [
    'Hatem Khatib',
    'Hatem Al-Khatib',
    'Hatem Academy',
    'AI Expert in Jordan',
    'AI Trainer',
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
  authors: [{ name: 'Hatem Khatib', url: 'https://www.hatemai.com/' }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'R5Y__-LXF5PFrfP7BN24YHbULKTy69wWkUzOmqrjlrA',
  },
  openGraph: {
    title: 'Hatem Khatib | AI Expert & Technology Director in Jordan',
    description:
      'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
    url: 'https://www.hatemai.com/',
    siteName: 'Hatem Khatib',
    locale: 'en_US',
    alternateLocale: ['ar_JO'],
    type: 'website',
    images: [
      {
        url: 'https://www.hatemai.com/seq/frame_25_delay-0.067s.webp',
        alt: 'Hatem Khatib - AI Expert & Technology Director in Jordan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hatem Khatib | AI Expert & Technology Director in Jordan',
    description:
      'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
    images: ['https://www.hatemai.com/seq/frame_25_delay-0.067s.webp'],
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
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>.scrolly-preloader{display:none!important;}header[style*="opacity"],main section [style*="opacity"]{opacity:1!important;transform:none!important;}</style>',
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
