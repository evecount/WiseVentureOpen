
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

**Rules for Word 1:**
1.  **Length:** The word **MUST** be exactly 10 letters long.
2.  **Perfect Form:** The structure must follow the pattern: [L1][K][L3][L3][L5][L6][L7][L8][L9][K].
3.  **The Bracket:** The 2nd letter and the 10th letter must be identical. This shared letter is the **"Key"** (represented as K).
4.  **The Double:** The 3rd and 4th letters must be identical (represented as L3).
5.  **Distinct Set:** The letters at positions 5, 7, 8, and 9 (0-based indices 4, 6, 7, 8) must all be unique from each other.
6.  **Cross-Exclusion:** None of the letters in the "Distinct Set" (L5, L7, L8, L9) can be the same as the **"Key"** letter (K) or the letter from "The Double" (L3).
7.  **Pattern:** It must match the pattern "{{word1_pattern}}".
8.  **Constraints:** It must adhere to these negative constraints:
{{#each word1_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}

**Rules for Word 2:**
1.  **Length:** The word **MUST** be exactly 5 letters long.
2.  **The Link:** The 3rd letter of Word 2 must be the same as the **"Key"** from Word 1.
3.  **Symmetry:** The 2nd and 5th letters must be identical. This is the **"Alpha"**.
4.  **Exclusion:** The letters at positions 1, 3, and 4 must NOT be the **"Alpha"** letter.
5.  **No Shared Letters:** The **"Key"** (at L3) is the ONLY letter that Word 2 shares with Word 1.
6.  **Pattern:** It must match the pattern "{{word2_pattern}}".
7.  **Constraints:** It must adhere to these negative constraints:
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
    // We will ask the AI to generate a raw response, then we will validate it.
    const llmResponse = await ai.generate({
      prompt: prompt.compile(input),
      // Ask for a more general JSON object, as the model struggles with the strict schema.
      output: { schema: z.any() }, 
    });

    const rawOutput = llmResponse.output();

    // Now, we programmatically validate and filter the AI's output.
    // This is a much more reliable way to enforce the length constraints.
    if (rawOutput && typeof rawOutput === 'object' && 'solutions' in rawOutput && Array.isArray(rawOutput.solutions)) {
        const validSolutions = rawOutput.solutions.filter(sol => {
            if (typeof sol !== 'object' || !sol.word1 || !sol.word2) {
                return false;
            }
            const isWord1Valid = typeof sol.word1 === 'string' && sol.word1.length === 10;
            const isWord2Valid = typeof sol.word2 === 'string' && sol.word2.length === 5;
            return isWord1Valid && isWord2Valid;
        });

        return { solutions: validSolutions };
    }

    // If the output is not in the expected shape, return an empty array.
    return { solutions: [] };
  }
);
