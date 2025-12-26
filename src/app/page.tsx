
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Lock, Wand2, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { words, hints, lockedCells } from '@/lib/data';
import type { Word } from '@/lib/types';
import { cn } from '@/lib/utils';
import React from 'react';
import { findConstrainedWords, type FindConstrainedWordsOutput } from '@/ai/flows/find-constrained-words';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { TriangleAlert } from 'lucide-react';

// Simplified map: each cell maps to its primary (usually horizontal) word.
const cellToWordMap: Record<string, number> = {
  a1: 1, a3: 1, a4: 1, a5: 1,
  c1: 2, c3: 2,
  j1: 3, j2: 3,
  l1: 4, l2: 4, l4: 4, l6: 4, l7: 4, l9: 4,
  n1: 5, n2: 5,
  c6: 6, c7: 6, c8: 6, c9: 6,
  e3: 9, f3: 9, g3: 9, h3: 9, i3: 9, k3: 9, m3: 9,
  g11: 13, h11: 13, i11: 13,
  b12: 14, d12: 14, e12: 14, f12: 14,
  b14: 15,
  j7: 7, j9: 7, j10: 7
};


// Define intersections separately for clarity and correct processing.
const intersections: Record<string, number[]> = {
    a2: [1, 8],
    c2: [2, 8],
    j3: [3, 9],
    l3: [4, 9],
    l5: [4, 10],
    l8: [4, 11],
    n3: [5, 9],
    c10: [6, 12],
    c12: [6, 14],
    c14: [6, 15],
    j8: [7, 11],
    j11: [7, 13],
    e5: [10],
    f5: [10],
    g5: [10],
    h5: [10],
    i5: [10],
    j5: [10],
    k5: [10],
    m5: [10],
    e8: [11],
    f8: [11],
    g8: [11],
    h8: [11],
    i8: [11],
    k8: [11],
    a10: [12],
    d5: [10]
};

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
            
            // Explicitly define vertical words
            const verticalWordIds = [8, 12, 15]; // Word 6, 7, 11 are also vertical but span one column
            const isVertical = word ? (word.id === 6 || word.id === 7 || word.id === 11 || verticalWordIds.includes(word.id)) : false;


            if (isVertical) {
                // For vertical words, sort by number first, then letter
                if (aNum !== bNum) {
                     return aNum - bNum;
                }
                return aLetter.localeCompare(bLetter);
            } else {
                // For horizontal words, sort by number first (if same letter), then by letter
                if (aNum !== bNum) return aNum - bNum;
                return aLetter.localeCompare(bLetter);
            }
        });
    }

    return map;
})();


