'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Search, Code, Globe, UserCheck, Award, Target, Rocket } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const SKILL_CATEGORIES = [
  {
    title: 'SEO & Growth Strategy',
    icon: Search,
    items: [
      'SEO & Search Engine Optimization',
      'Technical SEO & Site Audits',
      'Content Strategy & Growth Marketing',
      'Google Analytics & Data Analytics',
      'Conversion Optimization (CRO)',
    ],
  },
  {
    title: 'Artificial Intelligence & Automation',
    icon: Cpu,
    items: [
      'Artificial Intelligence Solutions',
      'AI Automation Workflows',
      'Prompt Engineering & LLM Systems',
      'Business Productivity Automation',
      'Corporate AI Integration',
    ],
  },
  {
    title: 'Web Engineering & Platforms',
    icon: Code,
    items: [
      'React & Next.js Development',
      'WordPress Development & Customization',
      'TypeScript, JavaScript, HTML & CSS',
      'Performance Optimization & Core Web Vitals',
      'Scalable Web Architecture',
    ],
  },
  {
    title: 'Training & Consulting',
    icon: Globe,
    items: [
      'Online Training & Course Development',
      'Hands-on AI Workshops (400+ Trainees)',
      'Digital Marketing Masterclasses',
      'Business Consulting & Strategy',
      'Regional Digital Transformation',
    ],
  },
];

const HIGHLIGHTS = [
  {
    period: '15+ YEARS EXPERIENCE',
    role: 'Digital Marketing, SEO & Web Development',
    company: 'Amman, Jordan (Regional Scope)',
    description:
      'Over 15 years architecting data-driven digital strategies, technical SEO overhauls, custom web platforms, and growth campaigns for enterprise clients and startups.',
  },
  {
    period: 'REGIONAL FOOTPRINT',
    role: 'Regional Digital Transformation',
    company: 'Jordan • Saudi Arabia • United Arab Emirates',
    description:
      'Successfully delivered high-impact digital marketing strategies, AI integration workflows, and modern web platforms across top regional business hubs in Jordan, KSA, and the UAE.',
  },
  {
    period: '400+ TRAINEES',
    role: 'AI & Web Development Trainer',
    company: 'Professional Training & Masterclasses',
    description:
      'Empowered over 400 professionals, students, and corporate teams with practical skills in Artificial Intelligence, Prompt Engineering, Digital Marketing, and Web Technologies.',
  },
  {
    period: 'BUSINESS GROWTH',
    role: 'Performance & Growth Consulting',
    company: 'Measurable ROI & Digital Platforms',
    description:
      'Built and optimized high-performing websites and marketing ecosystems that generate measurable organic traffic growth, qualified leads, and sustainable long-term revenue.',
  },
];

export const SkillsExperience: React.FC = () => {
  const { t } = useLanguage();

  const METRICS = [
    { value: t('impact.m1Value'), label: t('impact.m1Label') },
    { value: t('impact.m2Value'), label: t('impact.m2Label') },
    { value: t('impact.m3Value'), label: t('impact.m3Label') },
    { value: t('impact.m4Value'), label: t('impact.m4Label') },
  ];

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0c] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* ABOUT ME & MISSION SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                  {t('about.badge')}
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gradient mb-6">
                {t('about.name')}
              </h2>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light mb-6">
                {t('about.p1')}
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light mb-6">
                {t('about.p2')}
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                {t('about.p3')}
              </p>
            </div>
          </motion.div>

          {/* MY MISSION CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                  {t('about.missionBadge')}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {t('about.missionTitle')}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-light">
                {t('about.missionP1')}
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                {t('about.missionP2')}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-blue-400">
              <Rocket className="w-4 h-4" />
              <span>{t('about.missionFooter')}</span>
            </div>
          </motion.div>
        </div>

        {/* IMPACT NUMBERS GRID */}
        <div className="mb-28">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
              {t('impact.badge')}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {METRICS.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel rounded-2xl p-6 border border-white/10 text-center"
              >
                <h3 className="text-4xl sm:text-5xl font-extrabold text-gradient-accent mb-2">
                  {metric.value}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-mono">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* EXPERTISE CATEGORIES */}
        <div id="skills" className="mb-28">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                {t('expertise.badge')}
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-gradient">
              {t('expertise.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="p-3 rounded-xl bg-white/[0.05] w-fit text-blue-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-4">{cat.title}</h3>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="text-xs text-zinc-400 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500/60 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PROFESSIONAL EXPERIENCE TIMELINE */}
        <div id="experience" className="pt-12 border-t border-white/10">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-12">
            {t('experience.title')}
          </h3>

          <div className="space-y-8">
            {HIGHLIGHTS.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel rounded-2xl p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="md:w-1/3">
                  <span className="text-xs font-mono text-blue-400 tracking-wider">
                    {exp.period}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-1">{exp.role}</h4>
                  <span className="text-sm text-zinc-400">{exp.company}</span>
                </div>
                <div className="md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
