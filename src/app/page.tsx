
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Puzzle, Search, ListChecks } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const hints = [
  'Observe the colour',
  'Follow the rules',
  'Think about growth',
  'Think of royalty',
  'You may find it in children\'s books',
  'Zero in on the humour',
  'Something is dense',
  'Think about the population',
  'Think of something fierce',
  'Discover the journey',
  'Some time you just need to be brave',
  '_ _ _ _! A mouse!',
  'Analyse the harbour',
];

const words = [
  { id: 1, length: 5, solution: ['H', '', '', '', 'Y'], solves: ["HAPPY", "HEAVY", "HARRY"] },
  { id: 2, length: 3, solution: [], solves: [] },
  { id: 3, length: 3, solution: [], solves: [] },
  { id: 4, length: 8, solution: [], solves: [] },
  { id: 5, length: 3, solution: [], solves: [] },
  { id: 6, length: 9, solution: ['B', '', 'T', '', '', 'T', 'I', '', ''], solves: ["BUTTRESS", "BITTERLY", "BARTLEBY"] },
  { id: 7, length: 5, solution: ['E', 'A', 'G', 'L', 'E'], solves: ["EAGLE"] },
  { id: 8, length: 4, solution: ['E', 'E', 'E', 'K'], solves: ["EEEK"] },
  { id: 9, length: 9, solution: [], solves: [] },
  { id: 10, length: 8, solution: [], solves: [] },
  { id: 11, length: 10, solution: [], solves: [] },
  { id: 12, length: 3, solution: [], solves: [] },
  { id: 13, length: 4, solution: [], solves: [] },
  { id: 14, length: 4, solution: [], solves: [] },
  { id: 15, length: 2, solution: [], solves: [] },
];

const WordInput = ({ letter, isRevealed }: { letter: string; isRevealed: boolean }) => (
  <div
    className={`flex items-center justify-center h-10 w-10 md:h-12 md:w-12 border-2 rounded-md text-xl md:text-2xl font-bold
    ${isRevealed ? 'border-primary/50 bg-primary/10 text-primary' : 'border-input bg-card'}
    `}
  >
    {letter}
  </div>
);

export default function CypherPage() {
  const [selectedWordId, setSelectedWordId] = useState<number>(7);
  const selectedWord = words.find(w => w.id === selectedWordId);

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex-shrink-0 flex items-center gap-4 p-4 border-b">
        <Puzzle className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter">
            Cypher Master
          </h1>
          <p className="text-sm text-muted-foreground">
            The decrambling and elimination grid.
          </p>
        </div>
      </header>
      
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-h-0">
        
        {/* Main Content: Grid & Hints */}
        <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-6 p-4 overflow-y-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Word Grid
              </CardTitle>
              <CardDescription>
                Select a word to see its potential solutions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {words.map(({ id, length, solution }) => (
                <div 
                  key={id} 
                  className={cn(
                    "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                    selectedWordId === id ? "bg-accent" : "hover:bg-accent/50"
                  )}
                  onClick={() => setSelectedWordId(id)}
                >
                  <div className="w-8 font-mono text-sm text-muted-foreground">
                    #{id}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length }, (_, i) => (
                      <WordInput
                        key={i}
                        letter={solution[i] || ''}
                        isRevealed={!!solution[i]}
                      />
                    ))}
                  </div>
                </div>
              ))}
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
        </div>

        {/* Splitter Panel */}
        <div className="hidden md:flex flex-col border-l bg-card min-h-0">
            <CardHeader className="flex-shrink-0">
                <CardTitle className="flex items-center gap-2">
                    <ListChecks className="h-5 w-5" />
                    Probabilistic Solver
                </CardTitle>
                <CardDescription>
                    Potential solutions for the selected word.
                </CardDescription>
            </CardHeader>

            <Separator />
            
            {selectedWord ? (
                <CardContent className="py-4 flex-grow overflow-y-auto">
                    <div className='space-y-3'>
                        <h3 className="font-semibold text-lg">
                            Word #{selectedWord.id} ({selectedWord.length} letters)
                        </h3>
                        {selectedWord.solves.length > 0 ? (
                            <ul className="space-y-2">
                                {selectedWord.solves.map((solve, index) => (
                                    <li key={index} className="flex items-center justify-between p-3 rounded-md bg-accent/50 hover:bg-accent/80 transition-colors">
                                        <span className="font-mono text-lg tracking-widest text-foreground">{solve}</span>
                                        <Badge variant={solve === selectedWord.solution.join('') ? "default" : "secondary"}>
                                            {solve === selectedWord.solution.join('') ? "Solved" : "Suggestion"}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center text-muted-foreground italic py-8">
                                <Search className="mx-auto h-8 w-8 mb-2" />
                                No potential solutions found yet.
                            </div>
                        )}
                    </div>
                </CardContent>
            ) : (
                <div className="flex-grow flex items-center justify-center text-muted-foreground">
                    <p>Select a word to begin.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

