
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY is not set. Using a placeholder. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY" });

function formatAnswersForPrompt(answers: Record<string, string>): string {
  return `
    - Primary Marketing Goal: ${answers.q1}
    - Monthly Marketing Budget: ${answers.q2}
    - Main Channel of Interest: ${answers.q3}
    - Current Method for Measuring Success: ${answers.q4}
  `;
}

export const getQuizDiagnosis = async (answers: Record<string, string>, language: Language): Promise<string> => {
  const model = 'gemini-2.5-flash';
  
  const formattedAnswers = formatAnswersForPrompt(answers);
  
  const languageMap: Record<Language, string> = {
    en: "English",
    es: "Spanish",
    pt: "Portuguese"
  };

  const prompt = `
    As a senior marketing strategist, analyze the following marketing quiz answers from a potential client. 
    Provide a brief, actionable, and personalized diagnosis in about 3-4 paragraphs.
    The response should be formatted as HTML for direct rendering. Use <h3> for headings and <p> for paragraphs.
    IMPORTANT: You MUST write your entire response in ${languageMap[language]}.

    Client's Answers:
    ${formattedAnswers}

    Your analysis should:
    1.  Acknowledge their primary goal and budget.
    2.  Suggest a starting strategy based on their channel of interest.
    3.  Recommend 1-2 key performance indicators (KPIs) they should track, based on their goal and measurement method.
    4.  End with a friendly call to action encouraging them to discuss this further.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not generate marketing analysis. The AI service may be temporarily unavailable.");
  }
};
