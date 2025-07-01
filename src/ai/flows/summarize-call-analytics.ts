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
  callData: z
    .array(
      z.object({
        outcome: z.string(),
        transcript: z.string(),
      })
    )
    .describe('A list of call data objects to summarize.'),
});
export type SummarizeCallAnalyticsInput = z.infer<
  typeof SummarizeCallAnalyticsInputSchema
>;

const SummarizeCallAnalyticsOutputSchema = z.object({
  summary: z.string().describe('A summary of the call analytics.'),
});
export type SummarizeCallAnalyticsOutput = z.infer<
  typeof SummarizeCallAnalyticsOutputSchema
>;

export async function summarizeCallAnalytics(
  input: SummarizeCallAnalyticsInput
): Promise<SummarizeCallAnalyticsOutput> {
  return summarizeCallAnalyticsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCallAnalyticsPrompt',
  input: {schema: SummarizeCallAnalyticsInputSchema},
  output: {schema: SummarizeCallAnalyticsOutputSchema},
  prompt: `You are an expert in call analytics and will be provided a list of recent calls, including their outcomes and transcript snippets.

  Your job is to synthesize this information to provide a high-level summary. Identify emerging trends, common customer questions or objections, and reasons for successful or unsuccessful outcomes. The goal is to provide actionable insights to improve the voice bot's script and strategy.

  Here is the recent call data:
  {{#each callData}}
  - Call Outcome: {{outcome}}
    Transcript Snippet: "{{transcript}}"
  ---
  {{/each}}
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
