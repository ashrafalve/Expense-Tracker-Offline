import { useState, useEffect } from 'react';
import type { Language } from '../utils/i18n';
import { getDefaultLanguage } from '../utils/i18n';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    if (saved && ['en', 'es', 'fr', 'de', 'hi', 'bn', 'ar', 'zh', 'ur', 'ja'].includes(saved)) {
      return saved as Language;
    }
    return getDefaultLanguage();
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    // Set HTML lang attribute for accessibility
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  return { language, changeLanguage };
};

