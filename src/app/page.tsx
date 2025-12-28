'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Lock, Wand2, LoaderCircle } from 'lucide-react';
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

// This logic generates a map of Word ID -> Array of its cell IDs
const wordIdToCells = (() => {
    const map: Record<number, string[]> = {};
    for (let i = 1; i <= 15; i++) {
        map[i] = [];
    }
    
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
                if (aNum !== bNum) return aNum - bNum;
                return aLetter.localeCompare(bLetter);
            } else {
                if (aLetter !== bLetter) return aLetter.localeCompare(bLetter);
                return aNum - bNum;
            }
        });
    }
    return map;
})();

const allPuzzleCells: string[] = Array.from(new Set(Object.values(wordIdToCells).flat())).sort((a, b) => {
    const aMatch = a.match(/([a-z]+)(\d+)/);
    const bMatch = b.match(/([a-z]+)(\d+)/);
    if (!aMatch || !bMatch) return 0;
    const [, aLetter, aNumStr] = aMatch;
    const [, bLetter, bNumStr] = bMatch;
    if (aLetter !== bLetter) return aLetter.localeCompare(bLetter);
    return parseInt(aNumStr, 10) - parseInt(bNumStr, 10);
});

function EliminationGrid() {
  const gridSize = 14;
  const colLabels = Array.from({ length: gridSize }, (_, i) => String.fromCharCode('a'.charCodeAt(0) + i));
  const rowLabels = Array.from({ length: gridSize }, (_, i) => i + 1);

  const solvedLettersMap: Record<string, string> = {};
  words.forEach(word => {
    const cellsForWord = wordIdToCells[word.id] || [];
    cellsForWord.forEach((cell, index) => {
      if (word.solution[index]) {
        solvedLettersMap[cell] = word.solution[index];
      }
    });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Elimination Grid</CardTitle>
        <CardDescription>A 14x14 grid for visual puzzle solving.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-15 gap-1">
          <div />
          {colLabels.map((label) => (
            <div key={label} className="flex items-center justify-center text-xs font-mono text-muted-foreground">
              {label}
            </div>
          ))}
          {rowLabels.map((rowLabel) => (
            <React.Fragment key={rowLabel}>
              <div key={`label-${rowLabel}`} className="flex items-center justify-center text-xs font-mono text-muted-foreground">
                {rowLabel}
              </div>
              {colLabels.map((colLabel) => {
                const cellId = `${colLabel}${rowLabel}`;
                const isWorkingCell = allPuzzleCells.includes(cellId);
                const notConstraint = lockedCells[cellId];
                const solvedLetter = solvedLettersMap[cellId];

                let cellColor = 'bg-card-foreground/10'; // Default for non-puzzle cells
                if (isWorkingCell) cellColor = 'bg-muted';
                if (notConstraint) cellColor = 'bg-destructive/20';
                if (solvedLetter) cellColor = 'bg-accent/30';

                return (
                  <div
                    key={cellId}
                    className={cn(
                      'relative flex w-full items-center justify-center rounded-sm aspect-square',
                      cellColor
                    )}
                  >
                    {solvedLetter && (
                       <span className="text-xl font-bold font-mono text-foreground">
                          {solvedLetter}
                        </span>
                    )}
                    {!isWorkingCell && (
                        <span className="text-[8px] font-mono text-muted-foreground/30">
                            {colLabel.toUpperCase()}{rowLabel}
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

interface WordListProps {
  selectedWord: Word | null;
  onSelectWord: (word: Word) => void;
}

function WordList({ selectedWord, onSelectWord }: WordListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Word List & Constraints</CardTitle>
        <CardDescription>Click a word to see its constraints and use the AI Word Finder.</CardDescription>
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
                    ? 'bg-accent/80'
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
                        const notConstraint = cellId ? lockedCells[cellId] : null;
                        return (
                          <div key={i} className="flex flex-col items-center gap-0.5">
                            <div className="flex h-8 w-8 items-center justify-center border-b-2 border-primary font-mono text-xl">
                              {word.solution[i] || ''}
                            </div>
                            <div className="text-[9px] font-mono uppercase text-muted-foreground">
                                {cellId || '--'}
                            </div>
                            <div className={cn(
                                "h-2 w-full text-center font-bold text-[10px]",
                                notConstraint ? "text-destructive" : "text-transparent"
                            )}>
                                {notConstraint ? `≠${notConstraint}` : '-'}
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

function HintsCard() {
    return (
        <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Hints
              </CardTitle>
              <CardDescription>
                13 available hints for the 15 words. Which one goes where?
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
          <EliminationGrid />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <WordList selectedWord={selectedWord} onSelectWord={handleSelectWord} />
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
                )
                }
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
          <HintsCard />
        </div>
      </div>
    </div>
  );
}

    