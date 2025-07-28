import { config } from 'dotenv';
config();

import '@/ai/flows/answer-regulation-questions.ts';
import '@/ai/flows/summarize-regulation.ts';
import '@/ai/flows/answer-full-regulation-questions.ts';
import '@/ai/flows/check-policy-alignment.ts';
