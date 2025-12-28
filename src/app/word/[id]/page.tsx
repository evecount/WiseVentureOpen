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
import { Badge } from '@/components/ui/badge';
import { Binary, DatabaseZap, Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';

const ALGORITHMS = [
    {
        id: "BOB1",
        name: "BOB1: Brute-Force Solver",
        version: "1.0",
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

interface AlgorithmResult {
    id: string;
    name: string;
    version: string;
    icon: React.ElementType;
    words: string[];
}

export default function WordAnalysisPage() {
  const params = useParams();
  const wordId = parseInt(params.id as string, 10);
  const word = words.find((w) => w.id === wordId);
  const [results, setResults] = useState<AlgorithmResult[]>([]);

  useEffect(() => {
    if (!word) return;

    try {
        const allResults = JSON.parse(localStorage.getItem('algorithmResults') || '{}');
        const foundResults: AlgorithmResult[] = [];

        ALGORITHMS.forEach(algo => {
            if (allResults[algo.id] && allResults[algo.id][word.id]) {
                foundResults.push({
                    ...algo,
                    words: allResults[algo.id][word.id],
                });
            }
        });

        setResults(foundResults);
    } catch(e) {
        console.error("Failed to load results from localStorage", e);
    }
  }, [word]);


  if (!word) {
    notFound();
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Analysis for Word #{word.id}
        </h1>
        <p className="text-sm text-muted-foreground">
          A collection of candidate words from all solver algorithms.
        </p>
      </header>

      <div className="space-y-6">
        {results.map((result, index) => (
            <Card key={index}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <result.icon className="h-5 w-5" />
                        {result.name}
                    </CardTitle>
                    <CardDescription>
                        Version {result.version} found {result.words.length} candidates.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {result.words.map((candidate, i) => (
                            <Badge key={i} variant="outline" className="font-mono text-base">
                                {candidate}
                            </Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
        ))}
         {results.length === 0 && (
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">No candidate words found yet. Run an algorithm to populate this list.</p>
            </div>
         )}
      </div>
    </div>
  );
}
