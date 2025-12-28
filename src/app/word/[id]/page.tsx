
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
import { Binary } from 'lucide-react';

export default function WordAnalysisPage() {
  const params = useParams();
  const wordId = parseInt(params.id as string, 10);
  const word = words.find((w) => w.id === wordId);

  if (!word) {
    notFound();
  }
  
  // Placeholder data for algorithm results
  const algorithmResults = [
      {
          algorithm: "BOB1: Brute-Force Solver",
          version: "1.0",
          words: ["EXAMPLE", "ANOTHER", "SAMPLE"],
          icon: Binary,
      }
  ]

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
        {algorithmResults.map((result, index) => (
            <Card key={index}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <result.icon className="h-5 w-5" />
                        {result.algorithm}
                    </CardTitle>
                    <CardDescription>
                        Version {result.version}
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
         {algorithmResults.length === 0 && (
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">No candidate words found yet. Run an algorithm to populate this list.</p>
            </div>
         )}
      </div>
    </div>
  );
}
