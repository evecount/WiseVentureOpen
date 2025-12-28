
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, LoaderCircle, SquareCheck } from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';
import { words, lockedCells } from '@/lib/data';

// --- Grid Logic copied from home page for visualization ---

// This logic generates a map of Word ID -> Array of its cell IDs
const wordIdToCells = (() => {
    const map: Record<number, string[]> = {};
    for (let i = 1; i <= 15; i++) {
        map[i] = [];
    }
    
    // Helper to add a cell to a word if it's not already there
    const addCellToWord = (wordId: number, cellId: string) => {
        if (map[wordId] && !map[wordId].includes(cellId)) {
            map[wordId].push(cellId);
        }
    };

    // Words defined by continuous ranges
    [ 'a1', 'a2', 'a3', 'a4', 'a5'].forEach(c => addCellToWord(1, c));
    [ 'c1', 'c2', 'c3'].forEach(c => addCellToWord(2, c));
    [ 'j1', 'j2', 'j3'].forEach(c => addCellToWord(3, c));
    [ 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9'].forEach(c => addCellToWord(4, c));
    [ 'n1', 'n2', 'n3'].forEach(c => addCellToWord(5, c));
    [ 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14'].forEach(c => addCellToWord(6, c));
    [ 'j7', 'j8', 'j9', 'j10', 'j11'].forEach(c => addCellToWord(7, c));
    [ 'a2', 'b2', 'c2', 'd2'].forEach(c => addCellToWord(8, c));
    [ 'e3', 'f3', 'g3', 'h3', 'i3', 'j3', 'k3', 'l3', 'm3', 'n3' ].forEach(c => addCellToWord(9, c));
    [ 'd5', 'e5', 'f5', 'g5', 'h5', 'i5', 'j5', 'k5', 'l5', 'm5'].forEach(c => addCellToWord(10, c));
    [ 'e8', 'f8', 'g8', 'h8', 'i8', 'j8', 'k8', 'l8'].forEach(c => addCellToWord(11, c));
    [ 'a10', 'b10', 'c10'].forEach(c => addCellToWord(12, c));
    [ 'g11', 'h11', 'i11', 'j11'].forEach(c => addCellToWord(13, c));
    [ 'b12', 'c12', 'd12', 'e12', 'f12'].forEach(c => addCellToWord(14, c));
    [ 'b14', 'c14'].forEach(c => addCellToWord(15, c));


    // Sort cells for each word
    for (const wordId in map) {
        map[wordId].sort((a, b) => {
            const aMatch = a.match(/([a-z]+)(\d+)/);
            const bMatch = b.match(/([a-z]+)(\d+)/);

            if (!aMatch || !bMatch) return 0;

            const [, aLetter, aNumStr] = aMatch;
            const [, bLetter, bNumStr] = bMatch;
            const aNum = parseInt(aNumStr, 10);
            const bNum = parseInt(bNumStr, 10);
            
            const word = words.find(w => w.id === Number(wordId));
            
            const verticalWordIds = [8, 11, 12, 14, 15];
            const isVertical = word ? verticalWordIds.includes(word.id) : aLetter === bLetter;


            if (isVertical) {
                if (aNum !== bNum) {
                     return aNum - bNum;
                }
                return aLetter.localeCompare(bLetter);
            } else {
                if (aLetter !== bLetter) return aLetter.localeCompare(bLetter);
                return aNum - bNum;
            }
        });
    }

    return map;
})();

function BlankEliminationGrid() {
  const gridSize = 14;
  const colLabels = Array.from({ length: gridSize }, (_, i) =>
    String.fromCharCode('a'.charCodeAt(0) + i)
  );
  const rowLabels = Array.from({ length: gridSize }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-15 gap-1">
      {/* Top-left empty cell */}
      <div />
      {/* Column labels */}
      {colLabels.map((label) => (
        <div
          key={label}
          className="flex items-center justify-center text-xs font-mono text-muted-foreground"
        >
          {label}
        </div>
      ))}
      {/* Grid rows with labels */}
      {rowLabels.map((rowLabel) => (
        <React.Fragment key={rowLabel}>
          {/* Row label */}
          <div
            key={`label-${rowLabel}`}
            className="flex items-center justify-center text-xs font-mono text-muted-foreground"
          >
            {rowLabel}
          </div>
          {/* Grid cells */}
          {colLabels.map((colLabel) => {
            const cellId = `${colLabel}${rowLabel}`;
            const isWorkingCell = Object.values(wordIdToCells).flat().includes(cellId);
            const isNotB = lockedCells[cellId] === 'B';
            const isNotE = lockedCells[cellId] === 'E';
            const isNotG = lockedCells[cellId] === 'G';
            const isNotJ = lockedCells[cellId] === 'J';
            const isNotK = lockedCells[cellId] === 'K';
            const isNotM = lockedCells[cellId] === 'M';
            const isNotN = lockedCells[cellId] === 'N';
            const isNotO = lockedCells[cellId] === 'O';
            const isNotQ = lockedCells[cellId] === 'Q';
            const isNotT = lockedCells[cellId] === 'T';
            const isNotU = lockedCells[cellId] === 'U';
            const isNotV = lockedCells[cellId] === 'V';
            const isNotX = lockedCells[cellId] === 'X';
            const isNotZ = lockedCells[cellId] === 'Z';

            return (
              <div
                key={cellId}
                className={cn(
                  'relative flex w-full items-center justify-center rounded-sm bg-card-foreground/10 aspect-square',
                  isWorkingCell && 'bg-white',
                  isNotB && 'bg-destructive',
                  isNotE && 'bg-destructive-bright',
                  isNotG && 'bg-primary',
                  isNotJ && 'bg-accent',
                  isNotK && 'bg-lime-green-500',
                  isNotM && 'bg-dark-green-500',
                  isNotN && 'bg-light-green-500',
                  isNotO && 'bg-teal-500',
                  isNotQ && 'bg-sky-blue-500',
                  isNotT && 'bg-cyan-500',
                  isNotU && 'bg-dark-blue-500',
                  isNotV && 'bg-violet-500',
                  isNotX && 'bg-deep-purple-500',
                  isNotZ && 'bg-hot-pink-500'
                )}
              >
                {!isWorkingCell && (
                  <span className="text-[8px] font-mono text-muted-foreground/30">
                    {colLabel.toUpperCase()}
                    {rowLabel}
                  </span>
                )}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

// --- End of Grid Logic ---


export default function BOB1Page() {
  const [isSolving, setIsSolving] = useState(false);
  const [logOutput, setLogOutput] = useState<string[]>([]);
  const [solution, setSolution] = useState<string[] | null>(null);

  const handleStartSolver = () => {
    setIsSolving(true);
    setLogOutput(['Solver started...']);
    // In the future, this will trigger the brute-force algorithm.
    // For now, we'll just simulate a delay.
    setTimeout(() => {
      setIsSolving(false);
      setLogOutput(prev => [...prev, 'Solver finished (simulation).']);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          BOB1: Brute-Force Solver
        </h1>
        <p className="text-sm text-muted-foreground">
          An algorithmic approach to solve the cypher by iterating through all possibilities.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Controls & Status</CardTitle>
              <CardDescription>Start the solver and monitor its progress.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={handleStartSolver} disabled={isSolving} className="w-full">
                {isSolving ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  <Wand2 />
                )}
                <span>{isSolving ? 'Solving...' : 'Start Solver'}</span>
              </Button>
              <Textarea
                readOnly
                value={logOutput.join('\n')}
                placeholder="Solver logs will appear here..."
                className="h-64 font-mono text-xs"
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <SquareCheck className="h-5 w-5 text-primary" />
                    Solution Grid
                </CardTitle>
                <CardDescription>
                    The final solution will be displayed here once found.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <BlankEliminationGrid />
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}

    
