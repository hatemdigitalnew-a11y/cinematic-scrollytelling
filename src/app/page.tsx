import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ScrollyCanvas } from '@/components/ScrollyCanvas';
import { Overlay } from '@/components/Overlay';
import { Projects } from '@/components/Projects';
import { SkillsExperience } from '@/components/SkillsExperience';
import { HatemAcademy } from '@/components/HatemAcademy';
import { ContactFooter } from '@/components/ContactFooter';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.hatemai.com/#website',
      url: 'https://www.hatemai.com/',
      name: 'Hatem Khatib | AI Expert & Technology Director in Jordan',
      description:
        'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
      inLanguage: ['en', 'ar'],
      publisher: {
        '@id': 'https://www.hatemai.com/#person',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://www.hatemai.com/#profilepage',
      url: 'https://www.hatemai.com/',
      name: 'Hatem Khatib | AI Expert & Technology Director in Jordan',
      description:
        'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
      inLanguage: ['en', 'ar'],
      isPartOf: {
        '@id': 'https://www.hatemai.com/#website',
      },
      about: {
        '@id': 'https://www.hatemai.com/#person',
      },
      mainEntity: {
        '@id': 'https://www.hatemai.com/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://www.hatemai.com/#person',
      name: 'Hatem Khatib',
      alternateName: [
        'Hatem Al-Khatib',
        'Hatem Al Khatib',
        'Hatem Alkhatib',
        'حاتم الخطيب',
      ],
      jobTitle: 'Technology & Artificial Intelligence Director',
      description:
        'Hatem Khatib (Hatem Al-Khatib) is a Technology Director, Artificial Intelligence Expert, AI Trainer, Consultant and Founder of Hatem Academy, based in Amman, Jordan.',
      url: 'https://www.hatemai.com/',
      image: 'https://www.hatemai.com/seq/frame_25_delay-0.067s.webp',
      email: 'mailto:hatemsalah23@hotmail.com',
      telephone: '+962780664924',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Amman',
        addressCountry: 'JO',
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Amman, Jordan',
      },
      sameAs: [
        'https://www.linkedin.com/in/hatem-ai/',
        'https://www.behance.net/hatemsalah',
      ],
      knowsAbout: [
        'Artificial Intelligence',
        'Generative AI',
        'Digital Transformation',
        'Corporate AI Training',
        'Technology Leadership',
        'Automation',
      ],
      mainEntityOfPage: {
        '@id': 'https://www.hatemai.com/#profilepage',
      },
    },
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://hatemacademy.com/#organization',
      name: 'Hatem Academy',
      alternateName: 'أكاديمية حاتم',
      url: 'https://hatemacademy.com/',
      founder: {
        '@id': 'https://www.hatemai.com/#person',
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0c] text-zinc-100 overflow-x-hidden selection:bg-blue-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      {/* Top Navigation */}
      <Navbar />

      {/* 500vh Scrollytelling Section */}
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>

      {/* Content Sections */}
      <div className="relative z-20 bg-[#0a0a0c]">
        <Projects />
        <SkillsExperience />
        <HatemAcademy />
        <ContactFooter />
      </div>
    </main>
  );
}
