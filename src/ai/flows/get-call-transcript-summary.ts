'use server';

/**
 * @fileOverview Summarizes a call transcript, extracting key topics and objections.
 *
 * - getCallTranscriptSummary - A function that summarizes the call transcript.
 * - GetCallTranscriptSummaryInput - The input type for the getCallTranscriptSummary function.
 * - GetCallTranscriptSummaryOutput - The return type for the getCallTranscriptSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetCallTranscriptSummaryInputSchema = z.object({
  transcript: z.string().describe('The full transcript of the call.'),
});
export type GetCallTranscriptSummaryInput = z.infer<
  typeof GetCallTranscriptSummaryInputSchema
>;

const GetCallTranscriptSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the call transcript.'),
  keyTopics: z
    .string()
    .describe('The key topics discussed during the call.'),
  objectionsRaised: z
    .string()
    .describe('Any objections raised by the prospect during the call.'),
  outcome: z
    .string()
    .describe('Overall outcome of the call, call to action, and next steps.'),
});
export type GetCallTranscriptSummaryOutput = z.infer<
  typeof GetCallTranscriptSummaryOutputSchema
>;

export async function getCallTranscriptSummary(
  input: GetCallTranscriptSummaryInput
): Promise<GetCallTranscriptSummaryOutput> {
  return getCallTranscriptSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCallTranscriptSummaryPrompt',
  input: {schema: GetCallTranscriptSummaryInputSchema},
  output: {schema: GetCallTranscriptSummaryOutputSchema},
  prompt: `You are an AI assistant that summarizes call transcripts for sales managers.

  Your goal is to provide a concise summary of the call, including key topics discussed,
  any objections raised by the prospect, and the overall outcome of the call including call to actions and next steps.

  Transcript: {{{transcript}}}
  `,
});

const getCallTranscriptSummaryFlow = ai.defineFlow(
  {
    name: 'getCallTranscriptSummaryFlow',
    inputSchema: GetCallTranscriptSummaryInputSchema,
    outputSchema: GetCallTranscriptSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
