'use server';

/**
 * @fileOverview A flow that allows the user to edit a generated Markdown plan and regenerate a new plan incorporating the edits.
 *
 * - refineGeneratedPlan - A function that takes an original project idea and a user-edited Markdown plan, and regenerates a refined Markdown plan.
 * - RefineGeneratedPlanInput - The input type for the refineGeneratedPlan function.
 * - RefineGeneratedPlanOutput - The return type for the refineGeneratedPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineGeneratedPlanInputSchema = z.object({
  projectIdea: z
    .string()
    .describe('The original project idea provided by the user.'),
  editedPlan: z
    .string()
    .describe(
      'The user-edited Markdown plan that needs to be refined and improved.'
    ),
});
export type RefineGeneratedPlanInput = z.infer<typeof RefineGeneratedPlanInputSchema>;

const RefineGeneratedPlanOutputSchema = z.object({
  refinedPlan: z
    .string()
    .describe('The refined Markdown plan generated based on the user edits.'),
});
export type RefineGeneratedPlanOutput = z.infer<typeof RefineGeneratedPlanOutputSchema>;

export async function refineGeneratedPlan(
  input: RefineGeneratedPlanInput
): Promise<RefineGeneratedPlanOutput> {
  return refineGeneratedPlanFlow(input);
}

const refineGeneratedPlanPrompt = ai.definePrompt({
  name: 'refineGeneratedPlanPrompt',
  input: {schema: RefineGeneratedPlanInputSchema},
  output: {schema: RefineGeneratedPlanOutputSchema},
  prompt: `You are an AI assistant that helps refine project plans.

The user has provided an initial project idea and has edited a generated Markdown plan.
Your task is to refine the edited plan, incorporating the user's changes and improving the overall structure and clarity.

Original Project Idea: {{{projectIdea}}}

User-Edited Markdown Plan:
{{{editedPlan}}}

Refined Markdown Plan:`, //Crucially important - this is where the output is specified.
});

const refineGeneratedPlanFlow = ai.defineFlow(
  {
    name: 'refineGeneratedPlanFlow',
    inputSchema: RefineGeneratedPlanInputSchema,
    outputSchema: RefineGeneratedPlanOutputSchema,
  },
  async input => {
    const {output} = await refineGeneratedPlanPrompt(input);
    return output!;
  }
);
