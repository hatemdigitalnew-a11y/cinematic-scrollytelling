'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles, Terminal, Cpu, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface OverlayProps {
  containerRef?: React.RefObject<HTMLDivElement>;
}

export const Overlay: React.FC<OverlayProps> = () => {
  const { scrollYProgress } = useScroll();
  const { t } = useLanguage();

  // Section 1: Scroll 0% -> 25% (Hero)
  const s1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.25], [1, 0.95]);

  // Section 2: Scroll 25% -> 60% (Left aligned narrative)
  const s2Opacity = useTransform(
    scrollYProgress,
    [0.25, 0.35, 0.5, 0.6],
    [0, 1, 1, 0]
  );
  const s2Y = useTransform(
    scrollYProgress,
    [0.25, 0.35, 0.5, 0.6],
    [50, 0, 0, -50]
  );
  const s2X = useTransform(scrollYProgress, [0.25, 0.35], [-20, 0]);

  // Section 3: Scroll 60% -> 96% (Right aligned synergy)
  const s3Opacity = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.88, 0.96],
    [0, 1, 1, 0]
  );
  const s3Y = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.88, 0.96],
    [50, 0, 0, -50]
  );
  const s3X = useTransform(scrollYProgress, [0.6, 0.7], [20, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-12 lg:p-16">
      {/* SECTION 1: 0% SCROLL - HERO */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-y-0 left-6 sm:left-12 lg:left-20 my-auto flex flex-col justify-center items-start text-left max-w-[560px] w-full px-4 pointer-events-auto"
      >
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md mb-6 shadow-2xl">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-zinc-300">
            {t('hero.badge')}
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-gradient mb-4 drop-shadow-2xl leading-none">
          {t('hero.name')}
        </h1>

        <p className="text-xl sm:text-2xl font-light tracking-wide text-zinc-300 max-w-3xl mb-4">
          {t('hero.title')}
        </p>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mb-8 leading-relaxed">
          {t('hero.description')}
        </p>

        {/* Hero Action Buttons */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-4 mb-8">
          <a
            href="#services"
            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-blue-500/25"
          >
            {t('hero.viewWork')}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full glass-panel hover:bg-white/10 text-zinc-200 text-xs font-semibold tracking-wider uppercase border border-white/10 transition-all"
          >
            {t('hero.letsTalk')}
          </a>
        </div>

        {/* Glowing floating scroll hint indicator */}
        <div className="flex items-center gap-3 text-zinc-400 animate-float mt-6 group pointer-events-auto cursor-pointer">
          <div className="p-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.25)] group-hover:scale-110 group-hover:border-blue-400 transition-all">
            <ArrowDown className="w-4 h-4 text-blue-400 animate-bounce" />
          </div>
          <span className="text-[11px] uppercase tracking-[0.3em] font-mono text-zinc-300 group-hover:text-white transition-colors">
            {t('hero.scrollHint')}
          </span>
        </div>
      </motion.div>

      {/* SECTION 2: 30% SCROLL - LEFT ALIGNED NARRATIVE */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y, x: s2X }}
        className="absolute inset-y-0 left-6 sm:left-12 lg:left-20 my-auto flex flex-col justify-center max-w-xl px-4 pointer-events-auto"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">
            {t('hero.strategicImpact')}
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-none">
          {t('hero.experiencesHeadline')}
        </h2>

        <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed mb-6">
          {t('hero.experiencesDesc')}
        </p>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl glass-panel border border-white/10">
            <Search className="w-5 h-5 text-blue-400 mb-2" />
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
              {t('hero.seoGrowthTitle')}
            </h4>
            <p className="text-xs text-zinc-400">{t('hero.seoGrowthDesc')}</p>
          </div>
          <div className="p-4 rounded-xl glass-panel border border-white/10">
            <Cpu className="w-5 h-5 text-purple-400 mb-2" />
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
              {t('hero.aiAutoTitle')}
            </h4>
            <p className="text-xs text-zinc-400">{t('hero.aiAutoDesc')}</p>
          </div>
        </div>
      </motion.div>

      {/* SECTION 3: 60% SCROLL - RIGHT ALIGNED SYNERGY */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y, x: s3X }}
        className="absolute inset-y-0 right-6 sm:right-12 lg:right-20 my-auto flex flex-col justify-center text-right max-w-xl px-4 pointer-events-auto"
      >
        <div className="flex items-center gap-2 justify-end mb-3">
          <span className="text-xs font-mono tracking-widest text-purple-400 uppercase">
            {t('hero.synergyTag')}
          </span>
          <div className="h-2 w-2 rounded-full bg-purple-500 animate-ping" />
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-none">
          {t('hero.synergyHeadline')}
        </h2>

        <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed mb-6">
          {t('hero.synergyDesc')}
        </p>

        <div className="flex flex-wrap justify-end gap-2 pt-2">
          {['AI Automation', 'SEO Consulting', 'Next.js & React', 'WordPress Dev', 'Digital Marketing', 'Corporate Training'].map(
            (tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/[0.05] border border-white/10 text-zinc-300"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </motion.div>
    </div>
  );
};
