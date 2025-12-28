'use server';
/**
 * @fileOverview A development file for registering Genkit flows.
 *
 * This file is used to register all the Genkit flows that are available in the application.
 * It is used by the Genkit development server to discover the flows.
 */

import '@/ai/flows/summarize-call-analytics.ts';
import '@/ai/flows/get-call-transcript-summary.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/generate-bot-response.ts';
import '@/ai/tools/calendar-tools.ts';
import '@/ai/flows/find-constrained-words.ts';
import '@/ai/flows/analyze-theme.ts';
import '@/ai/flows/solve-interlocking-words.ts';
import '@/ai/flows/solve-cypher-v1.ts';
