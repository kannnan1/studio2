'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering user questions about regulations.
 *
 * - answerRegulationQuestions - A function that accepts a regulation question and returns an answer.
 * - AnswerRegulationQuestionsInput - The input type for the answerRegulationQuestions function.
 * - AnswerRegulationQuestionsOutput - The return type for the answerRegulationQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerRegulationQuestionsInputSchema = z.object({
  question: z.string().describe('The user question about the regulation.'),
  regulationSummary: z.string().describe('Summary of the regulation to answer question from.'),
});
export type AnswerRegulationQuestionsInput = z.infer<
  typeof AnswerRegulationQuestionsInputSchema
>;

const AnswerRegulationQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type AnswerRegulationQuestionsOutput = z.infer<
  typeof AnswerRegulationQuestionsOutputSchema
>;

export async function answerRegulationQuestions(
  input: AnswerRegulationQuestionsInput
): Promise<AnswerRegulationQuestionsOutput> {
  return answerRegulationQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerRegulationQuestionsPrompt',
  input: {schema: AnswerRegulationQuestionsInputSchema},
  output: {schema: AnswerRegulationQuestionsOutputSchema},
  prompt: `You are an expert in regulations, skilled at providing clear and concise answers to user questions based on provided regulation summaries.

  Regulation Summary: {{{regulationSummary}}}

  Question: {{{question}}}

  Answer:`,
});

const answerRegulationQuestionsFlow = ai.defineFlow(
  {
    name: 'answerRegulationQuestionsFlow',
    inputSchema: AnswerRegulationQuestionsInputSchema,
    outputSchema: AnswerRegulationQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
