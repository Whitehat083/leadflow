import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Card from './common/Card';
import ContactForm from './ContactForm';
import EmailIcon from './icons/EmailIcon';
import PhoneIcon from './icons/PhoneIcon';

interface ContactPageProps {
  showToast: (message: string, type: 'success' | 'error') => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ showToast }) => {
  const { t } = useLanguage();
  const pageRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div ref={pageRef} className="fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
          {t('contact_title')}
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-neutral-300">
          {t('contact_subtitle')}
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
        {/* Left Side: Contact Info */}
        <div className="lg:col-span-2 space-y-8">
            <Card className="!p-6">
                <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 bg-primary/20 p-3 rounded-full">
                        <EmailIcon className="w-6 h-6 text-primary-light" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white">{t('contact_email_label')}</h3>
                        <a href="mailto:contato@leadpulse.com" className="text-neutral-300 hover:text-primary-light transition">contato@leadpulse.com</a>
                    </div>
                </div>
            </Card>
            <Card className="!p-6">
                 <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 bg-primary/20 p-3 rounded-full">
                        <PhoneIcon className="w-6 h-6 text-primary-light" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white">{t('contact_phone_label')}</h3>
                        <a href="tel:+5511999990000" className="text-neutral-300 hover:text-primary-light transition">+55 (11) 99999-0000</a>
                    </div>
                </div>
            </Card>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-3">
          <ContactForm showToast={showToast} />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
