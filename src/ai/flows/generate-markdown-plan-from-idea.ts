'use server';
/**
 * @fileOverview A flow to generate a detailed Markdown-formatted plan from a brief project idea.
 *
 * - generateMarkdownPlanFromIdea - A function that generates a Markdown plan from a project idea.
 * - GenerateMarkdownPlanFromIdeaInput - The input type for the generateMarkdownPlanFromIdea function.
 * - GenerateMarkdownPlanFromIdeaOutput - The return type for the generateMarkdownPlanFromIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarkdownPlanFromIdeaInputSchema = z.object({
  projectIdea: z
    .string()
    .describe('A brief description of the project idea.'),
});
export type GenerateMarkdownPlanFromIdeaInput = z.infer<typeof GenerateMarkdownPlanFromIdeaInputSchema>;

const GenerateMarkdownPlanFromIdeaOutputSchema = z.object({
  markdownPlan: z.string().describe('A detailed Markdown-formatted plan for the project.'),
});
export type GenerateMarkdownPlanFromIdeaOutput = z.infer<typeof GenerateMarkdownPlanFromIdeaOutputSchema>;

export async function generateMarkdownPlanFromIdea(input: GenerateMarkdownPlanFromIdeaInput): Promise<GenerateMarkdownPlanFromIdeaOutput> {
  return generateMarkdownPlanFromIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarkdownPlanFromIdeaPrompt',
  input: {schema: GenerateMarkdownPlanFromIdeaInputSchema},
  output: {schema: GenerateMarkdownPlanFromIdeaOutputSchema},
  prompt: `You are an AI assistant designed to generate detailed Markdown project plans from a brief project idea.

  Based on the project idea provided, create a comprehensive project plan in Markdown format. Include sections such as:

  - Goals:  What are the primary objectives of the project?
  - Features:  List the key features of the project.
  - Timeline:  Provide an estimated timeline for completing the project, broken down into phases or milestones.
  - Resources:  Identify the resources needed (e.g., libraries, tools, APIs).
  - Tasks: List the tasks needed to implement the project

  Project Idea: {{{projectIdea}}}`,
});

const generateMarkdownPlanFromIdeaFlow = ai.defineFlow(
  {
    name: 'generateMarkdownPlanFromIdeaFlow',
    inputSchema: GenerateMarkdownPlanFromIdeaInputSchema,
    outputSchema: GenerateMarkdownPlanFromIdeaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
