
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
import { Bot, LoaderCircle, Terminal, GitBranch, Lock } from 'lucide-react';
import { solveInterlockingWords } from '@/ai/flows/solve-interlocking-words';
import { words, lockedCells } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Word } from '@/lib/types';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/header';

interface LogEntry {
    type: 'info' | 'error' | 'success' | 'system';
    message: string;
}

const ALGORITHM_ID = "BOB_INTERLOCK_V1";

const getWordConstraints = (word: Word | undefined) => {
    if (!word) {
        return { pattern: '', constraints: [] };
    }
    const constraints = word.coordinates.reduce((acc, cell, index) => {
        const lockedLetter = lockedCells[cell];
        if (lockedLetter) {
            // Find if a constraint for this index already exists
            const existingConstraint = acc.find(c => c.index === index);
            if (existingConstraint) {
                // Add the letter to the 'not' array if it's not already there
                if (!existingConstraint.not.includes(lockedLetter)) {
                    existingConstraint.not.push(lockedLetter);
                }
            } else {
                // Create a new constraint for this index
                acc.push({ index, not: [lockedLetter] });
            }
        }
        return acc;
    }, [] as { index: number; not: string[] }[]);

    const pattern = word.word.split('').map(l => l || '_').join('');
    return { pattern, constraints };
};


const saveResultsToLocalStorage = (wordId: number, words: string[]) => {
    try {
        const allResults = JSON.parse(localStorage.getItem('algorithmResults') || '{}');
        if (!allResults[ALGORITHM_ID]) {
            allResults[ALGORITHM_ID] = {};
        }
        if (!allResults[ALGORITHM_ID][wordId]) {
            allResults[ALGORITHM_ID][wordId] = [];
        }
        allResults[ALGORITHM_ID][wordId].push({
            timestamp: Date.now(),
            words: words,
        });

        localStorage.setItem('algorithmResults', JSON.stringify(allResults));
    } catch (e) {
        console.error("Failed to save to localStorage", e);
    }
}


export default function BOB1Page() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [log, setLog] = useState<LogEntry[]>([]);
    const { toast } = useToast();

    const appendLog = (entry: LogEntry) => {
        setLog(prev => [...prev, entry]);
    };

    const handleStart = async () => {
        setIsAnalyzing(true);
        setLog([{ type: 'system', message: `Starting ${ALGORITHM_ID}: Interlocking Word Solver...` }]);

        const word10 = words.find(w => w.id === 10);
        const word14 = words.find(w => w.id === 14);

        if (!word10 || !word14) {
            appendLog({ type: 'error', message: 'Could not find Word #10 or Word #14 in data.' });
            setIsAnalyzing(false);
            return;
        }

        appendLog({ type: 'info', message: 'Analyzing Word #10 and Word #14.' });

        try {
            const word10Data = getWordConstraints(word10);
            const word14Data = getWordConstraints(word14);

            appendLog({ type: 'info', message: `Word #10 Pattern: ${word10Data.pattern}`});
            appendLog({ type: 'info', message: `Word #14 Pattern: ${word14Data.pattern}`});

            const result = await solveInterlockingWords({
                word10_pattern: word10Data.pattern as string & { length: 10 },
                word10_constraints: word10Data.constraints,
                word14_pattern: word14Data.pattern as string & { length: 5 },
                word14_constraints: word14Data.constraints,
            });

            if (result.solutions.length > 0) {
                const solutionPairs = result.solutions.map(s => `{${s.word10}, ${s.word14}}`).join(', ');
                appendLog({
                    type: 'success',
                    message: `Found ${result.solutions.length} solution pair(s): ${solutionPairs}`,
                });
                
                const wordsFor10 = result.solutions.map(s => s.word10);
                const wordsFor14 = result.solutions.map(s => s.word14);
                saveResultsToLocalStorage(10, wordsFor10);
                saveResultsToLocalStorage(14, wordsFor14);

                appendLog({ type: 'info', message: `Results saved. See them in the 'Word Analysis' page.` });


            } else {
                 appendLog({
                    type: 'info',
                    message: `No interlocking solution pairs found.`,
                });
            }

        } catch (e: any) {
            console.error(e);
            const errorMessage = e.message || 'An unknown error occurred.';
            appendLog({ type: 'error', message: `Error during analysis: ${errorMessage}` });
            toast({
                variant: "destructive",
                title: `AI Error`,
                description: "Could not solve. Check API key and console.",
            });
        }
         await new Promise(resolve => setTimeout(resolve, 500));

        appendLog({ type: 'system', message: 'Analysis complete.' });
        setIsAnalyzing(false);
    };
    
    const getBadgeVariant = (value: string) => {
        if (['B', 'E'].includes(value)) return 'destructive';
        if (value === 'G') return 'default';
        if (value === 'J') return 'accent';
        return 'secondary';
    };


    return (
        <>
        <AppHeader />
        <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
            <header>
                <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
                BOB: Interlocking Word Solver
                </h1>
                <p className="text-sm text-muted-foreground">
                An AI-powered solver that finds word pairs based on complex structural and relational rules.
                </p>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader className="flex flex-row items-start justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2">
                                    <GitBranch className="h-5 w-5" />
                                   Algorithm Version
                                </CardTitle>
                                <CardDescription>The current logic driving the interlocking solver.</CardDescription>
                            </div>
                             <Badge variant="outline">{ALGORITHM_ID}</Badge>
                        </CardHeader>
                        <CardContent className="prose prose-sm dark:prose-invert text-card-foreground">
                           <p>
                               This version of the solver focuses on finding an interlocking pair of words: a 10-letter **Word #10** and a 5-letter **Word #14**. It uses the `solveInterlockingWords` AI flow.
                           </p>
                           <strong>Current Logic:</strong>
                           <ul>
                                <li>Word #10 (10 letters): Based on Word #10 from the grid.</li>
                                <li>Word #14 (5 letters): Based on Word #14 from the grid.</li>
                                <li>The AI attempts to find solution pairs that satisfy all the complex rules defined in the <Link href="/new">Interlocking Word Logic Table</Link>.</li>
                           </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Terminal className="h-5 w-5" />
                                Algorithm Log
                            </CardTitle>
                            <CardDescription>
                                A real-time log of the AI&apos;s analysis process.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button onClick={handleStart} disabled={isAnalyzing}>
                                {isAnalyzing ? (
                                    <>
                                        <LoaderCircle className="animate-spin" />
                                        <span>Analyzing...</span>
                                    </>
                                ) : (
                                    <>
                                        <Bot className="mr-2" />
                                        Start Interlocking Solver
                                    </>
                                )}
                            </Button>
                            <ScrollArea className="h-96 w-full mt-4 p-4 border rounded-md font-mono text-sm">
                                {log.map((entry, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <span className="text-muted-foreground">
                                           SYS:
                                        </span>
                                        <p className={
                                            entry.type === 'error' ? 'text-destructive' :
                                            entry.type === 'success' ? 'text-green-400' :
                                            entry.type === 'system' ? 'text-amber-400' : ''
                                        }>
                                            {entry.message}
                                        </p>
                                    </div>
                                ))}
                                {log.length === 0 && (
                                    <p className="text-muted-foreground">Log is empty. Click the button to start the analysis.</p>
                                )}
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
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
                </div>
            </div>
        </div>
        </>
    );
}
