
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
    word1_pattern: z.string().length(10).describe('The known pattern for Word 10, using underscores for unknown letters.'),
    word1_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word 10.'),
    word2_pattern: z.string().length(5).describe('The known pattern for Word 14, using underscores for unknown letters.'),
    word2_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word 14.'),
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
  prompt: `You are an expert puzzle solver. Your task is to find a pair of valid English words (the 10-letter "Word 10" and the 5-letter "Word 14") that satisfy a strict set of interlocking rules.

Think step-by-step and validate each rule meticulously.

**Rules for Word #10 (10 Letters):**
1.  **Basic Template:** The structure **MUST** follow this exact pattern: $[L_1][\\mathbf{K}][L_3][L_3][L_5][L_6][L_7][L_8][L_9][\\mathbf{K}]$.
2.  **Primary Rule (The Bracket):** The 2nd letter and the 10th letter must be identical. This shared letter is the **"Key"** (K).
3.  **Secondary Rule (The Double):** The 3rd and 4th letters must be identical (L3).
4.  **Exclusion Rule (Distinct Set):** The letters at positions 5, 7, 8, and 9 (0-based indices 4, 6, 7, 8) must all be unique from each other.
5.  **Cross-Exclusion Rule:** The letters in the "Distinct Set" ({L5, L7, L8, L9}) **MUST NOT** be the same as the "Key" letter (K) or the "Double" letter (L3).
6.  **Constraint:** The word must be exactly 10 letters long.
7.  **Pattern:** It must match the user-provided pattern "{{word1_pattern}}".
8.  **Constraints:** It must adhere to these negative constraints:
{{#each word1_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}

**Rules for Word #14 (5 Letters):**
1.  **Basic Template:** The structure **MUST** follow this exact pattern: $[L_1][\\mathbf{A}][\\mathbf{K}][L_4][\\mathbf{A}]$.
2.  **The Link:** The 3rd letter of Word #14 must be the same as the **"Key"** (K) from Word #10.
3.  **Symmetry (The Alpha):** The 2nd and 5th letters must be identical. This is the **"Alpha"** (A).
4.  **Exclusion Rule:** The letters at positions 1, 3, and 4 ({L1, L3, L4}) must NOT be the **"Alpha"** letter (A).
5.  **Cross-Exclusion Rule:** L3 (The Key) is the ONLY letter that Word #14 shares with Word #10.
6.  **Constraint:** The word must be exactly 5 letters long, and its first letter (L1) must not be 'I'.
7.  **Pattern:** It must match the user-provided pattern "{{word2_pattern}}".
8.  **Constraints:** It must adhere to these negative constraints:
{{#each word2_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}


First, find all possible candidates for Word #10 that satisfy all its rules.
For each valid Word #10 candidate, determine its "Key" letter.
Then, find all possible candidates for Word #14 that satisfy all its rules, using the "Key" from Word #10.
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
    const llmResponse = await prompt(input, { output: { schema: z.any() } });

    const rawOutput = llmResponse.output;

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
