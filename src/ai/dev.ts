import { config } from 'dotenv';
config();

import '@/ai/flows/generate-markdown-plan-from-idea.ts';
import '@/ai/flows/refine-generated-plan.ts';