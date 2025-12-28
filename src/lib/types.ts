
export interface Word {
    id: number;
    word: string;
    hint: string;
    coordinates: {
        start: string;
        end: string;
    } | string[];
    // This will be dynamically generated
    cells?: string[]; 
}

export interface GridCell {
    value: string | number | null;
    type: 'letter' | 'number' | 'empty' | 'reference';
    color?: string; // e.g., 'bg-pink-400'
}
