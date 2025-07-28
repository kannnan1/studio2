'use server';

/**
 * @fileOverview This file defines a Genkit flow for checking a user's policy document against a regulation.
 *
 * - checkPolicyAlignment - A function that accepts a policy text and a regulation text and returns an alignment analysis.
 * - CheckPolicyAlignmentInput - The input type for the checkPolicyAlignment function.
 * - CheckPolicyAlignmentOutput - The return type for the checkPolicyAlignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckPolicyAlignmentInputSchema = z.object({
  policyText: z.string().describe("The user's policy document text."),
  regulationText: z.string().describe('The full text of the regulation to compare against.'),
});
export type CheckPolicyAlignmentInput = z.infer<
  typeof CheckPolicyAlignmentInputSchema
>;

const CheckPolicyAlignmentOutputSchema = z.object({
  summary: z.string().describe('An overall summary of the policy alignment with the regulation.'),
  alignment: z.string().describe('A detailed breakdown of the areas where the policy aligns with the regulation.'),
  gaps: z.string().describe('A detailed breakdown of the potential gaps or areas where the policy does not align with the regulation.'),
});
export type CheckPolicyAlignmentOutput = z.infer<
  typeof CheckPolicyAlignmentOutputSchema
>;

export async function checkPolicyAlignment(
  input: CheckPolicyAlignmentInput
): Promise<CheckPolicyAlignmentOutput> {
  return checkPolicyAlignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkPolicyAlignmentPrompt',
  input: {schema: CheckPolicyAlignmentInputSchema},
  output: {schema: CheckPolicyAlignmentOutputSchema},
  prompt: `You are an expert compliance analyst. Your task is to compare a user's internal policy document against a specific financial regulation. Provide a detailed analysis of how well the policy aligns with the regulation.

  Your analysis must be structured into three sections:
  1.  **Summary:** A high-level overview of the alignment, mentioning the overall compliance posture.
  2.  **Alignment:** A point-by-point explanation of which parts of the policy successfully address the requirements of the regulation. Quote relevant sections from both the policy and regulation where applicable.
  3.  **Gaps:** A point-by-point explanation of any potential gaps, ambiguities, or areas where the policy falls short of the regulation's requirements. Be specific and suggest areas for improvement.

  Regulation Text:
  {{{regulationText}}}

  User's Policy Text:
  {{{policyText}}}
  `,
});

const checkPolicyAlignmentFlow = ai.defineFlow(
  {
    name: 'checkPolicyAlignmentFlow',
    inputSchema: CheckPolicyAlignmentInputSchema,
    outputSchema: CheckPolicyAlignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
