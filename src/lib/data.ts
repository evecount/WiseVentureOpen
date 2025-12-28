
import type { Word } from './types';

export const wordData: Omit<Word, 'cells'>[] = [
  {
    id: 1,
    word: "REIGN",
    hint: "Think of royalty",
    coordinates: { start: "A1", end: "A5" },
  },
  {
    id: 2,
    word: "RED",
    hint: "Observe the colour",
    coordinates: { start: "C1", end: "C3" },
  },
  {
    id: 3,
    word: "JET",
    hint: "Intersection",
    coordinates: { start: "J1", end: "J3" },
  },
  {
    id: 4,
    word: "SHIPWRIGHT",
    hint: "Analyse the harbour",
    coordinates: { start: "L1", end: "L10" },
  },
  {
    id: 5,
    word: "MAP",
    hint: "Discover the journey",
    coordinates: { start: "N1", end: "N3" },
  },
  {
    id: 6,
    word: "EXPANSION",
    hint: "Think about growth",
    coordinates: { start: "C6", end: "C14" },
  },
  {
    id: 7,
    word: "FAIRY",
    hint: "You may find it in children's books",
    coordinates: { start: "J7", end: "J11" },
  },
  {
    id: 8,
    word: "LEAD",
    hint: "Something is dense",
    coordinates: { start: "A2", end: "D2" },
  },
  {
    id: 9,
    word: "INNOVATION",
    hint: "History was made",
    coordinates: { start: "E3", end: "N3" },
  },
  {
    id: 10,
    word: "ADHERENCES",
    hint: "Follow the rules",
    coordinates: { start: "D5", end: "M5" },
  },
  {
    id: 11,
    word: "CITIZENS",
    hint: "Think about the population",
    coordinates: { start: "E8", end: "L8" },
  },
  {
    id: 12,
    word: "WIT",
    hint: "Zero in on the humour",
    coordinates: { start: "A10", end: "C10" },
  },
  {
    id: 13,
    word: "PIER",
    hint: "Think of something fierce",
    coordinates: { start: "G11", end: "J11" },
  },
  {
    id: 14,
    word: "VALOR",
    hint: "Be brave",
    coordinates: { start: "B12", end: "F12" },
  },
  {
    id: 15,
    word: "ON",
    hint: "Intersection",
    coordinates: { start: "B14", end: "C14" },
  }
];

export function expandCoordinates(start: string, end: string): string[] {
    const startMatch = start.match(/([a-z]+)(\d+)/i);
    const endMatch = end.match(/([a-z]+)(\d+)/i);

    if (!startMatch || !endMatch) return [];

    const [, startColStr, startRowStr] = startMatch;
    const [, endColStr, endRowStr] = endMatch;

    const startCol = startColStr.toLowerCase().charCodeAt(0);
    const endCol = endColStr.toLowerCase().charCodeAt(0);
    const startRow = parseInt(startRowStr, 10);
    const endRow = parseInt(endRowStr, 10);

    const cells: string[] = [];
    
    if (startCol === endCol) { // Vertical
        for (let row = startRow; row <= endRow; row++) {
            cells.push(`${startColStr.toLowerCase()}${row}`);
        }
    } else if (startRow === endRow) { // Horizontal
        for (let col = startCol; col <= endCol; col++) {
            cells.push(`${String.fromCharCode(col)}${startRow}`);
        }
    } else {
        // For now, we only support horizontal and vertical lines
        console.error("Diagonal word paths are not supported.");
        return [start.toLowerCase()];
    }

    return cells;
}

export const words: Word[] = wordData.map(w => ({
    ...w,
    length: w.word.length,
    solution: w.word.split(''),
    solves: [], // Keeping this for now for compatibility, can be removed later.
    coordinates: expandCoordinates(w.coordinates.start, w.coordinates.end),
}));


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
    'History was made',
];

export const lockedCells: Record<string, string> = {
    "a1": "X", "a2": "Z", "b2": "Z", "c2": "Z", "a5": "M",
    "f3": "E", "h3": "X", "j1": "T", "j3": "E", "n3": "U",
    "n2": "B", "l4": "G", "l5": "O", "l6": "E", "l9": "P",
    "e5": "Z", "f5": "G", "g5": "G", "h5": "M", "j5": "T",
    "k5": "Q", "m5": "Z", "j7": "Z", "j9": "T", "j10": "J",
    "i11": "O", "g11": "B", "h8": "B", "g8": "U", "f8": "N",
    "e8": "O", "c8": "Q", "c11": "Q", "c6": "V", "b10": "E",
a10: "O", "b14": "T", "b12": "I", "c12": "E", "d12": "Z",
"e12": "K", "f12": "E",
};
