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
  prompt: `You are a dictionary expert and word pattern solver. Your task is to generate a list of real English words that strictly adhere to all of the following rules. Your output must NOT contain made-up words, proper nouns, abbreviations, or any verb conjugations (like words ending in -ing, -ed, -s).

Here are the rules:
1.  **Length:** The word must be exactly {{length}} letters long.
2.  **Pattern:** The word must match the pattern "{{pattern}}". Underscores (_) are wildcards for any letter.
3.  **Letter Relationships:** The letters at the specified positions must be identical.
{{#if letterRelationships}}
{{#each letterRelationships}}
    - The letter at index {{indexA}} **must be identical** to the letter at index {{indexB}}.
{{/each}}
{{/if}}
4.  **Distinct Letters Rule:** For a 10-letter word, the letters at the 2nd, 3rd, 5th, 7th, 8th, and 9th positions (0-based indices 1, 2, 4, 6, 7, 8) must all be distinct from each other. A word like "METTLESOME" fits this rule because the letters E(2), T(3), L(5), S(7), O(8), and M(9) are all different.
5.  **Negative Constraints:**
{{#if constraints}}
{{#each constraints}}
    - The letter at index {{index}} **cannot** be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}
{{else}}
    - There are no negative constraints.
{{/if}}

Before providing the final list, think step-by-step. For each potential word, mentally create a validation table like this example for "METTLESOME":

| Word       | Pattern Check (L3=L4 and L2=L10) | Distinct Set (L2, L3, L5, L7, L8, L9) | Valid? |
|------------|----------------------------------|---------------------------------------|--------|
| METTLESOME | T-T (3/4) and E-E (2/10)         | {E, T, L, S, O, M}                    | Yes    |

Provide ONLY the final list of valid English words that satisfy all of these rules.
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
