
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Lock } from 'lucide-react';
import { useState } from 'react';
import { words, hints, lockedCells } from '@/lib/data';
import type { Word } from '@/lib/types';
import { cn } from '@/lib/utils';
import React from 'react';

function MinesweeperGrid() {
  const gridSize = 14;
  const colLabels = Array.from({ length: gridSize }, (_, i) =>
    String.fromCharCode('a'.charCodeAt(0) + i)
  );
  const rowLabels = Array.from({ length: gridSize }, (_, i) => i + 1);

  const workingCells = [
    // Word 1
    'a1', 'a2', 'a3', 'a4', 'a5',
    // Word 2
    'c1', 'c2', 'c3',
    // Word 3
    'j1', 'j2', 'j3',
    // Word 4
    'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9',
    // Word 5
    'n1', 'n2', 'n3',
    // Word 6
    'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14',
    // Word 7
    'j7', 'j8', 'j9', 'j10', 'j11',
    // Word 8
    'a2', 'b2', 'c2', 'd2',
    // Word 9
    'e3', 'f3', 'g3', 'h3', 'i3', 'j3', 'k3', 'l3', 'm3', 'n3',
    // Word 10
    'd5', 'e5', 'f5', 'g5', 'h5', 'i5', 'j5', 'k5', 'l5', 'm5',
    // Word 11
    'c8', 'd8', 'e8', 'f8', 'g8', 'h8', 'i8', 'j8', 'k8', 'l8',
    // Word 12
    'a10', 'b10', 'c10',
    // Word 13
    'g11', 'h11', 'i11', 'j11',
    // Word 14
    'b12', 'c12', 'd12', 'e12', 'f12',
    // Word 15
    'b14', 'c14',
  ];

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
                const isWorkingCell = workingCells.includes(cellId);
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

                return (
                  <div
                    key={cellId}
                    className={cn(
                      'relative flex w-full cursor-pointer items-center justify-center rounded-sm bg-card-foreground/10 aspect-square hover:bg-card-foreground/20',
                      isWorkingCell && 'bg-muted',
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
                      isNotV && 'bg-lavender-500'
                    )}
                  >
                    <span className="text-[8px] font-mono text-muted-foreground/30">
                      {colLabel.toUpperCase()}
                      {rowLabel}
                    </span>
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
    if (value === 'K') return 'secondary';
    if (value === 'M') return 'secondary';
    if (value === 'N') return 'secondary';
    if (value === 'O') return 'secondary';
    if (value === 'Q') return 'secondary';
    if (value === 'T') return 'secondary';
    if (value === 'U') return 'secondary';
    if (value === 'V') return 'secondary';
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
            <Badge key={cell} variant={getBadgeVariant(value)} className={cn("font-mono text-xs", value === 'E' && 'bg-destructive-bright text-destructive-foreground', value === 'G' && 'bg-primary text-primary-foreground', value === 'J' && 'bg-accent text-accent-foreground', value === 'K' && 'bg-lime-green-500 text-black', value === 'M' && 'bg-dark-green-500 text-white', value === 'N' && 'bg-light-green-500 text-black', value === 'O' && 'bg-teal-500 text-white', value === 'Q' && 'bg-sky-blue-500 text-black', value === 'T' && 'bg-cyan-500 text-black', value === 'U' && 'bg-dark-blue-500 text-white', value === 'V' && 'bg-lavender-500 text-black')}>
              {cell.toUpperCase()}: NOT {value}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


export default function CypherPage() {
  const [selectedWord, setSelectedWord] = useState<Word | null>(words[0]);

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <MinesweeperGrid />
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Word Grid</CardTitle>
              <CardDescription>
                Click on a word to see its potential solves.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {words.map((word) => (
                  <div
                    key={word.id}
                    className={cn(
                      'flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors',
                      selectedWord?.id === word.id
                        ? 'bg-accent'
                        : 'hover:bg-accent/50'
                    )}
                    onClick={() => setSelectedWord(word)}
                  >
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className="text-lg font-mono">
                        #{word.id.toString().padStart(2, '0')}
                      </Badge>
                      <div className="flex gap-1">
                        {Array.from({ length: word.length }).map((_, i) => (
                          <div
                            key={i}
                            className="flex h-8 w-8 items-center justify-center border-b-2 border-primary font-mono text-xl"
                          >
                            {word.solution[i] || ''}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {word.length} letters
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Probabilistic Solver
              </CardTitle>
              {selectedWord ? (
                <CardDescription>
                  Potential solutions for Word #{selectedWord.id}
                </CardDescription>
              ) : (
                <CardDescription>
                  Select a word to see potential solutions.
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {selectedWord ? (
                selectedWord.solves.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedWord.solves.map((solve, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="font-mono text-base"
                      >
                        {solve}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No potential solutions identified yet for this word based
                    on current rules.
                  </p>
                )
              ) : (
                <p className="text-sm text-muted-foreground">
                  Select a word from the grid to begin.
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
