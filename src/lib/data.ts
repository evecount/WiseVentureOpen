
import type { Word, GridCell } from './types';

export const words: Word[] = [
    { id: 1, length: 5, solution: ['H', 'E', '', '', 'Y'], solves: [] },
    { id: 2, length: 3, solution: [], solves: [] },
    { id: 3, length: 3, solution: [], solves: [] },
    { id: 4, length: 8, solution: [], solves: [] },
    { id: 5, length: 3, solution: [], solves: [] },
    { id: 6, length: 9, solution: ['B', '', 'T', '', '', 'T', 'I', '', ''], solves: ["BUTTRESS", "BITTERLY", "BARTLEBY"] },
    { id: 7, length: 5, solution: ['E', 'A', 'G', 'L', 'E'], solves: ["EAGLE"] },
    { id: 8, length: 4, solution: ['E', 'E', 'E', 'K'], solves: ["EEEK", "EEEW"] },
    { id: 9, length: 9, solution: [], solves: [] },
    { id: 10, length: 8, solution: [], solves: [] },
    { id: 11, length: 10, solution: [], solves: [] },
    { id: 12, length: 3, solution: [], solves: [] },
    { id: 13, length: 4, solution: [], solves: [] },
    { id: 14, length: 4, solution: [], solves: [] },
    { id: 15, length: 2, solution: [], solves: [] },
];

export const hints: string[] = [
    'Observe the colour',
    'Follow the rules',
    'Think about growth',
    'Think of royalty',
    'You may find it in children\'s books',
    'Zero in on the humour',
    'Something is dense',
    'Think about the population',
    'Think of something fierce',
    'Discover the journey',
    'Some time you just need to be brave',
    '_ _ _ _! A mouse!',
    'Analyse the harbour',
];
