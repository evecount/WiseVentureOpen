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
import { Bot, LoaderCircle, Terminal, TriangleAlert, BookLock, Binary, GitBranch } from 'lucide-react';
import { findConstrainedWords } from '@/ai/flows/find-constrained-words';
import { words, lockedCells } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';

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

const ALGORITHM_ID = "BOB1";

export default function BOB1Page() {
  const [isRunning, setIsRunning] = useState(false);
  const [logOutput, setLogOutput] = useState<string[]>([]);
  const [aiError, setAiError] = useState<string | null>(null);
  const { toast } = useToast();

  const log = (message: string) => {
    setLogOutput((prev) => [...prev, message]);
  }

  const saveResults = (wordId: number, words: string[]) => {
    try {
        const existingResults = JSON.parse(localStorage.getItem('algorithmResults') || '{}');
        if (!existingResults[ALGORITHM_ID]) {
            existingResults[ALGORITHM_ID] = {};
        }
        existingResults[ALGORITHM_ID][wordId] = words;
        localStorage.setItem('algorithmResults', JSON.stringify(existingResults));
        log(`Saved ${words.length} results for Word #${wordId} to analysis page.`);
    } catch (e) {
        console.error("Failed to save results to localStorage", e);
        log("Error: Could not save results to analysis page.");
    }
  }

  const handleStartAlgorithm = async () => {
    setIsRunning(true);
    setLogOutput(['Starting brute-force algorithm...']);
    setAiError(null);

    try {
        const getConstraintCount = (word: typeof words[0]) => {
            const cells = wordIdToCells[word.id] || [];
            return cells.filter(cellId => !!lockedCells[cellId]).length;
        };

        const sortedWords = [...words].sort((a, b) => {
            const aConstraints = getConstraintCount(a);
            const bConstraints = getConstraintCount(b);
            
            // Prioritize by the sheer number of constraints
            if (bConstraints !== aConstraints) {
                return bConstraints - aConstraints;
            }
            
            // If constraint count is equal, check for "100% constrained"
            const aIsFull = aConstraints === a.length;
            const bIsFull = bConstraints === b.length;
            if (aIsFull && !bIsFull) return -1;
            if (!aIsFull && bIsFull) return 1;

            return 0; // Keep original order if equal
        });

        log('Prioritizing words with the most constraints.');

        for (const targetWord of sortedWords) {
            log(`-----`);
            log(`Analyzing Word #${targetWord.id} (Constraints: ${getConstraintCount(targetWord)} of ${targetWord.length})...`);

            const cellsForWord = wordIdToCells[targetWord.id] || [];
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
            
            log(`Found ${constraints.length} cell constraints for Word #${targetWord.id}.`);

            const pattern = targetWord.solution.map(l => l || '_').join('');
            log(`Using pattern: ${pattern}`);
            
            const result = await findConstrainedWords({
                length: targetWord.length,
                pattern,
                constraints,
            });

            log(`AI found ${result.words.length} possible candidates for Word #${targetWord.id}.`);
            if (result.words.length > 0) {
                 if (result.words.length <= 50) {
                    log(`Candidates: ${result.words.join(', ')}`);
                } else {
                    log(`Candidates: ${result.words.slice(0, 50).join(', ')}... (and ${result.words.length - 50} more)`);
                }
                saveResults(targetWord.id, result.words);
            }
        }
        
    } catch (e: any) {
        console.error(e);
        const errorMessage = e.message || 'An unknown AI error occurred.';
        setAiError(errorMessage);
        log(`Error: Failed to get AI suggestions. ${errorMessage}`);
        toast({
            variant: "destructive",
            title: "AI Error",
            description: "Could not find words. Check your API key and browser console.",
        });
    } finally {
        log('-----');
        log('Algorithm finished.');
        setIsRunning(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Binary className="h-5 w-5" />
            BOB1: Brute-Force Solver
          </CardTitle>
          <CardDescription>
            An algorithmic approach to solve the cypher by iterating through possibilities based on known constraints like word length and locked cells.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleStartAlgorithm} disabled={isRunning}>
            {isRunning ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Bot />
            )}
            <span>{isRunning ? 'Algorithm Running...' : 'Start Brute-Force Algorithm'}</span>
          </Button>

          <Alert className="mt-6">
            <GitBranch className="h-4 w-4" />
            <AlertTitle>Algorithm v1.0</AlertTitle>
            <AlertDescription>
                A brute-force approach that prioritizes words with the highest number of 'NOT' constraints. It uses an AI model to find all possible English words that fit the known length, pattern, and negative constraints for each prioritized word.
            </AlertDescription>
          </Alert>

          <div className="mt-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Terminal className="h-5 w-5" />
                Algorithm Log
            </h3>
            {aiError && (
                 <Alert variant="destructive" className="my-4">
                    <TriangleAlert className="h-4 w-4" />
                    <AlertTitle>AI Communication Error</AlertTitle>
                    <AlertDescription className="font-mono text-xs break-all">
                        {aiError}
                    </AlertDescription>
                </Alert>
            )}
            <ScrollArea className="h-64">
              <div className="mt-2 rounded-lg bg-muted p-4 font-mono text-sm text-muted-foreground">
                {logOutput.length > 0 ? (
                  logOutput.map((line, index) => <p key={index}>&gt; {line}</p>)
                ) : (
                  <p>&gt; Waiting for algorithm to start...</p>
                )}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <BookLock className="h-5 w-5" />
                Locked Cell Constraints
            </CardTitle>
            <CardDescription>
                A complete list of all 176 cells in the puzzle and their "NOT" constraints.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <ScrollArea className="h-96">
                <Table>
                    <TableHeader className="sticky top-0 bg-card">
                        <TableRow>
                            <TableHead className="w-1/3">Cell ID</TableHead>
                            <TableHead className="w-2/3">Constraint (NOT)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allPuzzleCells.map((cellId) => (
                            <TableRow key={cellId}>
                                <TableCell className="font-mono uppercase">{cellId}</TableCell>
                                <TableCell className="font-mono font-bold text-destructive">
                                    {lockedCells[cellId] || '-'}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
