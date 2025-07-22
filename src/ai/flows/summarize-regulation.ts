'use server';

/**
 * @fileOverview Summarizes a regulation, highlighting key takeaways and action items for banks and financial institutions.
 *
 * - summarizeRegulation - A function that summarizes a regulation.
 * - SummarizeRegulationInput - The input type for the summarizeRegulation function.
 * - SummarizeRegulationOutput - The return type for the summarizeRegulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRegulationInputSchema = z.object({
  regulationText: z.string().describe('The text content of the regulation to be summarized.'),
});
export type SummarizeRegulationInput = z.infer<typeof SummarizeRegulationInputSchema>;

const SummarizeRegulationOutputSchema = z.object({
  summary: z.string().describe('A summary of the regulation.'),
  keyTakeaways: z.string().describe('Key takeaways from the regulation.'),
  actionItems: z.string().describe('Action items for banks and financial institutions.'),
  bankFIRelevance: z.string().describe('Implications and relevant considerations for banks and financial institutions.'),
});
export type SummarizeRegulationOutput = z.infer<typeof SummarizeRegulationOutputSchema>;

export async function summarizeRegulation(input: SummarizeRegulationInput): Promise<SummarizeRegulationOutput> {
  return summarizeRegulationFlow(input);
}

const summarizeRegulationPrompt = ai.definePrompt({
  name: 'summarizeRegulationPrompt',
  input: {schema: SummarizeRegulationInputSchema},
  output: {schema: SummarizeRegulationOutputSchema},
  prompt: `You are an expert in financial regulations. Summarize the following regulation, highlighting key takeaways, action items for banks and financial institutions (FIs), and a section on implications and relevant considerations for banks and FIs. The summary should be concise and informative.

Regulation Text: {{{regulationText}}}

Summary:
Key Takeaways:
Action Items for Banks/FIs:
Bank/FI Relevance: `,
});

const summarizeRegulationFlow = ai.defineFlow(
  {
    name: 'summarizeRegulationFlow',
    inputSchema: SummarizeRegulationInputSchema,
    outputSchema: SummarizeRegulationOutputSchema,
  },
  async input => {
    const {output} = await summarizeRegulationPrompt(input);
    return output!;
  }
);
