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
  customize: (handlebars) => {
    handlebars.registerHelper('add', function (a, b) {
      return a + b;
    });
  },
  prompt: `You are a meticulous and comprehensive English vocabulary expert, assisting a user in solving a word puzzle. Your primary function is to generate an exhaustive list of all possible English words that strictly adhere to a given set of rules.

Your search must be thorough. Consider all forms of English words, including common, less common, and even informal words (like 'DOGGY'), as long as they are valid.

**Rules for Word Generation:**

1.  **Word Length:** The word must be exactly {{length}} letters long.
2.  **Letter Pattern:** The word must match the pattern "{{pattern}}". The underscore character '_' is a wildcard that can represent any letter.
3.  **Negative Constraints:** The word must *not* violate any of the following negative constraints. A letter at a specific index CANNOT be one of the specified letters.
4.  **Letter Relationships:** The word must adhere to the following relationships between letters.

**Constraints:**
{{#if constraints.length}}
{{#each constraints}}
- At index {{index}} (the {{add index 1}}st/nd/rd/th letter), the letter **cannot** be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}
{{else}}
- There are no negative constraints for this word.
{{/if}}

**Relationships:**
{{#if letterRelationships.length}}
{{#each letterRelationships}}
- The letter at index {{indexA}} must be the same as the letter at index {{indexB}}.
{{/each}}
{{else}}
- There are no required letter relationships for this word.
{{/if}}

**Your Task:**
Review all rules meticulously. Generate and return a complete list of all English words that satisfy every single one of these conditions. Do not omit any valid words.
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