function MinesweeperGrid() {
  const gridSize = 14;
  const colLabels = Array.from({ length: gridSize }, (_, i) =>
    String.fromCharCode('a'.charCodeAt(0) + i)
  );
  const rowLabels = Array.from({ length: gridSize }, (_, i) => i + 1);

  const workingCells = [...Object.keys(cellToWordMap), ...Object.keys(intersections)];

  // Create a map from cell ID to the solved letter
  const solvedLettersMap: Record<string, string> = {};
  words.forEach(word => {
    const cellsForWord = wordIdToCells[word.id] || [];
    cellsForWord.forEach((cell, index) => {
      if (word.solution[index] && !solvedLettersMap[cell]) {
        solvedLettersMap[cell] = word.solution[index];
      }
    });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Elimination Grid</CardTitle>
        <CardDescription>
          A 14x14 grid for visual puzzle solving.
        </CardDescription>
      </CardHeader>
      <CardContent>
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
                const solvedLetter = solvedLettersMap[cellId];

                return (
                  <div
                    key={cellId}
                    className={cn(
                      'relative flex w-full items-center justify-center rounded-sm bg-card-foreground/10 aspect-square',
                      isWorkingCell && 'bg-white',
                      !solvedLetter && 'hover:bg-card-foreground/20 cursor-pointer',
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
                    {solvedLetter ? (
                       <span className="text-xl font-bold font-mono text-background mix-blend-difference">
                          {solvedLetter}
                        </span>
                    ) : (
                      isWorkingCell ? null : <span className="text-[8px] font-mono text-muted-foreground/30">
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
      </CardContent>
    </Card>
  );
}

function LockedCellsCard() {
  const getBadgeVariant = (value: string) => {
    if (value === 'B') return 'destructive';
    if (value === 'E') return 'destructive';
    if (value === 'G') return 'default';
    if (value === 'J') return 'accent';
    return 'secondary';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5" />
          Locked Cells
        </CardTitle>
        <CardDescription>
          Constraints applied to specific cells.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {Object.entries(lockedCells).map(([cell, value]) => (
            <Badge key={cell} variant={getBadgeVariant(value)} className={cn("font-mono text-xs", value === 'E' && 'bg-destructive-bright text-destructive-foreground', value === 'G' && 'bg-primary text-primary-foreground', value === 'J' && 'bg-accent text-accent-foreground', value === 'K' && 'bg-lime-green-500 text-black', value === 'M' && 'bg-dark-green-500 text-white', value === 'N' && 'bg-light-green-500 text-black', value === 'O' && 'bg-teal-500 text-white', value === 'Q' && 'bg-sky-blue-500 text-black', value === 'T' && 'bg-cyan-500 text-black', value === 'U' && 'bg-dark-blue-500 text-white', value === 'V' && 'bg-violet-500 text-white', value === 'X' && 'bg-deep-purple-500 text-white', value === 'Z' && 'bg-hot-pink-500 text-black')}>
              {cell.toUpperCase()}: NOT {value}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface WordListProps {
  selectedWord: Word | null;
  onSelectWord: (word: Word) => void;
}

function WordList({ selectedWord, onSelectWord }: WordListProps) {
  const intersectionCells = Object.keys(intersections);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Word List</CardTitle>
        <CardDescription>
          Click on a word to see its potential solves.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {words.map((word) => {
            const cellsForWord = wordIdToCells[word.id] || [];
            return (
              <div
                key={word.id}
                className={cn(
                  'flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors',
                  selectedWord?.id === word.id
                    ? 'bg-accent'
                    : 'hover:bg-accent/50'
                )}
                onClick={() => onSelectWord(word)}
              >
                <div className="flex items-center gap-4">
                   <Badge variant="secondary" className="font-mono">
                    #{word.id.toString().padStart(2, '0')}
                  </Badge>
                  <div className="flex gap-1">
                    {Array.from({ length: word.length }).map((_, i) => {
                        const cellId = cellsForWord[i] || null;
                        const isIntersection = cellId ? intersectionCells.includes(cellId) : false;
                        return (
                          <div key={i} className="flex flex-col items-center">
                            <div
                              className="flex h-8 w-8 items-center justify-center border-b-2 border-primary font-mono text-xl"
                            >
                              {word.solution[i] || ''}
                            </div>
                            <div className={cn(
                                "text-[9px] font-mono uppercase",
                                isIntersection ? "text-destructive" : "text-muted-foreground"
                            )}>
                              {cellId || '--'}
                            </div>
                          </div>
                        )
                    })}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {word.length} letters
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}


function MasterString() {
    const letterToDigits = (letter: string): string => {
        if (letter && letter.match(/[A-Z]/)) {
            const code = letter.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
            return code.toString().padStart(2, '0');
        }
        return '__';
    };

    const fullCypherString = words
        .flatMap(word => {
            const cellsForWord = wordIdToCells[word.id] || [];
            return Array.from({ length: word.length }).map((_, i) => {
                const cellId = cellsForWord[i];
                if (cellId) {
                    const wordIndex = words.findIndex(w => w.id === word.id);
                    const letterIndex = i;
                    // Find the correct letter from the solution array.
                    // This assumes the solution array and cellsForWord are in the same order.
                    const letter = words[wordIndex].solution[letterIndex];
                    return letterToDigits(letter);
                }
                return '__';
            });
        })
        .join('');
    
    const digitPairs = fullCypherString.match(/.{1,2}/g) || [];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Master String</CardTitle>
                <CardDescription>
                    Numerical representation of all 176 slots.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-8 md:grid-cols-8 lg:grid-cols-8 gap-2">
                    {digitPairs.map((pair, index) => {
                        const label1 = String(index * 2 + 1).padStart(3, '0');
                        const label2 = String(index * 2 + 2).padStart(3, '0');
                        return (
                            <div key={index} className="flex flex-col items-center p-1 rounded-md bg-muted">
                                <div className="font-mono text-lg font-bold tracking-wider">
                                    {pair}
                                </div>
                                <div className="flex justify-center gap-1">
                                    <div className="font-mono text-[10px] text-muted-foreground">
                                        {label1}
                                    </div>
                                     <div className="font-mono text-[10px] text-muted-foreground">
                                        {label2}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}


export default function CypherPage() {
  const [selectedWord, setSelectedWord] = useState<Word | null>(words[0]);
  const [isFindingWords, setIsFindingWords] = useState(false);
  const [aiResponse, setAiResponse] = useState<FindConstrainedWordsOutput | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFindWords = async () => {
    if (!selectedWord) {
      toast({
        variant: "destructive",
        title: "No word selected",
        description: "Please select a word from the grid first.",
      });
      return;
    }

    setIsFindingWords(true);
    setAiResponse(null);
    setAiError(null);

    try {
      const cellsForWord = wordIdToCells[selectedWord.id] || [];
      const constraints = cellsForWord.reduce((acc, cell, index) => {
        if (lockedCells[cell]) {
          const existingConstraint = acc.find(c => c.index === index);
          if (existingConstraint) {
            if (!existingConstraint.not.includes(lockedCells[cell])) {
              existingConstraint.not.push(lockedCells[cell]);
            }
          } else {
            acc.push({ index, not: [lockedCells[cell]] });
          }
        }
        return acc;
      }, [] as { index: number; not: string[] }[]);

      const pattern = selectedWord.solution.map(l => l || '_').join('');

      const result = await findConstrainedWords({
        length: selectedWord.length,
        pattern,
        constraints,
      });

      setAiResponse(result);
      toast({
        title: "AI Analysis Complete",
        description: `Found ${result.words.length} potential words for Word #${selectedWord.id}.`,
      });
    } catch (e: any) {
      console.error(e);
      setAiError(e.message || "An unknown error occurred while finding words.");
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not find words. Check your API key and browser console for details.",
      });
    } finally {
      setIsFindingWords(false);
    }
  };

  const handleSelectWord = (word: Word) => {
    setSelectedWord(word);
    setAiResponse(null);
    setAiError(null);
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Cypher Master
        </h1>
        <p className="text-sm text-muted-foreground">
          The decrambling and elimination grid.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="lg:col-span-1">
          <MinesweeperGrid />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <WordList selectedWord={selectedWord} onSelectWord={handleSelectWord} />
          <MasterString />
        </div>
        <div className="space-y-6 lg:col-span-2">
           <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1.5">
                    <CardTitle className="flex items-center gap-2">
                        <Wand2 className="h-5 w-5 text-primary" />
                        AI Word Finder
                    </CardTitle>
                    <CardDescription>
                        AI suggestions for the selected word based on constraints.
                    </CardDescription>
                </div>
                 <Button onClick={handleFindWords} disabled={isFindingWords || !selectedWord} size="sm">
                    {isFindingWords ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                    Find Words
                </Button>
            </CardHeader>
            <CardContent>
                {isFindingWords && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <LoaderCircle className="animate-spin h-4 w-4" />
                        <span>AI is thinking...</span>
                    </div>
                )}
                {aiError && (
                    <Alert variant="destructive">
                        <TriangleAlert className="h-4 w-4" />
                        <AlertTitle>AI Word Finder Error</AlertTitle>
                        <AlertDescription className="font-mono text-xs break-all">
                            {aiError}
                        </AlertDescription>
                    </Alert>
                )}
                {aiResponse && (
                    aiResponse.words.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {aiResponse.words.map((word, i) => (
                                <Badge key={i} variant="outline" className="font-mono text-base">
                                    {word}
                                </Badge>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            The AI could not find any words matching the current constraints.
                        </p>
                    )
                )}
                {!isFindingWords && !aiResponse && !aiError && selectedWord && (
                    <p className="text-sm text-muted-foreground">
                        Click the &quot;Find Words&quot; button to ask the AI for suggestions.
                    </p>
                )}
                 {!selectedWord && (
                    <p className="text-sm text-muted-foreground">
                      Select a word to use the AI Word Finder.
                    </p>
                )}
            </CardContent>
           </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Hints
              </CardTitle>
              <CardDescription>
                12 available hints for the 15 words. Which one goes where?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hints.map((hint, i) => (
                  <Badge key={i} variant="outline" className="text-sm">
                    {hint}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <LockedCellsCard />
        </div>
      </div>
    </div>
  );
}

    

    

    