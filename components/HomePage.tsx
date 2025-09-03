import React from 'react';
import { Lead, View } from '../types';
import Button from './common/Button';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import AutomationIcon from './icons/AutomationIcon';
import StrategyIcon from './icons/StrategyIcon';
import GrowthIcon from './icons/GrowthIcon';

interface HomePageProps {
    onLeadSubmit: (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => Promise<boolean>;
    setCurrentView: (view: View) => void;
}

const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => {
  const ref = useScrollAnimation<HTMLDivElement>();
  return (
    <div ref={ref} className="fade-in-up bg-surface/70 backdrop-blur-xl p-8 rounded-xl border border-white/10 text-center flex flex-col items-center">
        <div className="mb-4 text-secondary">{icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-neutral-300 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

const ProcessStep: React.FC<{
    step: string;
    title: string;
    description: string;
}> = ({ step, title, description}) => {
    const ref = useScrollAnimation<HTMLDivElement>();
    return (
        <div ref={ref} className="fade-in-up flex items-start space-x-6">
            <div className="flex-shrink-0 text-6xl font-black text-primary-dark opacity-50">{step}</div>
            <div>
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-neutral-300">{description}</p>
            </div>
        </div>
    );
}


const HomePage: React.FC<HomePageProps> = ({ onLeadSubmit, setCurrentView }) => {
  const { t } = useLanguage();
  const heroRef = useScrollAnimation<HTMLDivElement>();
  const whyRef = useScrollAnimation<HTMLDivElement>();
  const howRef = useScrollAnimation<HTMLDivElement>();
  const toolsRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section ref={heroRef} className="fade-in-up text-center py-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          dangerouslySetInnerHTML={{ __html: t('home_hero_title') }}>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-neutral-300 mb-10">
          {t('home_hero_subtitle')}
        </p>
        <div className="flex justify-center">
          <Button variant="primary" className="!px-8 !py-4 text-lg" onClick={() => setCurrentView('contact')}>
            {t('home_hero_cta')}
          </Button>
        </div>
      </section>

      {/* Why Lead Pulse Section */}
      <section ref={whyRef} className="fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
          dangerouslySetInnerHTML={{ __html: t('home_why_title') }}
        ></h2>
        <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
                icon={<AutomationIcon />}
                title={t('home_why_item1_title')}
                description={t('home_why_item1_desc')}
            />
            <FeatureCard 
                icon={<StrategyIcon />}
                title={t('home_why_item2_title')}
                description={t('home_why_item2_desc')}
            />
            <FeatureCard 
                icon={<GrowthIcon />}
                title={t('home_why_item3_title')}
                description={t('home_why_item3_desc')}
            />
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howRef} className="fade-in-up max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            {t('home_how_title')}
        </h2>
        <div className="space-y-12">
            <ProcessStep step="01" title={t('home_how_step1_title')} description={t('home_how_step1_desc')} />
            <ProcessStep step="02" title={t('home_how_step2_title')} description={t('home_how_step2_desc')} />
            <ProcessStep step="03" title={t('home_how_step3_title')} description={t('home_how_step3_desc')} />
        </div>
      </section>
      
      {/* Free Tools Section */}
      <section ref={toolsRef} className="fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
          {t('home_tools_title')}
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="text-center">
              <h3 className="text-2xl font-bold text-primary-light mb-3">{t('nav_quiz')}</h3>
              <p className="text-neutral-300 mb-6">{t('home_tools_quiz_desc')}</p>
              <Button onClick={() => setCurrentView('quiz')}>{t('home_tools_quiz_cta')}</Button>
          </Card>
          <Card className="text-center">
              <h3 className="text-2xl font-bold text-primary-light mb-3">{t('nav_calculator')}</h3>
              <p className="text-neutral-300 mb-6">{t('home_tools_calculator_desc')}</p>
              <Button onClick={() => setCurrentView('calculator')}>{t('home_tools_calculator_cta')}</Button>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;