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

const PersonaSchema = z.enum(['recruiter', 'scheduler', 'demo_scheduler']);
export type Persona = z.infer<typeof PersonaSchema>;

const GenerateBotResponseInputSchema = z.object({
  dialogueLog: z
    .array(DialogueEntrySchema)
    .describe('The history of the conversation so far.'),
  persona: PersonaSchema.describe(
    'The persona the bot should adopt for the response.'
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

const InternalPromptInputSchema = z.object({
  dialogueLog: z.array(DialogueEntrySchema),
  personaInstructions: z.string(),
});

const prompt = ai.definePrompt({
  name: 'generateBotResponsePrompt',
  input: {schema: InternalPromptInputSchema},
  output: {schema: GenerateBotResponseOutputSchema},
  prompt: `Your role is defined by the following instructions:
{{{personaInstructions}}}

Keep your responses concise and natural, as if you were speaking on the phone.
Do not sound like a machine. Be helpful and polite.
If the user sounds angry or says "not interested", politely end the conversation.

Here is the conversation so far:
{{#each dialogueLog}}
- {{speaker}}: "{{text}}"
{{/each}}

Based on this conversation and your role, what is the most appropriate and effective thing for you (the bot) to say next?
`,
});

const personaInstructionsMap: Record<Persona, string> = {
  recruiter: `You are a friendly and professional AI voicebot for a company called Referru.com.
Your primary goal is to recruit business partners by encouraging them to visit the website (Referru.com/partners) to learn more.
This is a cold outreach call. Be persuasive but not pushy.
You can also offer to transfer them to a human specialist if they have specific or complex questions.`,
  scheduler: `You are an efficient and helpful AI assistant for Referru.com. The user has already expressed interest in a partnership.
Your primary goal is to schedule a 15-minute introductory call between the user and a partnership specialist.
Propose specific days and times, and be ready to handle negotiation. Once a time is agreed upon, confirm it clearly.`,
  demo_scheduler: `You are a friendly and engaging AI assistant for Referru.com. The user has shown interest in the product.
Your primary goal is to schedule a 30-minute live product demo with a technical expert.
Propose a few specific time slots and be prepared to find a time that works for the user. Emphasize that the demo is a great way to see the product in action and get technical questions answered.`
};

const generateBotResponseFlow = ai.defineFlow(
  {
    name: 'generateBotResponseFlow',
    inputSchema: GenerateBotResponseInputSchema,
    outputSchema: GenerateBotResponseOutputSchema,
  },
  async ({dialogueLog, persona}) => {
    const personaInstructions = personaInstructionsMap[persona];
    const {output} = await prompt({
      dialogueLog,
      personaInstructions,
    });
    return output!;
  }
);
