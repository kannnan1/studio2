'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering user questions about the full text of a regulation.
 *
 * - answerFullRegulationQuestions - A function that accepts a user question and the full regulation text and returns an answer.
 * - AnswerFullRegulationQuestionsInput - The input type for the answerFullRegulationQuestions function.
 * - AnswerFullRegulationQuestionsOutput - The return type for the answerFullRegulationQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerFullRegulationQuestionsInputSchema = z.object({
  question: z.string().describe('The user question about the regulation.'),
  regulationText: z.string().describe('The full text of the regulation to answer the question from.'),
});
export type AnswerFullRegulationQuestionsInput = z.infer<
  typeof AnswerFullRegulationQuestionsInputSchema
>;

const AnswerFullRegulationQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type AnswerFullRegulationQuestionsOutput = z.infer<
  typeof AnswerFullRegulationQuestionsOutputSchema
>;

export async function answerFullRegulationQuestions(
  input: AnswerFullRegulationQuestionsInput
): Promise<AnswerFullRegulationQuestionsOutput> {
  return answerFullRegulationQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerFullRegulationQuestionsPrompt',
  input: {schema: AnswerFullRegulationQuestionsInputSchema},
  output: {schema: AnswerFullRegulationQuestionsOutputSchema},
  prompt: `You are an expert in regulations, skilled at providing clear and concise answers to user questions based on the provided full text of a regulation. Your answers should be based solely on the provided text.

  Regulation Text: {{{regulationText}}}

  Question: {{{question}}}

  Answer:`,
});

const answerFullRegulationQuestionsFlow = ai.defineFlow(
  {
    name: 'answerFullRegulationQuestionsFlow',
    inputSchema: AnswerFullRegulationQuestionsInputSchema,
    outputSchema: AnswerFullRegulationQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
