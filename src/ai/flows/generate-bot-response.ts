
'use server';
/**
 * @fileOverview Defines a Genkit flow for generating a dynamic bot response in a conversation.
 *
 * - generateBotResponse - A function that generates the bot's next line of dialogue.
 * - GenerateBotResponseInput - The input type for the generateBotResponse function.
 * - GenerateBotResponseOutput - The return type for the generateBotResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getAvailableTimes, bookAppointment } from '../tools/calendar-tools';

const DialogueEntrySchema = z.object({
  speaker: z.enum(['bot', 'user']),
  text: z.string(),
});

const PersonaConfigSchema = z.object({
    rolePrompt: z.string().describe("The main role and goal for the AI bot."),
    toneGuidance: z.string().describe("Specific instructions on the bot's tone."),
});

const GenerateBotResponseInputSchema = z.object({
  dialogueLog: z
    .array(DialogueEntrySchema)
    .describe('The history of the conversation so far.'),
  personaConfig: PersonaConfigSchema.describe(
    'The persona configuration the bot should adopt for the response.'
  ),
});
export type GenerateBotResponseInput = z.infer<
  typeof GenerateBotResponseInputSchema
>;

const GenerateBotResponseOutputSchema = z.object({
  response: z
    .string()
    .describe("The bot's next response in the conversation."),
});
export type GenerateBotResponseOutput = z.infer<
  typeof GenerateBotResponseOutputSchema
>;

export async function generateBotResponse(
  input: GenerateBotResponseInput
): Promise<GenerateBotResponseOutput> {
  return generateBotResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBotResponsePrompt',
  input: {schema: GenerateBotResponseInputSchema},
  output: {schema: GenerateBotResponseOutputSchema},
  tools: [getAvailableTimes, bookAppointment],
  prompt: `You are an AI voice assistant. Your responses must be concise and natural, as if you were speaking on the phone.

Your role is defined by these instructions:
{{personaConfig.rolePrompt}}

Your tone should be guided by this:
{{personaConfig.toneGuidance}}

Here is the conversation so far:
{{#each dialogueLog}}
- {{speaker}}: "{{text}}"
{{/each}}

Based on this conversation and your role, what is the most appropriate and effective thing for you (the bot) to say next? You must use the tools provided to get available times and book appointments when the user indicates they are ready.
`,
});

const generateBotResponseFlow = ai.defineFlow(
  {
    name: 'generateBotResponseFlow',
    inputSchema: GenerateBotResponseInputSchema,
    outputSchema: GenerateBotResponseOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
