import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ScrollyCanvas } from '@/components/ScrollyCanvas';
import { Overlay } from '@/components/Overlay';
import { Projects } from '@/components/Projects';
import { SkillsExperience } from '@/components/SkillsExperience';
import { ContactFooter } from '@/components/ContactFooter';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0c] text-zinc-100 overflow-x-hidden selection:bg-blue-500/30">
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
        <ContactFooter />
      </div>
    </main>
  );
}
