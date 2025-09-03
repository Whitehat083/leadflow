
export interface Lead {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  interest: string;
  source: string;
  createdAt: Date;
}

export type View = 'home' | 'quiz' | 'calculator' | 'admin' | 'contact';

export type Language = 'en' | 'es' | 'pt';

export interface QuizQuestion {
  id: string;
  questionKey: string;
  optionsKey: string;
}

export interface LeadFormProps {
    source: string;
    onLeadSubmit: (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => Promise<boolean>;
    submitButtonText?: string;
    title?: string;
    description?: string;
}

export interface IconProps {
  className?: string;
}