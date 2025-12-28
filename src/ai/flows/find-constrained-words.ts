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
  prompt: `You are an English vocabulary expert. Your task is to generate a list of valid English words that strictly adhere to a given set of rules.

**Your Thought Process:**
1.  First, consider all possible letter combinations that match the length, pattern, and all constraints (the "alphabet soup").
2.  Second, from that complete list of combinations, filter it down to include only words that are real, valid English words.
3.  Your final output must ONLY contain the list of valid English words.

**The Rules:**
1.  **Length:** The word must be exactly {{length}} letters long.
2.  **Pattern:** The word must match the pattern "{{pattern}}". Underscores (_) are wildcards for any letter.
3.  **Negative Constraints:** The letter at a specific index CANNOT be one of the specified letters.
4.  **Letter Relationships:** Letters at specified indices must be the same.

**Constraints:**
{{#if constraints.length}}
{{#each constraints}}
- At index {{index}}, the letter **cannot** be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}
{{else}}
- There are no negative constraints.
{{/if}}

**Relationships:**
{{#if letterRelationships.length}}
{{#each letterRelationships}}
- The letter at index {{indexA}} must be the same as the letter at index {{indexB}}.
{{/each}}
{{else}}
- There are no letter relationships.
{{/if}}

Based on this two-step process, provide the final, filtered list of all valid English words that satisfy every condition.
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
