
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { words } from '@/lib/data';

// Helper function to convert a letter to its two-digit string representation
const letterToDigits = (letter: string): string => {
  if (letter && letter.match(/[A-Z]/)) {
    const code = letter.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
    return code.toString().padStart(2, '0');
  }
  return '__'; // Placeholder for unknown letters
};

// Main page component
export default function NumericalPage() {
  const fullCypherString = words
    .flatMap(word => Array.from({ length: word.length }).map((_, i) => letterToDigits(word.solution[i])))
    .join('');

  const chunkString = (str: string, size: number) => {
    const numChunks = Math.ceil(str.length / size);
    const chunks = new Array(numChunks);
    for (let i = 0, o = 0; i < numChunks; ++i, o += size) {
      chunks[i] = str.substr(o, size);
    }
    return chunks;
  };
  
  const stringChunks = chunkString(fullCypherString, 16);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Numerical Cypher Representation</CardTitle>
          <CardDescription>
            The entire cypher represented as a 176-digit string, in 11 rows of 16.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="font-mono text-lg break-all tracking-widest bg-muted p-4 rounded-lg space-y-2">
                {stringChunks.map((chunk, index) => (
                  <div key={index}>{chunk.replace(/(.{2})/g, '$1 ').trim()}</div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
