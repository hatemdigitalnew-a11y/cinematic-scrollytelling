'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Mail, MapPin, Globe, Phone, MessageCircle, Linkedin, Palette } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { t, locale } = useLanguage();
  const isAr = locale === 'ar';
  const email = 'hatemsalah23@hotmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="relative py-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0c] border-t border-white/10 overflow-hidden">
      {/* Glow background */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                {t('contact.badge')}
              </span>
            </div>
            <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6">
              {t('contact.headline')}
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {t('contact.subtext')}
            </p>
          </div>

          {/* Interactive Executive Contact Actions */}
          <div className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col gap-4 max-w-lg w-full">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              {t('contact.directContact')}
            </span>

            {/* Email Card Row */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
              <span className="font-mono text-sm text-zinc-200 truncate">{email}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-semibold border border-blue-500/30 transition-all shrink-0 ml-2"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">{t('contact.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t('contact.copy')}</span>
                  </>
                )}
              </button>
            </div>

            {/* Executive Action Buttons Row: Phone, WhatsApp, LinkedIn, Behance */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              {/* Phone */}
              <a
                href="tel:+962780664924"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all group"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform shrink-0" />
                <span className="truncate">+962 780 664 924</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/962780664924"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all group"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
                <span>WhatsApp</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/hatem-ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all group"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform shrink-0" />
                <span>LinkedIn</span>
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net/hatemsalah"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all group"
              >
                <Palette className="w-3.5 h-3.5 text-purple-400 group-hover:scale-110 transition-transform shrink-0" />
                <span>Behance</span>
              </a>

              {/* Hatem Academy */}
              <a
                href="https://hatemacademy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 lg:col-span-4 flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all group"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform shrink-0" />
                <span>{t('contact.hatemAcademy')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Links & Subfooter */}
        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 text-xs text-zinc-400 font-mono">
            <span className="text-white font-semibold">
              {isAr ? 'حاتم الخطيب' : 'Hatem Al-Khatib'}
            </span>
            <span className="hidden sm:inline">•</span>
            <span>
              {isAr ? 'مدير التكنولوجيا والذكاء الاصطناعي' : 'Technology & Artificial Intelligence Director'}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1 text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>{t('contact.basedIn')}</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <a
              href="https://hatemacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t('contact.hatemAcademy')}</span>
            </a>
          </div>

          <p className="text-xs font-mono text-zinc-500">
            {t('contact.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};
