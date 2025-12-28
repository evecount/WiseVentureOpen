'use server';
/**
 * @fileOverview Defines a Genkit flow for finding English words that match a given length, pattern, and constraints.
 *
 * - findConstrainedWords - A function that finds words based on constraints.
 * - FindConstrainedWordsInput - The input type for the findConstrainedWords function.
 * - FindConstrainedWordsOutput - The return type for the findConstrainedWords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConstraintSchema = z.object({
  index: z.number().describe('The 0-based index of the letter in the word.'),
  not: z.array(z.string()).describe('An array of letters that are NOT allowed at this index.'),
});

const RelationshipSchema = z.object({
    indexA: z.number().describe('The 0-based index of the first letter.'),
    indexB: z.number().describe('The 0-based index of the second letter, which must be the same as the first.'),
});

const FindConstrainedWordsInputSchema = z.object({
  length: z.number().describe('The length of the word to find.'),
  pattern: z
    .string()
    .describe(
      'A pattern for the word, using underscores for unknown letters (e.g., "H_A_Y").'
    ),
  constraints: z
    .array(ConstraintSchema)
    .describe('A list of negative constraints for specific letter positions.'),
  letterRelationships: z.array(RelationshipSchema).optional().describe('A list of relationships where letters at different indices must be the same.')
});
export type FindConstrainedWordsInput = z.infer<
  typeof FindConstrainedWordsInputSchema
>;

const FindConstrainedWordsOutputSchema = z.object({
  words: z.array(z.string()).describe('A list of matching English words.'),
});
export type FindConstrainedWordsOutput = z.infer<
  typeof FindConstrainedWordsOutputSchema
>;

export async function findConstrainedWords(
  input: FindConstrainedWordsInput
): Promise<FindConstrainedWordsOutput> {
  return findConstrainedWordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findConstrainedWordsPrompt',
  input: {schema: FindConstrainedWordsInputSchema},
  output: {schema: FindConstrainedWordsOutputSchema},
  prompt: `You are a dictionary expert and puzzle solver. Your task is to generate a list of real English words that would be found in a standard dictionary and that strictly adhere to a given set of rules.

Your output must NOT contain made-up words, proper nouns, abbreviations, or verb conjugations (like words ending in -ing, -ed, -s). Only include the base form of words.

Here are the rules for the words you need to find:
1.  **Length:** The word must be exactly {{length}} letters long.
2.  **Pattern:** The word must match the pattern "{{pattern}}". Underscores (_) are wildcards for any letter.
3.  **Letter Relationships:**
{{#if letterRelationships.length}}
{{#each letterRelationships}}
    - The letter at index {{indexA}} **must be identical** to the letter at index {{indexB}}.
{{/each}}
{{else}}
    - There are no letter relationships.
{{/if}}
4.  **Negative Constraints:**
{{#if constraints.length}}
{{#each constraints}}
    - The letter at index {{index}} **cannot** be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}
{{else}}
    - There are no negative constraints.
{{/if}}

Your Thought Process:
1.  First, analyze all the rules: the required length and the known letters from the pattern.
2.  Then, generate all possible letter combinations that satisfy the primary structural rules, especially the letter relationships where letters must be identical.
3.  Next, filter out any combinations that violate the negative constraints.
4.  From that filtered list of combinations, do a final check to include ONLY real, common English words that one would find in a standard dictionary.
5.  Return the final list of valid words.
`,
});


const findConstrainedWordsFlow = ai.defineFlow(
  {
    name: 'findConstrainedWordsFlow',
    inputSchema: FindConstrainedWordsInputSchema,
    outputSchema: FindConstrainedWordsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
