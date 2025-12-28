
'use client';

import { useState } from 'react';
import { words } from '@/lib/data';
import wordIndex from '@/lib/word-index.json';
import type { Word } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Check, Frown, HelpCircle } from 'lucide-react';
import { AppHeader } from '@/components/layout/header';

// A simple placeholder for scoring logic
const scoreCandidate = (candidate: string, solution: string) => {
    let score = 0;
    let conflicts = 0;
    for (let i = 0; i < candidate.length; i++) {
        if (solution[i] && solution[i] === candidate[i]) {
            score++;
        } else if (solution[i] && solution[i] !== candidate[i]) {
            conflicts++;
        }
    }
    // Very basic scoring: prioritize matches, heavily penalize conflicts
    if (conflicts > 0) return -1;
    return score;
}


export default function BOB2Page() {
  const [selectedWord, setSelectedWord] = useState<Word | null>(words[0]);

  const getCandidatesForWord = (word: Word) => {
    const candidates: {word: string, hint: string}[] = [];
    const wordLength = word.word.length;
    wordIndex.forEach(hintGroup => {
        const wordsForLength = hintGroup.words[wordLength.toString() as keyof typeof hintGroup.words] || [];
        wordsForLength.forEach(w => {
            candidates.push({ word: w.toUpperCase(), hint: hintGroup.hint });
        });
    });
    return candidates;
  }

  return (
    <>
    <AppHeader />
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
       <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          BOB2: Index-Based Solver
        </h1>
        <p className="text-sm text-muted-foreground">
          A strategic approach using a word index and scoring to solve the cypher.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: Solution Board */}
        <div className="md:col-span-1 space-y-4">
            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle>Solution Board</CardTitle>
                    <CardDescription>Select a word to see candidates.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[60vh]">
                        <div className="space-y-2 pr-4">
                        {words.map((word) => (
                            <Button
                                key={word.id}
                                variant={selectedWord?.id === word.id ? "default" : "outline"}
                                className="w-full justify-start h-auto p-2"
                                onClick={() => setSelectedWord(word)}
                            >
                                <Badge variant="secondary" className="mr-3">#{word.id.toString().padStart(2, '0')}</Badge>
                                <div className="flex gap-1 font-mono text-lg">
                                    {Array.from({length: word.word.length}).map((_, i) => (
                                        <span key={i} className="flex items-center justify-center h-8 w-6 border-b-2">
                                            {word.word[i]}
                                        </span>
                                    ))}
                                </div>
                            </Button>
                        ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>

        {/* Column 2 & 3: Candidate Words */}
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Candidate Words for Word #{selectedWord?.id.toString().padStart(2, '0')}</CardTitle>
                    <CardDescription>
                        Possible solutions from the word index, scored against the current grid.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {selectedWord ? (
                        <ScrollArea className="h-[70vh]">
                             <div className="space-y-2 pr-4">
                                {getCandidatesForWord(selectedWord)
                                .map(candidate => ({
                                    ...candidate,
                                    score: scoreCandidate(candidate.word, selectedWord.word),
                                }))
                                .sort((a, b) => b.score - a.score)
                                .map((scoredCandidate, index) => (
                                    <div key={index} className={cn("flex items-center justify-between p-2 rounded-md", scoredCandidate.score > 0 ? 'bg-green-500/10' : 'bg-muted/50')}>
                                        <div>
                                            <p className="font-mono text-lg tracking-widest">{scoredCandidate.word}</p>
                                            <p className="text-xs text-muted-foreground">{scoredCandidate.hint}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {scoredCandidate.score > 0 && <Check className="h-5 w-5 text-green-500" />}
                                            {scoredCandidate.score === -1 && <Frown className="h-5 w-5 text-destructive" />}
                                            {scoredCandidate.score === 0 && <HelpCircle className="h-5 w-5 text-amber-500" />}
                                            <Badge variant={scoredCandidate.score > 0 ? "default" : "secondary"}>
                                                Score: {scoredCandidate.score}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </ScrollArea>
                    ) : (
                        <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
                            <p className="text-muted-foreground">Select a word to see candidates.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
    </>
  );
}
