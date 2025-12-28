'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bot, LoaderCircle, Terminal, GitBranch, Lock } from 'lucide-react';
import { findConstrainedWords } from '@/ai/flows/find-constrained-words';
import { words, lockedCells } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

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
    [ 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10'].forEach(c => addCellToWord(4, c));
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

interface LogEntry {
    type: 'info' | 'error' | 'success' | 'system';
    message: string;
    wordId?: number;
    wordCount?: number;
}

const ALGORITHM_ID = "BOB1.2";

export default function BOB1Page() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [log, setLog] = useState<LogEntry[]>([]);
    const { toast } = useToast();

    const appendLog = (entry: LogEntry) => {
        setLog(prev => [...prev, entry]);
    };

    const sortedWords = useMemo(() => {
        return [...words].sort((a, b) => {
            const aCells = wordIdToCells[a.id] || [];
            const bCells = wordIdToCells[b.id] || [];
            const aConstraintCount = aCells.filter(cell => lockedCells[cell]).length;
            const bConstraintCount = bCells.filter(cell => lockedCells[cell]).length;
            const aPercentage = a.length > 0 ? (aConstraintCount / a.length) * 100 : 0;
            const bPercentage = b.length > 0 ? (bConstraintCount / b.length) * 100 : 0;
            
            if (bPercentage !== aPercentage) {
              return bPercentage - aPercentage;
            }
            // If percentages are equal, prioritize shorter words, as they are often easier to solve
            return a.length - b.length;
        });
    }, []);

    const saveResults = (wordId: number, foundWords: string[]) => {
        try {
            const allResults = JSON.parse(localStorage.getItem('algorithmResults') || '{}');
            if (!allResults[ALGORITHM_ID]) {
                allResults[ALGORITHM_ID] = {};
            }
            if (!allResults[ALGORITHM_ID][wordId]) {
                allResults[ALGORITHM_ID][wordId] = [];
            }

            const newRun = {
                timestamp: Date.now(),
                words: foundWords,
            };

            allResults[ALGORITHM_ID][wordId].push(newRun);

            localStorage.setItem('algorithmResults', JSON.stringify(allResults));
        } catch (e) {
            console.error("Failed to save to localStorage", e);
        }
    };


    const handleStart = async () => {
        setIsAnalyzing(true);
        setLog([{ type: 'system', message: `Starting ${ALGORITHM_ID}: Brute-Force Solver...` }]);

        for (const word of sortedWords) {
            appendLog({ type: 'info', message: `Analyzing Word #${word.id} (Length: ${word.length})`, wordId: word.id });

            try {
                const cellsForWord = wordIdToCells[word.id] || [];
                let constraints = cellsForWord.reduce((acc, cell, index) => {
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

                let letterRelationships: { indexA: number; indexB: number }[] | undefined = undefined;

                if (word.id === 10) {
                    // Helper to add a negative constraint
                    const addConstraint = (index: number, letter: string) => {
                        const constraint = constraints.find(c => c.index === index);
                        if (constraint) {
                            if (!constraint.not.includes(letter)) constraint.not.push(letter);
                        } else {
                            constraints.push({ index, not: [letter] });
                        }
                    };
                    
                    // The second (index 1) and tenth (index 9) letters are not 'Z'.
                    addConstraint(1, 'Z');
                    addConstraint(9, 'Z');

                    // The third (index 2) and fourth (index 3) letters are not 'G'.
                    addConstraint(2, 'G');
                    addConstraint(3, 'G');

                    // The third and fourth letters are the same.
                    letterRelationships = [{ indexA: 2, indexB: 3 }];
                }


                const pattern = word.solution.map(l => l || '_').join('');

                const result = await findConstrainedWords({
                    length: word.length,
                    pattern,
                    constraints,
                    letterRelationships,
                });

                if (result.words.length > 0) {
                    saveResults(word.id, result.words);
                    appendLog({
                        type: 'success',
                        message: `Found ${result.words.length} candidates: ${result.words.slice(0, 50).join(', ')}${result.words.length > 50 ? '...' : ''}`,
                        wordId: word.id,
                        wordCount: result.words.length
                    });
                } else {
                     appendLog({
                        type: 'info',
                        message: `No words found for Word #${word.id}.`,
                        wordId: word.id,
                        wordCount: 0
                    });
                }

            } catch (e: any) {
                console.error(e);
                const errorMessage = e.message || 'An unknown error occurred.';
                appendLog({ type: 'error', message: `Error analyzing Word #${word.id}: ${errorMessage}`, wordId: word.id });
                toast({
                    variant: "destructive",
                    title: `AI Error for Word #${word.id}`,
                    description: "Could not find words. Check API key and console.",
                });
            }
             await new Promise(resolve => setTimeout(resolve, 500));
        }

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
        <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
            <header>
                <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
                BOB1: Brute-Force Solver
                </h1>
                <p className="text-sm text-muted-foreground">
                An intelligent brute-force approach to the cypher, prioritizing by constraints.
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
                                <CardDescription>The current logic driving the BOB1 solver.</CardDescription>
                            </div>
                             <Badge variant="outline">v2</Badge>
                        </CardHeader>
                        <CardContent className="prose prose-sm dark:prose-invert text-card-foreground">
                           <p>
                                This brute-force method intelligently prioritizes words with the highest number of "NOT" constraints. It calls a robust AI model, instructing it to be meticulous and consider a wide vocabulary (including informal words) to find all possible English words that fit the pattern and negative constraints.
                           </p>
                           <p><strong>v2 Update:</strong> The AI flow now supports defining relationships between letters (e.g., index 2 must equal index 3). This is currently hardcoded for Word #10 to test the new logic.</p>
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
                                        Start Brute-Force Algorithm
                                    </>
                                )}
                            </Button>
                            <ScrollArea className="h-96 w-full mt-4 p-4 border rounded-md font-mono text-sm">
                                {log.map((entry, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <span className="text-muted-foreground">
                                            {entry.wordId ? `W${entry.wordId.toString().padStart(2,'0')}:` : 'SYS:'}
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
    );
}
