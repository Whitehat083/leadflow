import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-transparent border-t border-white/10">
      <div className="container mx-auto px-4 py-6 text-center text-neutral-400">
        <p>&copy; {new Date().getFullYear()} Lead Pulse. {t('footer_text')}</p>
      </div>
    </footer>
  );
};

export default Footer;