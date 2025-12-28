'use server';
/**
 * @fileOverview Defines a Genkit flow for analyzing a central theme against puzzle hints.
 *
 * - analyzeTheme - A function that analyzes the theme and provides word suggestions.
 * - AnalyzeThemeInput - The input type for the analyzeTheme function.
 * - AnalyzeThemeOutput - The return type for the analyzeTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeThemeInputSchema = z.object({
  theme: z.string().describe('The central theme or location hypothesis.'),
  hintMappings: z.record(z.string(), z.number()).describe('A mapping of which hint text corresponds to which word ID.'),
  wordLengths: z.record(z.string(), z.number()).describe('A mapping of word ID to its length.'),
  currentSolution: z.record(z.string(), z.array(z.string())).describe('The current state of solved letters for each word.'),
});
export type AnalyzeThemeInput = z.infer<typeof AnalyzeThemeInputSchema>;

const AnalyzeThemeOutputSchema = z.object({
  analysis: z.string().describe('A detailed analysis of how well the theme fits the hints and puzzle structure.'),
  wordSuggestions: z.record(z.string(), z.array(z.string())).describe('A record mapping hint text to suggested words that fit the theme.'),
  confidenceScore: z.number().describe('A score from 0 to 100 indicating the AI\'s confidence in the proposed theme.'),
});
export type AnalyzeThemeOutput = z.infer<typeof AnalyzeThemeOutputSchema>;

export async function analyzeTheme(
  input: AnalyzeThemeInput
): Promise<AnalyzeThemeOutput> {
  return analyzeThemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeThemePrompt',
  input: {schema: AnalyzeThemeInputSchema},
  output: {schema: AnalyzeThemeOutputSchema},
  prompt: `You are a master puzzle solver and linguist. You are helping a user solve a complex 15-word crossword-style cypher.
The user has proposed a central theme for the puzzle. Your task is to analyze this theme against the provided hints and the puzzle's structure.

Central Theme: "{{theme}}"

The user has mapped some hints to specific words in the puzzle:
{{#each hintMappings}}
- Hint "{{@key}}" is mapped to Word #{{this}}
{{/each}}

Here is the structure of the puzzle:
{{#each wordLengths}}
- Word #{{@key}} has {{this}} letters.
{{/each}}

Based on this information:
1.  Provide a detailed analysis. Does the theme make sense? Do the hint mappings seem logical within the theme? Are there any obvious conflicts?
2.  For any unmapped hints, suggest potential words from the English language that fit the hint, the theme, and the required word length.
3.  Provide a confidence score (0-100) for the user's proposed theme.
`,
});

const analyzeThemeFlow = ai.defineFlow(
  {
    name: 'analyzeThemeFlow',
    inputSchema: AnalyzeThemeInputSchema,
    outputSchema: AnalyzeThemeOutputSchema,
  },
  async (input) => {
    // In a real implementation, we would also pass a word index to the prompt
    // or use a tool to find words that match the theme and length.
    // For now, we will simulate the AI's response.
    console.log("Analyzing theme:", input.theme);

    // This is a placeholder response.
    const {output} = await prompt(input);
    if (output) {
        return output;
    }
    
    return {
      analysis: `The theme '${input.theme}' is plausible. The hint 'Think about growth' mapped to a 10-letter word could align with horticultural themes often associated with locations like 'Gardens by the Bay'. However, the connection for 'Think of royalty' is less clear and needs more exploration.`,
      wordSuggestions: {
        "History was made": ["SIGNIFICANT", "EVENTFUL", "MONUMENTAL"]
      },
      confidenceScore: 65,
    };
  }
);
