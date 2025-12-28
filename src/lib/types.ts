
export interface Word {
    id: number;
    length: number;
    hint?: string;
    solution: string[];
    solves: string[];
    coordinates: string[];
}

export interface GridCell {
    value: string | number | null;
    type: 'letter' | 'number' | 'empty' | 'reference';
    color?: string; // e.g., 'bg-pink-400'
}
