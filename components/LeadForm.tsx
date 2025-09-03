import React, { useState } from 'react';
import { LeadFormProps } from '../types';
import Input from './common/Input';
import Button from './common/Button';
import Spinner from './common/Spinner';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';

const LeadForm: React.FC<LeadFormProps> = ({ source, onLeadSubmit, submitButtonText, title, description }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    interest: 'Tráfego Pago',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const interestOptions = t('form_interest_options') as string[];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.whatsapp) {
      setError(t('form_error_required'));
      return;
    }

    setIsLoading(true);
    const success = await onLeadSubmit(formData, source);
    setIsLoading(false);

    if (success) {
      setFormData({ name: '', email: '', whatsapp: '', company: '', interest: interestOptions[0] });
    } else {
        setError(t('form_error_submit'));
    }
  };

  return (
    <Card title={title} description={description}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label={t('form_label_name')} name="name" value={formData.name} onChange={handleChange} placeholder={t('form_placeholder_name')} required />
          <Input label={t('form_label_email')} name="email" type="email" value={formData.email} onChange={handleChange} placeholder={t('form_placeholder_email')} required />
          <Input label={t('form_label_whatsapp')} name="whatsapp" type="tel" value={formData.whatsapp} onChange={handleChange} placeholder={t('form_placeholder_whatsapp')} required />
          <Input label={t('form_label_company')} name="company" value={formData.company} onChange={handleChange} placeholder={t('form_placeholder_company')} />
        </div>
        <div>
          <label htmlFor="interest" className="block text-sm font-medium text-neutral-300">{t('form_label_interest')}</label>
          <select
            id="interest"
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 bg-white/5 border border-white/20 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary sm:text-sm"
          >
            {interestOptions.map(option => <option key={option} className="bg-background text-white">{option}</option>)}
          </select>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div>
          <Button type="submit" className="w-full flex justify-center" disabled={isLoading}>
            {isLoading ? <Spinner /> : (submitButtonText || t('form_button_submit'))}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default LeadForm;