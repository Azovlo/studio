'use server';

import { z } from 'zod';
import { generateMarkdownPlanFromIdea } from '@/ai/flows/generate-markdown-plan-from-idea';

export interface ActionState {
  markdown: string | null;
  error: string | null;
  key: number;
}

const schema = z.object({
  projectIdea: z.string().min(10, { message: 'Please provide a more detailed project idea (at least 10 characters).' }),
});

export async function generatePlanAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const validatedFields = schema.safeParse({
    projectIdea: formData.get('projectIdea'),
  });

  if (!validatedFields.success) {
    return {
      markdown: null,
      error: validatedFields.error.flatten().fieldErrors.projectIdea?.join(', ') ?? 'Invalid input.',
      key: Math.random(),
    };
  }

  try {
    const result = await generateMarkdownPlanFromIdea({
      projectIdea: validatedFields.data.projectIdea,
    });
    
    if (!result || !result.markdownPlan) {
        return { 
            markdown: null, 
            error: 'Failed to generate a plan. The AI returned an empty response.',
            key: Math.random(),
        };
    }

    return { 
        markdown: result.markdownPlan, 
        error: null,
        key: Math.random(),
    };
  } catch (e) {
    console.error(e);
    return { 
        markdown: null, 
        error: 'An unexpected error occurred while generating the plan. Please try again.',
        key: Math.random(),
    };
  }
}
