
import React, { createContext, useState, useCallback, useMemo, useContext, ReactNode } from 'react';
import { translations } from '../translations';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, options?: Record<string, string | number>) => any;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((key: string, options?: Record<string, string | number>): any => {
    // Fallback logic: current lang -> english -> key
    const translation = translations[language]?.[key] ?? translations['en']?.[key] ?? key;

    if (typeof translation === 'string' && options) {
      let interpolated = translation;
      Object.keys(options).forEach(optionKey => {
        interpolated = interpolated.replace(`{{${optionKey}}}`, String(options[optionKey]));
      });
      return interpolated;
    }
    
    return translation;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t
  }), [language, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
