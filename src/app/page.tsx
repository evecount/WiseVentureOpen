
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Wand2, LoaderCircle } from 'lucide-react';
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
import Link from 'next/link';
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

                let cellColor = 'bg-card-foreground/10'; 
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
        <CardDescription>Click a word to see its constraints and use the AI Word Finder.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {words.map((word) => {
            const wordLength = word.word.length;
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
                    {Array.from({ length: wordLength }).map((_, i) => {
                        const cellId = word.coordinates[i] || null;
                        const notConstraint = cellId ? lockedCells[cellId] : null;
                        const solvedLetter = word.word[i] || '';
                        return (
                          <div key={i} className="flex flex-col items-center gap-0.5">
                            <div className="flex h-8 w-8 items-center justify-center border-b-2 border-primary font-mono text-xl text-foreground">
                              {solvedLetter}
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
      const constraints = selectedWord.coordinates.reduce((acc, cell, index) => {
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

      const pattern = selectedWord.word.split('').map(l => l ? l : '_').join('');

      const result = await findConstrainedWords({
        length: selectedWord.word.length,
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
    <>
      <AppHeader />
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
    </>
  );
}
