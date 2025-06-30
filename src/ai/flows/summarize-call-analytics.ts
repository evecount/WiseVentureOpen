'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing call analytics.
 *
 * - summarizeCallAnalytics - A function that summarizes call analytics.
 * - SummarizeCallAnalyticsInput - The input type for the summarizeCallAnalytics function.
 * - SummarizeCallAnalyticsOutput - The return type for the summarizeCallAnalytics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCallAnalyticsInputSchema = z.object({
  callOutcomes: z
    .array(z.string())
    .describe('A list of call outcomes to summarize.'),
});
export type SummarizeCallAnalyticsInput = z.infer<typeof SummarizeCallAnalyticsInputSchema>;

const SummarizeCallAnalyticsOutputSchema = z.object({
  summary: z.string().describe('A summary of the call analytics.'),
});
export type SummarizeCallAnalyticsOutput = z.infer<typeof SummarizeCallAnalyticsOutputSchema>;

export async function summarizeCallAnalytics(
  input: SummarizeCallAnalyticsInput
): Promise<SummarizeCallAnalyticsOutput> {
  return summarizeCallAnalyticsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCallAnalyticsPrompt',
  input: {schema: SummarizeCallAnalyticsInputSchema},
  output: {schema: SummarizeCallAnalyticsOutputSchema},
  prompt: `You are an expert in call analytics and will be provided a list of call outcomes.

  Your job is to summarize the call outcomes and identify the most common outcomes, such as website referrals, escalations, or rejections, so that the voice bot's script and strategy can be improved.

  Here are the call outcomes: {{{callOutcomes}}}
  `,
});

const summarizeCallAnalyticsFlow = ai.defineFlow(
  {
    name: 'summarizeCallAnalyticsFlow',
    inputSchema: SummarizeCallAnalyticsInputSchema,
    outputSchema: SummarizeCallAnalyticsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
