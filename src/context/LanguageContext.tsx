'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import enDictionary from '../../messages/en.json';
import arDictionary from '../../messages/ar.json';

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: Direction;
  t: (keyPath: string) => string;
}

const dictionaries: Record<Locale, Record<string, any>> = {
  en: enDictionary,
  ar: arDictionary,
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    // Check saved cookie or localStorage
    const savedLocale = (localStorage.getItem('locale') as Locale) || 
      (document.cookie.split('; ').find(row => row.startsWith('NEXT_LOCALE='))?.split('=')[1] as Locale);

    if (savedLocale === 'ar' || savedLocale === 'en') {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
  };

  const dir: Direction = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  // Nested translation helper: t('hero.title')
  const t = (keyPath: string): string => {
    const keys = keyPath.split('.');
    let current: any = dictionaries[locale] || dictionaries.en;
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        // Fallback to English dictionary if key missing in target locale
        let fallback: any = dictionaries.en;
        for (const fKey of keys) {
          if (fallback && typeof fallback === 'object' && fKey in fallback) {
            fallback = fallback[fKey];
          } else {
            return keyPath;
          }
        }
        return typeof fallback === 'string' ? fallback : keyPath;
      }
    }
    
    return typeof current === 'string' ? current : keyPath;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
