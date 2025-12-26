'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { words } from '@/lib/data';
import type { Word } from '@/lib/types';

// Helper function to convert a letter to its two-digit string representation
const letterToDigits = (letter: string): string => {
  if (letter && letter.match(/[A-Z]/)) {
    const code = letter.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
    return code.toString().padStart(2, '0');
  }
  return '__'; // Placeholder for unknown letters
};

// Component to display a single word in its numerical format
function NumericalWord({ word }: { word: Word }) {
  const maxLength = 10;
  const paddingLength = maxLength - word.length;

  const solvedPadded = [
      ...Array(paddingLength).fill(''),
      ...word.solution
  ];

  const numericalString = solvedPadded.map(letter => 
    letter === '' && word.length < maxLength ? '00' : letterToDigits(letter)
  ).join('');

  return (
    <div className="flex items-center gap-4 rounded-lg p-2 font-mono">
      <div className="text-muted-foreground">
        #{word.id.toString().padStart(2, '0')}:
      </div>
      <div className="tracking-widest text-lg">{numericalString}</div>
    </div>
  );
}

// Main page component
export default function NumericalPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Numerical Cypher Representation</CardTitle>
          <CardDescription>
            Each word is represented as a 20-digit string (10 letters x 2 digits).
            A=01, B=02, etc. Shorter words are padded with 00.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            {words.map((word) => (
              <NumericalWord key={word.id} word={word} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}