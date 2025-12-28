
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
    word10_pattern: z.string().length(10).describe('The known pattern for Word #10, using underscores for unknown letters.'),
    word10_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word #10.'),
    word14_pattern: z.string().length(5).describe('The known pattern for Word #14, using underscores for unknown letters.'),
    word14_constraints: z.array(ConstraintSchema).describe('Negative constraints for Word #14.'),
});
export type SolveInterlockingWordsInput = z.infer<typeof SolveInterlockingWordsInputSchema>;

const SolutionPairSchema = z.object({
    word10: z.string().length(10).describe('The solved 10-letter word.'),
    word14: z.string().length(5).describe('The solved 5-letter word that interlocks with Word #10.'),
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
  prompt: `You are an expert puzzle solver. Your task is to find a pair of valid English words (the 10-letter "Word #10" and the 5-letter "Word #14") that satisfy a strict set of interlocking rules.

Think step-by-step and validate each rule meticulously.

**Rules for Word #10 (10 Letters):**
1.  **Basic Template:** The structure MUST follow this exact pattern: \`[L₁][K][L₃][L₃][L₅][L₆][L₇][L₈][L₉][K]\`.
2.  **The Hand-off (Key):** The 2nd letter (L₂) and the 10th letter (L₁₀) must be identical. This letter is the 'Key' (K).
3.  **Internal Symmetry (Double):** The 3rd (L₃) and 4th (L₄) letters must be identical.
4.  **Distinct Set Rule:** The letters at positions 5, 7, 8, and 9 (0-based indices 4, 6, 7, 8) must all be unique from each other.
5.  **Cross-Exclusion:** The letters in the "Distinct Set" ({L₅, L₇, L₈, L₉}) MUST NOT be the same as the "Key" letter (K) or the "Double" letter (L₃).
6.  **Constraint:** The word must be exactly 10 letters long.
7.  **Pattern:** It must match the user-provided pattern "{{word10_pattern}}".
8.  **Constraints:** It must adhere to these negative constraints:
{{#each word10_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}

**Example of a valid Word #10: METTLESOME**
- Template Match: M(L₁)-E(K)-T(L₃)-T(L₃)-L(L₅)-E(L₆)-S(L₇)-O(L₈)-M(L₉)-E(K)
- Key (K): 'E' at positions 2 and 10.
- Double (L₃): 'T' at positions 3 and 4.
- Distinct Set {L, S, O, M} are all unique.
- Cross-Exclusion: The set {L, S, O, M} does not contain the Key ('E') or the Double ('T'). This is valid.

**Rules for Word #14 (5 Letters):**
1.  **Basic Template:** The structure MUST follow this exact pattern: \`[X][A][K][Y][A]\`.
2.  **The Link:** The 3rd letter of Word #14 must be the same as the **"Key"** (K) from Word #10.
3.  **Symmetry (Alpha):** The 2nd (L₂) and 5th (L₅) letters must be identical. This letter is the 'Alpha' (A).
4.  **Word #14 Diversity:** The letters X, Key, and Y (positions 1, 3, and 4) must NOT be the 'Alpha' letter (A).
5.  **Constraint:** The word must be exactly 5 letters long, and its first letter (X) must not be 'I'.
6.  **Pattern:** It must match the user-provided pattern "{{word14_pattern}}".
7.  **Constraints:** It must adhere to these negative constraints:
{{#each word14_constraints}}
    - The letter at index {{index}} cannot be any of: [{{#each not}}'{{.}}'{{#unless @last}}, {{/unless}}{{/each}}].
{{/each}}


First, find all possible candidates for Word #10 that satisfy all its rules. Use 'METTLESOME' as your guide for a valid structure.
For each valid Word #10 candidate, determine its "Key" letter.
Then, find all possible candidates for Word #14 that satisfy all its rules, using the "Key" from the Word #10 candidate.
Finally, construct and provide ONLY the pairs of {word10, word14} that satisfy all rules. Do not include your reasoning, just the final list of solutions.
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
    const {output} = await prompt(input, { output: { schema: z.any() } });

    const rawOutput = output;

    // Now, we programmatically validate and filter the AI's output.
    // This is a much more reliable way to enforce the length constraints.
    if (rawOutput && typeof rawOutput === 'object' && 'solutions' in rawOutput && Array.isArray(rawOutput.solutions)) {
        const validSolutions = rawOutput.solutions.filter(sol => {
            if (typeof sol !== 'object' || !sol || !sol.word10 || !sol.word14) {
                return false;
            }
            const isWord10Valid = typeof sol.word10 === 'string' && sol.word10.length === 10;
            const isWord14Valid = typeof sol.word14 === 'string' && sol.word14.length === 5;
            return isWord10Valid && isWord14Valid;
        });

        return { solutions: validSolutions };
    }

    // If the output is not in the expected shape, return an empty array.
    return { solutions: [] };
  }
);
