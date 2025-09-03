import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Card from './common/Card';
import Input from './common/Input';
import Button from './common/Button';
import Spinner from './common/Spinner';

// DEVELOPER NOTE: 
// To make this form work, create a form on https://formspree.io/
// and replace the URL below with your own Formspree endpoint.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_UNIQUE_FORM_ID";

interface ContactFormProps {
  showToast: (message: string, type: 'success' | 'error') => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ showToast }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        showToast(t('contact_submit_success'), 'success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus('error');
      showToast(t('contact_submit_error'), 'error');
    }
  };

  return (
    <Card title={t('contact_form_title')} description={t('contact_form_subtitle')}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input 
            label={t('form_label_name')} 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder={t('form_placeholder_name')} 
            required 
        />
        <Input 
            label={t('form_label_email')} 
            name="email" 
            type="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder={t('form_placeholder_email')} 
            required 
        />
        <div>
            <label htmlFor="message" className="block text-sm font-medium text-neutral-300">
                {t('contact_form_message_label')}
            </label>
            <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder={t('contact_form_message_placeholder')}
                required
                className="mt-1 block w-full px-3 py-2 bg-white/5 border border-white/20 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary sm:text-sm"
            />
        </div>
        <div>
          <Button type="submit" className="w-full flex justify-center" disabled={status === 'loading'}>
            {status === 'loading' ? <Spinner /> : t('form_button_submit')}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ContactForm;
