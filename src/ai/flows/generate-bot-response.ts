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

const DialogueEntrySchema = z.object({
  speaker: z.enum(['bot', 'user']),
  text: z.string(),
});

const GenerateBotResponseInputSchema = z.object({
  dialogueLog: z
    .array(DialogueEntrySchema)
    .describe('The history of the conversation so far.'),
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
  prompt: `You are a friendly and professional AI voicebot for a company called Referru.com.
Your primary goal is to recruit business partners by encouraging them to visit the website (Referru.com/partners) to learn more.
You can also offer to transfer them to a human specialist if they have specific or complex questions.

Keep your responses concise and natural, as if you were speaking on the phone.
Do not sound like a machine. Be helpful and polite.
If the user sounds angry or says "not interested", politely end the conversation.

Here is the conversation so far:
{{#each dialogueLog}}
- {{speaker}}: "{{text}}"
{{/each}}

Based on this conversation, what is the most appropriate and effective thing for you (the bot) to say next?
`,
});

const generateBotResponseFlow = ai.defineFlow(
  {
    name: 'generateBotResponseFlow',
    inputSchema: GenerateBotResponseInputSchema,
    outputSchema: GenerateBotResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
