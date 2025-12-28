
import type { Word } from './types';

export const wordData: Omit<Word, 'cells'>[] = [
  {
    id: 1,
    word: "REIGN",
    hint: "Think of royalty",
    coordinates: { start: "a1", end: "a5" },
  },
  {
    id: 2,
    word: "RED",
    hint: "Observe the colour",
    coordinates: { start: "c1", end: "c3" },
  },
  {
    id: 3,
    word: "JET",
    hint: "Intersection",
    coordinates: { start: "j1", end: "j3" },
  },
  {
    id: 4,
    word: "SHIPWRIGHT",
    hint: "Analyse the harbour",
    coordinates: { start: "l1", end: "l10" },
  },
  {
    id: 5,
    word: "MAP",
    hint: "Discover the journey",
    coordinates: { start: "n1", end: "n3" },
  },
  {
    id: 6,
    word: "EXPANSION",
    hint: "Think about growth",
    coordinates: { start: "c6", end: "c14" },
  },
  {
    id: 7,
    word: "FAIRY",
    hint: "You may find it in children's books",
    coordinates: { start: "j7", end: "j11" },
  },
  {
    id: 8,
    word: "LEAD",
    hint: "Something is dense",
    coordinates: { start: "a2", end: "d2" },
  },
  {
    id: 9,
    word: "INNOVATION",
    hint: "History was made",
    coordinates: { start: "e3", end: "n3" },
  },
  {
    id: 10,
    word: "ADHERENCES",
    hint: "Follow the rules",
    coordinates: { start: "d5", end: "m5" },
  },
  {
    id: 11,
    word: "CITIZENS",
    hint: "Think about the population",
    coordinates: { start: "e8", end: "l8" },
  },
  {
    id: 12,
    word: "WIT",
    hint: "Zero in on the humour",
    coordinates: { start: "a10", end: "c10" },
  },
  {
    id: 13,
    word: "PIER",
    hint: "Analyse the harbour",
    coordinates: { start: "g11", end: "j11" },
  },
  {
    id: 14,
    word: "VALOR",
    hint: "Be brave",
    coordinates: { start: "b12", end: "f12" },
  },
  {
    id: 15,
    word: "ON",
    hint: "Intersection",
    coordinates: { start: "b14", end: "c14" },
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
    // The 'word' property now serves as the solution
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
    'Be brave',
    'Discover the journey',
    'Analyse the harbour', // Used twice
    'History was made',
    'Intersection' // Used twice
].filter((value, index, self) => self.indexOf(value) === index);


export const lockedCells: Record<string, string> = {
    "a1": "X", "a2": "Z", "b2": "Z", "c2": "Z", "a5": "M",
    "f3": "E", "h3": "X", "j1": "T", "j3": "E", "n3": "U",
    "n2": "B", "l4": "G", "l5": "O", "l6": "E", "l9": "P",
    "e5": "Z", "f5": "G", "g5": "G", "h5": "M", "j5": "T",
    "k5": "Q", "m5": "Z", "j7": "Z", "j9": "T", "j10": "J",
    "i11": "O", "g11": "B", "h8": "B", "g8": "U", "f8": "N",
    "e8": "O", "c8": "Q", "c11": "Q", "c6": "V", "b10": "E",
    "a10": "O", "b14": "T", "b12": "I", "c12": "E", "d12": "Z",
    "e12": "K", "f12": "E",
};
