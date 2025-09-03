import { quizQuestions } from '../components/Quiz'; // This is not ideal, but avoids duplicating the questions array

type Answers = Record<string, number>;
type TFunction = (key: string, options?: Record<string, string | number>) => any;

/**
 * Generates a personalized marketing diagnosis based on pre-defined templates.
 * @param answers - An object where keys are question IDs and values are the index of the selected answer.
 * @param t - The translation function from i18next or a similar library.
 * @returns An HTML string containing the formatted diagnosis report.
 */
export const getTemplateDiagnosis = (answers: Answers, t: TFunction): string => {
  let report = t('quiz_diagnosis_intro');

  quizQuestions.forEach(question => {
    const questionId = question.id; // e.g., 'q1'
    const answerIndex = answers[questionId];

    if (typeof answerIndex === 'number') {
      const snippetsKey = `quiz_diagnosis_${questionId}`; // e.g., 'quiz_diagnosis_q1'
      const snippets = t(snippetsKey) as string[];
      
      if (snippets && snippets[answerIndex]) {
        report += snippets[answerIndex];
      }
    }
  });

  report += t('quiz_diagnosis_conclusion');

  return report;
};
