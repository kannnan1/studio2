'use server';

import {
  answerFullRegulationQuestions,
  type AnswerFullRegulationQuestionsOutput,
} from '@/ai/flows/answer-full-regulation-questions';

export async function askQuestion(
  question: string,
  regulationText: string
): Promise<
  { answer: string; error?: null } | { error: string; answer?: null }
> {
  if (!question || !regulationText) {
    return { error: 'Missing question or regulation text.' };
  }

  try {
    const result: AnswerFullRegulationQuestionsOutput =
      await answerFullRegulationQuestions({ question, regulationText });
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
