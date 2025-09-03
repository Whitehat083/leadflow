import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
];

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  const selectedLanguage = languages.find(l => l.code === language);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        className="flex items-center space-x-2 px-3 py-2 border border-white/20 bg-white/5 rounded-md text-sm font-medium text-neutral-200 hover:bg-white/10"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span>{selectedLanguage?.flag}</span>
        <span className="hidden sm:inline">{selectedLanguage?.name}</span>
        <svg className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-40 bg-surface backdrop-blur-xl rounded-md shadow-lg z-50 border border-white/10"
          role="menu"
        >
          <ul className="py-1">
            {languages.map(lang => (
              <li key={lang.code}>
                <button
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-neutral-200 hover:bg-white/10"
                  role="menuitem"
                >
                  <span className="mr-3" aria-hidden="true">{lang.flag}</span>
                  {lang.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;