'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 glass-panel px-4 py-2 rounded-full border border-white/10 hover:border-white/20 transition-all"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-mono font-bold text-xs text-white shadow-lg group-hover:scale-105 transition-transform">
            HA
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold tracking-wider text-white">
              {locale === 'ar' ? 'حاتم الخطيب' : 'HATEM AL-KHATIB'}
            </span>
            <span className="text-[10px] font-mono text-zinc-400">
              {locale === 'ar' ? 'مدير التكنولوجيا والذكاء الاصطناعي' : 'TECHNOLOGY & AI DIRECTOR'}
            </span>
          </div>
        </a>

        {/* Center Nav Pill */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-3 py-1.5 rounded-full border border-white/10 shadow-2xl">
          <a
            href="#about"
            className="px-4 py-1.5 text-xs text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            {t('nav.about')}
          </a>
          <a
            href="#services"
            className="px-4 py-1.5 text-xs text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            {t('nav.services')}
          </a>
          <a
            href="#skills"
            className="px-4 py-1.5 text-xs text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            {t('nav.expertise')}
          </a>
          <a
            href="#experience"
            className="px-4 py-1.5 text-xs text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            {t('nav.experience')}
          </a>
          <a
            href="#contact"
            className="px-4 py-1.5 text-xs text-zinc-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            {t('nav.contact')}
          </a>
        </nav>

        {/* Status, Language Switcher & CTA */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{t('nav.location')}</span>
          </div>

          {/* EN | العربية Language Switcher */}
          <div className="flex items-center gap-1 glass-panel px-2.5 py-1.5 rounded-full border border-white/10 text-xs font-mono">
            <Globe className="w-3.5 h-3.5 text-zinc-400 mr-0.5" />
            <button
              onClick={() => setLocale('en')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                locale === 'en'
                  ? 'bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              EN
            </button>
            <span className="text-zinc-600 text-[10px]">|</span>
            <button
              onClick={() => setLocale('ar')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                locale === 'ar'
                  ? 'bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              العربية
            </button>
          </div>

          <a
            href="#contact"
            className="group flex items-center gap-1.5 glass-panel px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-xs font-medium text-blue-300 hover:text-white transition-all shadow-lg"
          >
            <span>{t('nav.letstalk')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.header>
  );
};
