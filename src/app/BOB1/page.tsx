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
import { Textarea } from '@/components/ui/textarea';
import { Wand2, LoaderCircle, SquareCheck } from 'lucide-react';

export default function BOB1Page() {
  const [isSolving, setIsSolving] = useState(false);
  const [logOutput, setLogOutput] = useState<string[]>([]);
  const [solution, setSolution] = useState<string[] | null>(null);

  const handleStartSolver = () => {
    setIsSolving(true);
    setLogOutput(['Solver started...']);
    // In the future, this will trigger the brute-force algorithm.
    // For now, we'll just simulate a delay.
    setTimeout(() => {
      setIsSolving(false);
      setLogOutput(prev => [...prev, 'Solver finished (simulation).']);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          BOB1: Brute-Force Solver
        </h1>
        <p className="text-sm text-muted-foreground">
          An algorithmic approach to solve the cypher by iterating through all possibilities.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Controls & Status</CardTitle>
              <CardDescription>Start the solver and monitor its progress.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={handleStartSolver} disabled={isSolving} className="w-full">
                {isSolving ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  <Wand2 />
                )}
                <span>{isSolving ? 'Solving...' : 'Start Solver'}</span>
              </Button>
              <Textarea
                readOnly
                value={logOutput.join('\n')}
                placeholder="Solver logs will appear here..."
                className="h-64 font-mono text-xs"
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <SquareCheck className="h-5 w-5 text-primary" />
                    Solution Grid
                </CardTitle>
                <CardDescription>
                    The final solution will be displayed here once found.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {solution ? (
                    <div>{/* Placeholder for the final grid display */}</div>
                ) : (
                    <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
                        <p className="text-muted-foreground">Waiting for solution...</p>
                    </div>
                )}
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
