'use server';
/**
 * @fileOverview Defines a Genkit flow for solving a complex, two-word interlocking puzzle.
 *
 * - solveInterlockingWords - Finds word pairs that satisfy the specific structural and relational rules.
 * - SolveInterlockingWordsInput - The input type for the solveInterlockingWords function.
 * - SolveInterlockingWordsOutput - The return type for the solveInterlockingWords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConstraintSchema = z.object({
  index: z.number().describe('The 0-based index of the letter in the word.'),
  not: z.array(z.string()).describe('An array of letters that are NOT allowed at this index.'),
});

const SolveInterlockingWordsInputSchema = z.object({
    word1_pattern: z.string().length(10).describe('The known pattern for Word 1, using underscores for unknown letters.'),
    word1_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word 1.'),
    word2_pattern: z.string().length(5).describe('The known pattern for Word 2, using underscores for unknown letters.'),
    word2_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word 2.'),
});
export type SolveInterlockingWordsInput = z.infer<typeof SolveInterlockingWordsInputSchema>;

const SolutionPairSchema = z.object({
    word1: z.string().length(10).describe('The solved 10-letter word.'),
    word2: z.string().length(5).describe('The solved 5-letter word that interlocks with Word 1.'),
});

const SolveInterlockingWordsOutputSchema = z.object({
  solutions: z.array(SolutionPairSchema).describe('A list of valid solution pairs.'),
});
export type SolveInterlockingWordsOutput = z.infer<typeof SolveInterlockingWordsOutputSchema>;


export async function solveInterlockingWords(
  input: SolveInterlockingWordsInput
): Promise<SolveInterlockingWordsOutput> {
  return solveInterlockingWordsFlow(input);
}


const prompt = ai.definePrompt({
  name: 'solveInterlockingWordsPrompt',
  input: {schema: SolveInterlockingWordsInputSchema},
  output: {schema: SolveInterlockingWordsOutputSchema},
  prompt: `You are an expert puzzle solver. Your task is to find a pair of valid English words (a 10-letter "Word 1" and a 5-letter "Word 2") that satisfy a strict set of interlocking rules.

Think step-by-step and validate each rule meticulously.

**Rules for Word 1 (10 letters):**
1.  **The Bracket:** The 2nd letter and the 10th letter must be identical. This shared letter is the **"Key"**.
2.  **The Double:** The 3rd and 4th letters must be identical.
3.  **Distinct Set:** The letters at positions 5, 7, 8, and 9 (0-based indices 4, 6, 7, 8) must all be unique from each other.
4.  **Cross-Exclusion:** None of the letters in the "Distinct Set" (from rule #3) can be the same as the **"Key"** letter or the letter from the "The Double" (position 3).
5.  **Pattern:** It must match the pattern "{{word1_pattern}}".
6.  **Constraints:** It must adhere to these negative constraints:
{{#each word1_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}
7.  **Example:** The word "METTLESOME" is a valid Word 1.
    - **Key:** E (L2 and L10)
    - **Double:** T (L3 and L4)
    - **Distinct Set:** {L, S, O, M} (L5, L7, L8, L9) are all unique.
    - **Cross-Exclusion:** None of {L, S, O, M} are E or T.

**Rules for Word 2 (5 letters):**
1.  **The Link:** The 3rd letter of Word 2 must be the same as the **"Key"** from Word 1.
2.  **Symmetry:** The 2nd and 5th letters must be identical. This is the **"Alpha"**.
3.  **Exclusion:** The letters at positions 1, 3, and 4 must NOT be the **"Alpha"** letter.
4.  **No Shared Letters:** The **"Key"** (at L3) is the ONLY letter that Word 2 shares with Word 1.
5.  **Pattern:** It must match the pattern "{{word2_pattern}}".
6.  **Constraints:** It must adhere to these negative constraints:
{{#each word2_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}


First, find all possible candidates for Word 1 that satisfy all its rules.
For each valid Word 1 candidate, determine its "Key" letter.
Then, find all possible candidates for Word 2 that satisfy all its rules, using the "Key" from Word 1.
Finally, construct and provide ONLY the pairs of {word1, word2} that satisfy all rules. Do not include your reasoning, just the final list of solutions.
`,
});

const solveInterlockingWordsFlow = ai.defineFlow(
  {
    name: 'solveInterlockingWordsFlow',
    inputSchema: SolveInterlockingWordsInputSchema,
    outputSchema: SolveInterlockingWordsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
