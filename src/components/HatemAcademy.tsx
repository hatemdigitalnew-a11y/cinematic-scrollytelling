'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Users, Clock, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const HatemAcademy: React.FC = () => {
  const { t } = useLanguage();

  const efeStats = [
    { icon: BookOpen, label: t('academy.efeCourses'), color: 'text-blue-400' },
    { icon: Users, label: t('academy.efeParticipants'), color: 'text-purple-400' },
    { icon: Clock, label: t('academy.efeDuration'), color: 'text-emerald-400' },
  ];

  return (
    <section
      id="hatem-academy"
      className="relative py-24 px-6 md:px-12 lg:px-24 bg-[#0a0a0c] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[420px] h-[420px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Academy Overview & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                {t('academy.badge')}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gradient mb-5 leading-tight">
              {t('academy.title')}
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light mb-8 max-w-2xl">
              {t('academy.description')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://hatemacademy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-blue-500/25"
              >
                <span>{t('academy.primaryCta')}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://hatemacademy.com/training-activities"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-white/10 text-zinc-200 hover:text-white text-xs font-semibold tracking-wider uppercase border border-white/10 transition-all"
              >
                <span>{t('academy.secondaryCta')}</span>
                <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Featured EFE Training Program Achievement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-7 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-purple-400 shrink-0" />
              <h3 className="text-sm font-mono text-purple-400 uppercase tracking-wider font-semibold">
                {t('academy.efeTitle')}
              </h3>
            </div>

            <p className="text-xs text-zinc-400 font-mono mb-5">
              {t('academy.efeNote')}
            </p>

            <div className="space-y-3">
              {efeStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
                  >
                    <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10 shrink-0">
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <span className="text-sm font-mono text-zinc-200 font-medium">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
