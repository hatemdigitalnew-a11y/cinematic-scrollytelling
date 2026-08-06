'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Search, Code, Globe, UserCheck, Award, Target, Rocket, Briefcase } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const SkillsExperience: React.FC = () => {
  const { t, locale } = useLanguage();
  const isAr = locale === 'ar';

  const SKILL_CATEGORIES = [
    {
      title: isAr ? 'الذكاء الاصطناعي والتحول الرقمي' : 'Artificial Intelligence & Digital Transformation',
      icon: Cpu,
      items: isAr
        ? ['استراتيجية الذكاء الاصطناعي', 'الذكاء الاصطناعي التوليدي', 'الوكلاء الأذكياء (AI Agents)', 'هندسة الأوامر (Prompt Engineering)', 'أتمتة العمليات', 'التحول الرقمي المؤسسي', 'الابتكار والتقنيات الناشئة']
        : ['AI Strategy', 'Generative AI', 'AI Agents', 'Prompt Engineering', 'AI Automation', 'Digital Transformation', 'Enterprise Innovation', 'Emerging Technologies'],
    },
    {
      title: isAr ? 'القيادة التنفيذية والاستشارات' : 'Executive Leadership & Advisory',
      icon: Briefcase,
      items: isAr
        ? ['استراتيجية التكنولوجيا', 'قيادة الذكاء الاصطناعي', 'الاستشارات التنفيذية', 'ابتكار الأعمال', 'القيادة المؤسسية', 'الشراكات الاستراتيجية', 'إدارة التغيير']
        : ['Technology Strategy', 'AI Leadership', 'Digital Transformation', 'Executive Advisory', 'Business Innovation', 'Organizational Leadership', 'Strategic Partnerships', 'Change Leadership'],
    },
    {
      title: isAr ? 'الهندسة المعمارية والبرمجيات' : 'Software & Enterprise Architecture',
      icon: Code,
      items: isAr
        ? ['الهندسة المعمارية للمعلوماتية', 'تطوير البرمجيات المتكاملة', 'الحوسبة السحابية', 'هندسة الحلول البرمجية', 'React & Next.js', 'Node.js & Python', 'الربط البرمجي (API Integration)']
        : ['Enterprise Architecture', 'Full Stack Development', 'Cloud Computing', 'Solution Architecture', 'React & Next.js', 'Node.js & Python', 'API Integration', 'Enterprise Platforms'],
    },
    {
      title: isAr ? 'نمو الأعمال والتجارة الرقمية' : 'Business Growth & Digital Strategy',
      icon: Search,
      items: isAr
        ? ['استراتيجيات النمو', 'قيادة التسويق الرقمي', 'السيو والنمو العضوي', 'التسويق الموجه بالأداء', 'توسيع الإيرادات', 'تحول التجارة الإلكترونية', 'جذب واستقطاب العملاء']
        : ['Growth Strategy', 'Digital Marketing Leadership', 'SEO & Organic Growth', 'Performance Marketing', 'Revenue Growth', 'Digital Commerce', 'Brand Strategy', 'Customer Acquisition'],
    },
  ];

  const HIGHLIGHTS = [
    {
      period: isAr ? 'نوفمبر 2025 – الحالي' : 'NOV 2025 – PRESENT',
      role: isAr ? 'مدير التكنولوجيا والذكاء الاصطناعي' : 'Technology & Artificial Intelligence Director',
      company: isAr ? 'أثينتكس | الأردن' : 'Authentecs | Jordan',
      description: isAr
        ? 'قيادة استراتيجية التكنولوجيا والذكاء الاصطناعي والتحول الرقمي في الشركة. إدارة الفرق الهندسية لبناء منصات ذكية باستخدام React و Next.js و Node.js و Python، وتصميم أطر تحول وتدريب أكثر من 1,000 متخصص في القطاعات المصرفية والحكومية.'
        : 'Lead the company\'s Technology, Artificial Intelligence, and Digital Transformation strategy. Direct cross-functional engineering teams delivering scalable AI platforms using React, Next.js, Node.js, and Python while leading AI transformation programs for 1,000+ professionals across banking, government, and enterprise sectors.',
    },
    {
      period: '2023 – 2025',
      role: isAr ? 'مدير تطوير الأعمال' : 'Business Development Manager',
      company: isAr ? 'بوش | الأردن' : 'Bosch | Jordan',
      description: isAr
        ? 'قيادة تطوير الأعمال الموجهة بالتكنولوجيا وتحقيق النمو الاستراتيجي عبر الذكاء الاصطناعي والتحول الرقمي والحلول المؤسسية لبناء شراكات طويلة الأمد مع الإدارات العليا.'
        : 'Led technology-focused business development, driving strategic growth through AI, digital transformation, and enterprise solutions. Built long-term C-suite partnerships by aligning technology strategy with client business objectives.',
    },
    {
      period: '2018 – 2023',
      role: isAr ? 'مدير التسويق الرقمي والتجارة الإلكترونية' : 'Digital Marketing & E-Commerce Director',
      company: isAr ? 'ليدرز سنتر | الأردن' : 'Leaders Center | Jordan',
      description: isAr
        ? 'زيادة الإيرادات الإلكترونية السنوية من 0 إلى أكثر من مليون دينار أردني من خلال التحول الرقمي والتجارة الإلكترونية وإدارة استراتيجيات السيو والتسويق الرقمي.'
        : 'Scaled annual online revenue from 0 to over 1M+ JOD through digital growth and eCommerce transformation. Led SEO, digital marketing, website strategy, and eCommerce architecture for one of Jordan\'s leading retail platforms.',
    },
    {
      period: '2018 – 2024',
      role: isAr ? 'رئيس قسم التعلم والتطوير (التكنولوجيا والذكاء الاصطناعي)' : 'Head of Learning & Development (Technology & AI)',
      company: isAr ? 'مؤسسة دوت | الأردن' : 'Digital Opportunity Trust (DOT) | Jordan',
      description: isAr
        ? 'إدارة برامج تطوير الكوادر على نطاق واسع في مجالات الذكاء الاصطناعي وهندسة البرمجيات، وتدريب أكثر من 4,000 متخصص في القطاعات الحكومية والمصرفية والجامعية.'
        : 'Led large-scale workforce development programs in AI, Software Engineering, and Digital Transformation. Trained 4,000+ professionals across government, banking, universities, NGOs, and the private sector.',
    },
    {
      period: '2016 – 2023',
      role: isAr ? 'المؤسس' : 'Founder',
      company: isAr ? 'منصة توظيف جو | الأردن' : 'Tawzeefjo | Jordan',
      description: isAr
        ? 'تأسيس وتطوير إحدى أبرز منصات التوظيف في الأردن باستقطاب أكثر من مليون زائر سنوياً عبر النمو الموجه بالسيو والابتكار التكنولوجي.'
        : 'Founded and scaled one of Jordan\'s premier recruitment platforms, attracting over 1M+ annual visitors through SEO-driven growth, innovative recruitment technology, and strategic ecosystem partnerships.',
    },
    {
      period: '2012 – 2016',
      role: isAr ? 'مطور ويب وأخصائي تسويق رقمي' : 'Web Developer & Digital Marketing Specialist',
      company: isAr ? 'شركة الخدمات السعودية | السعودية' : 'SAUDI SERVICES CO LTD | Saudi Arabia',
      description: isAr
        ? 'إدارة العمليات الرقمية والاستراتيجيات التسويقية والهوية الرقمية في المملكة العربية السعودية ومحاذاة المبادرات الرقمية مع أهداف النمو.'
        : 'Led end-to-end social media strategy, content operations, and digital brand positioning across Saudi Arabia, partnering with cross-functional teams to align marketing with business growth objectives.',
    },
    {
      period: '2008 – 2012',
      role: isAr ? 'أخصائي سيو وتسويق رقمي ومصمم ويب' : 'SEO & Digital Marketing Specialist | Web Designer',
      company: isAr ? 'نيوز جروب إنترناشيونال | دبي، الإمارات' : 'News Group International | Dubai, UAE',
      description: isAr
        ? 'إدارة تحسين محركات البحث واستراتيجيات التسويق الرقمي وتطوير المواقع في دبي بالإمارات لتعزيز الظهور الرقمي واكتساب العملاء.'
        : 'Led SEO, website optimization, and digital marketing initiatives in Dubai, UAE, delivering high-performance websites and data-driven campaigns that supported business growth.',
    },
  ];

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
                key={exp.role + index}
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
