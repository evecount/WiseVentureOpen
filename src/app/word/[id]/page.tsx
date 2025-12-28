
'use client';

import { useParams, notFound } from 'next/navigation';
import { words } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Binary, DatabaseZap, Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { AppHeader } from '@/components/layout/header';

const ALGORITHMS = [
    {
        id: "BOB_INTERLOCK_V1",
        name: "BOB1: Interlocking Solver",
        version: "1.0",
        icon: Binary,
    },
    {
        id: "BOB1",
        name: "BOB1: Brute-Force Solver",
        version: "1.0",
        icon: Binary,
    },
    {
        id: "BOB1.1",
        name: "BOB1: Brute-Force Solver",
        version: "1.1",
        icon: Binary,
    },
    {
        id: "BOB1.2",
        name: "BOB1: Brute-Force Solver",
        version: "2.0",
        icon: Binary,
    },
    {
        id: "BOB2",
        name: "BOB2: Index-Based Solver",
        version: "1.0",
        icon: DatabaseZap,
    },
    {
        id: "BOB3",
        name: "BOB3: Thematic Solver",
        version: "1.0",
        icon: Lightbulb,
    }
]

interface AlgorithmRun {
    timestamp: number;
    words: string[];
}

interface DisplayResult {
    runId: number;
    timestamp: number;
    algorithm: {
        id: string;
        name: string;
        version: string;
        icon: React.ElementType;
    };
    words: string[];
}

export default function WordAnalysisPage() {
  const params = useParams();
  const wordId = parseInt(params.id as string, 10);
  const word = words.find((w) => w.id === wordId);
  const [results, setResults] = useState<DisplayResult[]>([]);

  useEffect(() => {
    if (!word || typeof window === 'undefined') return;

    try {
        const allResults = JSON.parse(localStorage.getItem('algorithmResults') || '{}');
        const foundResults: DisplayResult[] = [];
        let runCounter = 1;

        Object.keys(allResults).forEach(algoId => {
            const algorithm = ALGORITHMS.find(a => a.id === algoId);
            if (algorithm && allResults[algoId][word.id]) {
                 const runs: AlgorithmRun[] = allResults[algoId][word.id];
                 runs.forEach(run => {
                     foundResults.push({
                         runId: runCounter++,
                         timestamp: run.timestamp,
                         algorithm: algorithm,
                         words: run.words,
                     });
                 });
            }
        });
        
        foundResults.sort((a, b) => b.timestamp - a.timestamp);
        setResults(foundResults);
    } catch(e) {
        console.error("Failed to load results from localStorage", e);
    }
  }, [word]);


  if (!word) {
    notFound();
  }

  return (
    <>
    <AppHeader />
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Analysis for Word #{word.id}
        </h1>
        <p className="text-sm text-muted-foreground">
          A collection of candidate words from all solver algorithms for the word "{word.word}".
        </p>
      </header>

      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Algorithm Results</CardTitle>
                <CardDescription>
                    Candidate words found by each solver algorithm for Word #{word.id}. Results are sorted by the most recent run.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {results.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Run</TableHead>
                                <TableHead className="w-[250px]">Algorithm</TableHead>
                                <TableHead className="w-[200px]">Timestamp</TableHead>
                                <TableHead>Candidate Words ({results.reduce((acc, r) => acc + r.words.length, 0)} total)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {results.map((result, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Badge variant="secondary">#{results.length - index}</Badge>
                                    </TableCell>
                                    <TableCell className="font-medium whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <result.algorithm.icon className="h-4 w-4" />
                                            <span>{result.algorithm.name} (v{result.algorithm.version})</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {format(new Date(result.timestamp), 'PPpp')}
                                    </TableCell>
                                    <TableCell>
                                        {result.words.length > 0 ? (
                                            <div className="flex flex-wrap gap-1 font-mono text-sm">
                                                {result.words.join(', ')}
                                            </div>
                                        ) : (
                                            <span className="text-muted-foreground">No words found.</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                        <p className="text-muted-foreground">No candidate words found yet. Run an algorithm to populate this list.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
