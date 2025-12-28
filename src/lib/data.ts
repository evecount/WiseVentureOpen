
import type { Word } from './types';

export const wordData: Omit<Word, 'cells'>[] = [
  {
    id: 1,
    word: "REIGN",
    hint: "Royalty",
    coordinates: { start: "A1", end: "A5" },
  },
  {
    id: 2,
    word: "RED",
    hint: "Colour",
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
    hint: "Harbour",
    coordinates: { start: "L1", end: "L10" },
  },
  {
    id: 5,
    word: "MAP",
    hint: "Journey",
    coordinates: { start: "N1", end: "N3" },
  },
  {
    id: 6,
    word: "EXPANSION",
    hint: "Growth",
    coordinates: { start: "C6", end: "K6" },
  },
  {
    id: 7,
    word: "FAIRY",
    hint: "Children's Books",
    coordinates: { start: "J7", end: "N7" },
  },
  {
    id: 8,
    word: "KEEL",
    hint: "Dense",
    coordinates: { start: "B2", end: "E2" },
  },
  {
    id: 9,
    word: "INNOVATION",
    hint: "History",
    coordinates: { start: "E3", end: "N3" },
  },
  {
    id: 10,
    word: "ADHERENCES",
    hint: "Brave (Hint swap)",
    coordinates: { start: "D5", end: "M5" },
  },
  {
    id: 11,
    word: "CITIZENS",
    hint: "Population",
    coordinates: { start: "E8", end: "L8" },
  },
  {
    id: 12,
    word: "WIT",
    hint: "Humour",
    coordinates: { start: "A10", end: "C10" },
  },
  {
    id: 13,
    word: "PIER",
    hint: "Harbour",
    coordinates: { start: "G11", end: "J11" },
  },
  {
    id: 14,
    word: "VALOR",
    hint: "Rules (Hint swap)",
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
        console.error("Diagonal word paths are not supported.");
        return [start.toLowerCase()];
    }

    return cells;
}

export const words: Word[] = wordData.map(w => ({
    ...w,
    coordinates: expandCoordinates(w.coordinates.start, w.coordinates.end),
}));


export const hints: string[] = [
    "Royalty",
    "Colour",
    "Intersection",
    "Harbour",
    "Journey",
    "Growth",
    "Children's Books",
    "Dense",
    "History",
    "Brave (Hint swap)",
    "Population",
    "Humour",
    "Rules (Hint swap)"
];


export const lockedCells: Record<string, string> = {
    "a1": "X", "a2": "Z", "a5": "M",
    "c2": "Z",
    "j1": "T", "j3": "E",
    "l4": "G", "l5": "O", "l6": "E", "l9": "P",
    "n2": "B", "n3": "U",
    "c6": "V", "c8": "Q", "c11": "Q", "c12": "E",
    "j7": "Z", "j9": "T", "j10": "J",
    "b2": "Z",
    "f3": "E", "h3": "X",
    "e5": "Z", "f5": "G", "g5": "G", "m5": "Z",
    "e8": "O", "f8": "N", "g8": "U", "h8": "B",
    "a10": "O", "b10": "E",
    "g11": "B", "i11": "O",
    "b12": "I", "d12": "Z", "f12": "E",
    "b14": "T"
};
