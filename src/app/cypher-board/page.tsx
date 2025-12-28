
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { words, hints, lockedCells } from '@/lib/data';
import type { Word } from '@/lib/types';
import { cn } from '@/lib/utils';
import React from 'react';
import { AppHeader } from '@/components/layout/header';

const allPuzzleCells: string[] = Array.from(new Set(words.flatMap(word => word.coordinates))).sort((a, b) => {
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
    word.coordinates.forEach((cell, index) => {
      if (word.word[index]) {
        solvedLettersMap[cell] = word.word[index];
      }
    });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cypher Board</CardTitle>
        <CardDescription>A clean grid to map out your potential solution.</CardDescription>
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
                if (isWorkingCell) {
                  cellColor = notConstraint ? 'bg-accent/30' : 'bg-background';
                }

                return (
                  <div
                    key={cellId}
                    className={cn(
                      'relative flex w-full items-center justify-center rounded-sm aspect-square',
                      cellColor,
                      notConstraint && 'shadow-inner shadow-destructive/50'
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
        <CardTitle>Word List &amp; Constraints</CardTitle>
        <CardDescription>A reference of all words and their constraints.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {words.map((word) => {
            const wordLength = word.word.length;
            const isSelected = selectedWord?.id === word.id;
            return (
              <div
                key={word.id}
                className={cn(
                  'flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors',
                  isSelected
                    ? 'bg-accent text-accent-foreground'
                    : 'hover:bg-accent/50'
                )}
                onClick={() => onSelectWord(word)}
              >
                <div className="flex items-center gap-4">
                   <Badge variant={isSelected ? 'secondary' : 'secondary'} className={cn(isSelected && 'bg-black text-white')}>
                    #{word.id.toString().padStart(2, '0')}
                  </Badge>
                  <div className="flex gap-1">
                    {Array.from({ length: wordLength }).map((_, i) => {
                        const cellId = word.coordinates[i] || null;
                        const notConstraint = cellId ? lockedCells[cellId] : null;
                        const solvedLetter = word.word[i] || '';
                        return (
                          <div key={i} className="flex flex-col items-center gap-0.5">
                            <div className={cn("flex h-8 w-8 items-center justify-center border-b-2 border-primary font-mono text-xl", isSelected ? 'text-black' : 'text-foreground')}>
                              {solvedLetter}
                            </div>
                            <div className={cn("text-[9px] font-mono uppercase", isSelected ? 'text-black/70' : 'text-muted-foreground')}>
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
                <div className={cn("text-sm", isSelected ? 'text-black/70' : 'text-muted-foreground')}>
                  {wordLength} letters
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

export default function CypherBoardPage() {
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  const handleSelectWord = (word: Word) => {
    setSelectedWord(word);
  }

  return (
    <>
    <AppHeader />
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="lg:col-span-1">
          <EliminationGrid />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <WordList selectedWord={selectedWord} onSelectWord={handleSelectWord} />
          <HintsCard />
        </div>
      </div>
    </div>
    </>
  );
}
