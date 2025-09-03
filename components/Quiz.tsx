import React, { useState, useCallback } from 'react';
import { Lead, QuizQuestion } from '../types';
import { getQuizDiagnosis } from '../services/geminiService';
import { getTemplateDiagnosis } from '../services/diagnosisService';
import LeadForm from './LeadForm';
import Button from './common/Button';
import Spinner from './common/Spinner';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';

// FIX: Export quizQuestions to allow it to be imported in other files.
export const quizQuestions: QuizQuestion[] = [
  { id: 'q1', questionKey: 'quiz_q1', optionsKey: 'quiz_q1_options' },
  { id: 'q2', questionKey: 'quiz_q2', optionsKey: 'quiz_q2_options' },
  { id: 'q3', questionKey: 'quiz_q3', optionsKey: 'quiz_q3_options' },
  { id: 'q4', questionKey: 'quiz_q4', optionsKey: 'quiz_q4_options' },
];

type AnalysisMode = 'ai' | 'template';

interface QuizProps {
    onLeadSubmit: (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => Promise<boolean>;
}

const Quiz: React.FC<QuizProps> = ({ onLeadSubmit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('ai');
  const { t, language } = useLanguage();

  const handleAnswer = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleFormSubmit = useCallback(async (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => {
    const success = await onLeadSubmit(lead, source);
    if (success) {
      setIsLoading(true);
      setError(null);
      setAnalysis(null);
      
      try {
        let result;
        if (analysisMode === 'ai') {
          // Reconstruct text answers for the AI prompt
          const textAnswers: Record<string, string> = {};
          quizQuestions.forEach(q => {
            const answerIndex = answers[q.id];
            const options = t(q.optionsKey) as string[];
            if (options && typeof answerIndex === 'number') {
              textAnswers[q.id] = options[answerIndex];
            }
          });
          result = await getQuizDiagnosis(textAnswers, language);
        } else {
          // Simulate a quick analysis for the template mode for better UX
          await new Promise(resolve => setTimeout(resolve, 1500));
          result = getTemplateDiagnosis(answers, t);
        }
        setAnalysis(result);
      } catch (err) {
        setError(t('quiz_error_analysis'));
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    return true; 
  }, [answers, onLeadSubmit, language, t, analysisMode]);

  const progress = quizQuestions.length > 0 ? ((currentQuestionIndex + 1) / quizQuestions.length) * 100 : 0;
  
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const questionText = currentQuestion ? t(currentQuestion.questionKey) as string : '';
  const questionOptions = currentQuestion ? t(currentQuestion.optionsKey) as string[] : [];

  if (analysis) {
    return (
        <Card title={t('quiz_analysis_title')} titleClass="text-2xl text-primary-light">
            <div className="prose prose-invert max-w-none text-neutral-300" dangerouslySetInnerHTML={{ __html: analysis }}></div>
             <Button onClick={() => { setAnalysis(null); setQuizCompleted(false); setCurrentQuestionIndex(0); setAnswers({});}} className="mt-6">
                {t('quiz_retake_button')}
            </Button>
        </Card>
    );
  }

  if (isLoading) {
      return (
        <Card>
            <div className="text-center py-10">
                <div className="flex justify-center">
                    <Spinner />
                </div>
                <h3 className="text-xl font-semibold mt-4 text-white">{t('quiz_loading_title')}</h3>
                <p className="text-neutral-400 mt-2">
                  {analysisMode === 'ai' ? t('quiz_loading_subtitle_ai') : t('quiz_loading_subtitle_template')}
                </p>
            </div>
        </Card>
      );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {!quizCompleted && currentQuestionIndex === 0 && !Object.keys(answers).length ? (
          <Card title={t('quiz_mode_title')} description={t('quiz_mode_description')}>
              <div className="flex items-center justify-center p-4 rounded-lg bg-background">
                  <span className={`px-4 py-2 text-sm font-semibold transition-colors duration-300 ${analysisMode === 'template' ? 'text-white' : 'text-neutral-500'}`}>{t('quiz_toggle_template')}</span>
                  <button
                      onClick={() => setAnalysisMode(analysisMode === 'ai' ? 'template' : 'ai')}
                      className={`relative inline-flex items-center h-8 w-16 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background ${analysisMode === 'ai' ? 'bg-primary' : 'bg-neutral-700'}`}
                  >
                      <span className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform duration-300 ${analysisMode === 'ai' ? 'translate-x-9' : 'translate-x-1'}`} />
                  </button>
                  <span className={`px-4 py-2 text-sm font-semibold transition-colors duration-300 ${analysisMode === 'ai' ? 'text-white' : 'text-neutral-500'}`}>{t('quiz_toggle_ai')}</span>
              </div>
          </Card>
      ) : null}

      {!quizCompleted ? (
        <Card className={currentQuestionIndex === 0 && !Object.keys(answers).length ? 'mt-8' : ''}>
           <div className="mb-4">
            <span className="text-sm font-semibold text-primary-light">{t('quiz_question_counter', { current: currentQuestionIndex + 1, total: quizQuestions.length })}</span>
            <div className="w-full bg-white/10 rounded-full h-2.5 mt-2">
              <div className="bg-secondary h-2.5 rounded-full shadow-neon-secondary" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-6">{questionText}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questionOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(currentQuestion.id, index)}
                className="w-full text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-primary hover:border-primary-light transition-all duration-200"
              >
                {option}
              </button>
            ))}
          </div>
        </Card>
      ) : (
        <LeadForm 
            source={`Marketing Quiz (${analysisMode === 'ai' ? 'AI' : 'Template'})`}
            onLeadSubmit={handleFormSubmit}
            title={analysisMode === 'ai' ? t('quiz_form_title_ai') : t('quiz_form_title_template')}
            description={t('quiz_form_description')}
            submitButtonText={t('quiz_form_cta')}
        />
      )}
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
    </div>
  );
};

export default Quiz;