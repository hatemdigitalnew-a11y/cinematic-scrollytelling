'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Search, Cpu, Code2, TrendingUp, GraduationCap, Briefcase, Layers } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const Projects: React.FC = () => {
  const [activeHover, setActiveHover] = useState<string | null>(null);
  const { t } = useLanguage();

  const SERVICES = [
    {
      id: 'seo-consulting',
      title: t('services.s1Title'),
      category: t('services.s1Category'),
      description: t('services.s1Desc'),
      metrics: t('services.s1Metric'),
      tags: ['Technical SEO', 'Keyword Research', 'Google Analytics', 'Content Strategy'],
      gradient: 'from-blue-600/20 via-purple-600/20 to-cyan-500/20',
      icon: Search,
    },
    {
      id: 'ai-solutions',
      title: t('services.s2Title'),
      category: t('services.s2Category'),
      description: t('services.s2Desc'),
      metrics: t('services.s2Metric'),
      tags: ['Prompt Engineering', 'AI Automation', 'LLM Integration', 'Process Optimization'],
      gradient: 'from-purple-600/20 via-pink-600/20 to-rose-600/20',
      icon: Cpu,
    },
    {
      id: 'web-development',
      title: t('services.s3Title'),
      category: t('services.s3Category'),
      description: t('services.s3Desc'),
      metrics: t('services.s3Metric'),
      tags: ['Next.js', 'React', 'WordPress', 'TypeScript', 'Tailwind'],
      gradient: 'from-cyan-600/20 via-teal-600/20 to-emerald-600/20',
      icon: Code2,
    },
    {
      id: 'digital-marketing',
      title: t('services.s4Title'),
      category: t('services.s4Category'),
      description: t('services.s4Desc'),
      metrics: t('services.s4Metric'),
      tags: ['Growth Marketing', 'Conversion Optimization', 'Performance Analytics'],
      gradient: 'from-emerald-600/20 via-teal-600/20 to-cyan-600/20',
      icon: TrendingUp,
    },
    {
      id: 'professional-training',
      title: t('services.s5Title'),
      category: t('services.s5Category'),
      description: t('services.s5Desc'),
      metrics: t('services.s5Metric'),
      tags: ['AI Workshops', 'Course Development', 'Corporate Upskilling', 'Programming'],
      gradient: 'from-amber-600/20 via-orange-600/20 to-red-600/20',
      icon: GraduationCap,
    },
    {
      id: 'growth-consulting',
      title: t('services.s6Title'),
      category: t('services.s6Category'),
      description: t('services.s6Desc'),
      metrics: t('services.s6Metric'),
      tags: ['Business Strategy', 'Digital Transformation', 'Growth Architecture'],
      gradient: 'from-indigo-600/20 via-blue-600/20 to-purple-600/20',
      icon: Briefcase,
    },
  ];

  return (
    <section id="services" className="relative pt-10 pb-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0c]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                {t('services.badge')}
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-gradient">
              {t('services.title')}
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-sm leading-relaxed mt-4 md:mt-0">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid (3x2 Responsive Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setActiveHover(service.id)}
                onMouseLeave={() => setActiveHover(null)}
                className="group relative rounded-3xl glass-panel glass-panel-hover p-8 overflow-hidden flex flex-col justify-between"
              >
                {/* Glow Background Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div>
                  {/* Card Header: Category & Metric Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-zinc-400 tracking-wider">
                      {service.category}
                    </span>
                    <div className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-blue-300">
                      {service.metrics}
                    </div>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10 text-white group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-400 leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer: Tech tags & Action */}
                <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-zinc-400 border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 text-xs font-semibold border border-blue-500/30 transition-all shrink-0 w-fit"
                  >
                    <span>{t('services.inquire')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
