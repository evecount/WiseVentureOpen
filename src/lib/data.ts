
import type { Word, GridCell } from './types';

export const words: Word[] = [
    { id: 1, length: 5, solution: ['', '', '', '', ''], solves: [] },
    { id: 2, length: 3, solution: ['', '', ''], solves: [] },
    { id: 3, length: 3, solution: ['', '', ''], solves: [] },
    { id: 4, length: 9, solution: ['', '', '', '', '', '', '', '', ''], solves: [] },
    { id: 5, length: 3, solution: ['', '', ''], solves: [] },
    { id: 6, length: 10, solution: ['B', '', 'T', '', '', 'T', 'I', '', '', ''], solves: ["BUTTRESS", "BITTERLY", "BARTLEBY"] },
    { id: 7, length: 7, solution: ['E', '', '', '', '', '', ''], solves: ["EAGLE"] },
    { id: 8, length: 4, solution: ['E', 'E', 'E', 'K'], solves: ["EEEK", "EEEW"] },
    { id: 9, length: 10, solution: ['', '', '', '', '', '', '', '', '', ''], solves: [] },
    { id: 10, length: 10, solution: ['', 'E', '', '', '', '', '', '', '', ''], solves: [] },
    { id: 11, length: 10, solution: ['', '', '', '', '', '', '', '', '', ''], solves: [] },
    { id: 12, length: 3, solution: ['', '', ''], solves: [] },
    { id: 13, length: 4, solution: ['', '', '', ''], solves: [] },
    { id: 14, length: 5, solution: ['', '', '', '', ''], solves: [] },
    { id: 15, length: 2, solution: ['', ''], solves: [] },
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
    'Analyse the harbour',
];

export const lockedCells: Record<string, string> = {
    "a1": "X",
    "a2": "Z",
    "b2": "Z",
    "c2": "Z",
    "c3": "E",
    "a5": "M",
    "f3": "E",
    "h3": "X",
    "k3": "B",
    "j1": "T",
    "n3": "U",
    "n2": "B",
    "l4": "G",
    "l5": "O",
    "l6": "E",
    "e5": "Z",
    "g5": "G",
    "h5": "M",
    "j5": "T",
    "k5": "Q",
    "j7": "Z",
    "j9": "T",
    "j10": "J",
    "i11": "O",
    "g11": "B",
    "h8": "B",
    "g8": "U",
    "f8": "N",
    "e8": "O",
    "c8": "Q",
    "c11": "Q",
    "c6": "V",
    "b10": "E",
    "a10": "O",
    "c12": "E",
    "b14": "T",
    "e12": "K"
};



