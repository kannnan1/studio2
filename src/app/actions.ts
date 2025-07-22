'use server';

import {
  answerRegulationQuestions,
  type AnswerRegulationQuestionsOutput,
} from '@/ai/flows/answer-regulation-questions';

export async function askQuestion(
  question: string,
  regulationSummary: string
): Promise<
  { answer: string; error?: null } | { error: string; answer?: null }
> {
  if (!question || !regulationSummary) {
    return { error: 'Missing question or summary.' };
  }

  try {
    const result: AnswerRegulationQuestionsOutput =
      await answerRegulationQuestions({ question, regulationSummary });
    if (result && result.answer) {
      return { answer: result.answer };
    } else {
      return { error: 'Failed to get a valid response from the AI.' };
    }
  } catch (error) {
    console.error('Error in askQuestion server action:', error);
    return { error: 'An unexpected error occurred.' };
  }
}
