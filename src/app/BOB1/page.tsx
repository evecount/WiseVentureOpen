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
import { Bot, LoaderCircle, Terminal } from 'lucide-react';

export default function BOB1Page() {
  const [isRunning, setIsRunning] = useState(false);
  const [logOutput, setLogOutput] = useState<string[]>([]);

  const handleStartAlgorithm = async () => {
    setIsRunning(true);
    setLogOutput(['Starting brute-force algorithm...']);

    // Simulate a long-running process
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLogOutput((prev) => [...prev, 'Analyzing Word 1 based on constraints...']);

    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLogOutput((prev) => [...prev, 'Found 5 possible candidates for Word 1.']);
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLogOutput((prev) => [...prev, 'Cross-referencing with intersections...']);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLogOutput((prev) => [...prev, 'Algorithm finished. No definitive solution found with current logic.']);

    setIsRunning(false);
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>BOB1: Brute-Force Solver</CardTitle>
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

          <div className="mt-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Terminal className="h-5 w-5" />
                Algorithm Log
            </h3>
            <div className="mt-2 h-64 overflow-y-auto rounded-lg bg-muted p-4 font-mono text-sm text-muted-foreground">
              {logOutput.length > 0 ? (
                logOutput.map((line, index) => <p key={index}>&gt; {line}</p>)
              ) : (
                <p>&gt; Waiting for algorithm to start...</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
