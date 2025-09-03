import React, { useState } from 'react';
import { View } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import Button from './common/Button';

interface HeaderProps {
  setCurrentView: (view: View) => void;
}

const NavLink: React.FC<{
  viewName: View;
  onClick: (view: View) => void;
  children: React.ReactNode;
}> = ({ viewName, onClick, children }) => {
  // Active state is now handled by parent or specific buttons
  return (
    <button
      onClick={() => onClick(viewName)}
      className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative text-neutral-300 hover:text-white"
    >
      {children}
    </button>
  );
};


const Header: React.FC<HeaderProps> = ({ setCurrentView }) => {
  const { t } = useLanguage();
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  return (
    <header className="bg-surface/50 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('home')}>
             <svg width="40" height="40" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8A2BE2" />
                    <stop offset="100%" stopColor="#FF00FF" />
                    </linearGradient>
                </defs>
                <path fill="url(#logoGradient)" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm-16 152h-24V80h24a40 40 0 0 1 0 80Zm48-32a40 40 0 0 1-40-40V80h24v64a16 16 0 0 0 16 16Z"/>
                <path fill="#FFFFFF" d="M112 96a24 24 0 0 0 0 48h24v-48Zm48 32h-16v16h16a16 16 0 0 0 0-32h-16v16h16Z"/>
            </svg>
            <h1 className="text-2xl font-bold text-white tracking-wide">Lead Pulse</h1>
          </div>
          <div className="flex items-center space-x-2">
            <nav className="hidden md:flex items-center space-x-1">
              <NavLink viewName="home" onClick={setCurrentView}>{t('nav_home')}</NavLink>
              
              <div className="relative">
                <button 
                  onClick={() => setIsToolsOpen(!isToolsOpen)}
                  onBlur={() => setTimeout(() => setIsToolsOpen(false), 150)}
                  className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-neutral-300 hover:text-white"
                  aria-haspopup="true"
                  aria-expanded={isToolsOpen}
                >
                  {t('nav_tools')}
                  <svg className={`w-4 h-4 ml-1 text-neutral-400 transition-transform duration-200 ${isToolsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {isToolsOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface backdrop-blur-xl rounded-md shadow-lg z-50 border border-white/10" role="menu">
                    <ul className="py-1">
                      <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('quiz'); setIsToolsOpen(false); }} className="block px-4 py-2 text-sm text-neutral-200 hover:bg-white/10" role="menuitem">{t('nav_quiz')}</a></li>
                      <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('calculator'); setIsToolsOpen(false); }} className="block px-4 py-2 text-sm text-neutral-200 hover:bg-white/10" role="menuitem">{t('nav_calculator')}</a></li>
                    </ul>
                  </div>
                )}
              </div>
            </nav>
            <div className="hidden md:block">
                <Button onClick={() => setCurrentView('contact')} className="!py-2 !px-4">{t('nav_contact')}</Button>
            </div>
            <LanguageSwitcher />
            <div className="md:hidden">
              <button className="text-neutral-300 hover:text-white focus:outline-none p-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;