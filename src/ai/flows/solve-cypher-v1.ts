'use server';
/**
 * @fileOverview Defines a Genkit flow for solving the entire 15-word cypher based on a master constraint list and a hypothesized Key.
 *
 * - solveCypherV1 - Attempts to find a full 15-word solution set.
 * - SolveCypherV1Input - The input type for the solveCypherV1 function.
 * - SolveCypherV1Output - The return type for the solveCypherV1 function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WordConstraintSchema = z.object({
    wordId: z.number(),
    length: z.number(),
    coordinates: z.string(),
    notConstraints: z.string(),
});

const SolveCypherV1InputSchema = z.object({
  possibleKey: z.string().length(1).describe("A single uppercase letter to test as the master 'Key' (K)."),
  masterConstraintList: z.array(WordConstraintSchema).describe("The complete NOT-Registry for all 15 words."),
  interlockingRules: z.object({
    word10: z.string().describe('The structural rules for Word #10.'),
    word14: z.string().describe('The structural rules for Word #14.'),
  })
});
export type SolveCypherV1Input = z.infer<typeof SolveCypherV1InputSchema>;

const WordSolutionSchema = z.object({
    wordId: z.number(),
    word: z.string(),
    hintGuess: z.string(),
});

const SolveCypherV1OutputSchema = z.object({
  solutionSet: z.array(WordSolutionSchema).describe('A full proposed solution set for all 15 words.'),
  reasoning: z.string().describe('A step-by-step explanation of how the solution was derived, including how intersections were validated.'),
  confidenceScore: z.number().describe('A score from 0-100 on the confidence of this solution set.'),
});
export type SolveCypherV1Output = z.infer<typeof SolveCypherV1OutputSchema>;


export async function solveCypherV1(
  input: SolveCypherV1Input
): Promise<SolveCypherV1Output> {
  return solveCypherV1Flow(input);
}


const prompt = ai.definePrompt({
  name: 'solveCypherV1Prompt',
  input: {schema: SolveCypherV1InputSchema},
  output: {schema: SolveCypherV1OutputSchema},
  prompt: `You are a master cryptographer and puzzle solver. Your task is to solve a 15-word cypher based on a hypothesized master "Key" and a full "NOT-Registry" of all constraints on the board.

**Hypothesis:**
The master "Key" (K) for the interlocking words is: **{{possibleKey}}**

**Core Logic for Interlocking Words:**
1.  **Word #10:** Must follow the rule: \`{{interlockingRules.word10}}\`. The 2nd and 10th letters must be the Key (K).
2.  **Word #14:** Must follow the rule: \`{{interlockingRules.word14}}\`. The 3rd letter must be the Key (K) from Word #10.

**Master Constraint List (The NOT-Registry):**
You MUST adhere to every single constraint listed below. A letter is forbidden in a specific cell.
{{#each masterConstraintList}}
- **Word #{{wordId}} ({{length}} letters, Coords: {{coordinates}}):** FORBIDDEN -> {{notConstraints}}
{{/each}}

**Your Task:**
1.  **Start with Word #10 and Word #14.** Using the hypothesized Key '{{possibleKey}}', find a valid pair of English words that satisfy their internal structural rules AND do not violate any "NOT" constraints from the Master List at their given coordinates.
2.  **Chain of Deduction:** Once you have a plausible pair for #10 and #14, use the letters they place on the grid to deduce other words. Check every letter of every word against the NOT-Registry. You must validate all intersections.
3.  **Thematic Hint Matching:** As you solve words, try to match them to the 13 available hints. This is secondary to the logic but crucial for a complete solution.
4.  **Provide a Full Solution Set:** Output a complete list of 15 words. If you cannot solve a word, mark it as "UNSOLVED". For each solved word, guess which hint it corresponds to.
5.  **Explain Your Reasoning:** Detail your step-by-step process. How did you arrive at the interlocking pair? How did that unlock other words? Which intersections did you validate?
6.  **Provide a Confidence Score:** Based on how well everything fits, give a confidence score from 0-100.

Think logically, step-by-step. The NOT-Registry is absolute. No violations are permitted. Begin by finding the interlocking words.
`,
});

const solveCypherV1Flow = ai.defineFlow(
  {
    name: 'solveCypherV1Flow',
    inputSchema: SolveCypherV1InputSchema,
    outputSchema: SolveCypherV1OutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
