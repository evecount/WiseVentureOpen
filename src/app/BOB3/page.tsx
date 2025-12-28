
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { hints, words } from '@/lib/data';
import { BrainCircuit, LoaderCircle, Lightbulb } from 'lucide-react';
import type { Word } from '@/lib/types';
import { AppHeader } from '@/components/layout/header';

export default function BOB3Page() {
  const [theme, setTheme] = useState('');
  const [hintMappings, setHintMappings] = useState<Record<string, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysisResult('AI analysis is in progress...');
    // Placeholder for AI call
    setTimeout(() => {
        setAnalysisResult('AI analysis would appear here based on the theme and hint mappings.');
        setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <>
    <AppHeader />
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          BOB3: Thematic Solver
        </h1>
        <p className="text-sm text-muted-foreground">
          Use thematic reasoning to associate hints with words and solve the cypher.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left column for controls */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>1. Define the Central Theme</CardTitle>
              <CardDescription>
                Enter your hypothesis for the overall theme or location (e.g., "Gardens by the Bay").
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="Enter theme here..."
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                disabled={isAnalyzing}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Map Hints to Words</CardTitle>
              <CardDescription>
                Associate each hint with a word from the puzzle grid.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {hints.map((hint, index) => (
                <div key={index} className="grid grid-cols-3 items-center gap-4">
                  <div className="col-span-2">
                    <p className="text-sm">
                      <span className="text-muted-foreground">Hint #{index + 1}:</span> "{hint}"
                    </p>
                  </div>
                  <Select
                    value={hintMappings[hint]?.toString()}
                    onValueChange={(value) => {
                      setHintMappings((prev) => ({ ...prev, [hint]: Number(value) }));
                    }}
                    disabled={isAnalyzing}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Word #" />
                    </SelectTrigger>
                    <SelectContent>
                      {words.map((word: Word) => (
                        <SelectItem key={word.id} value={word.id.toString()}>
                          Word #{word.id} ({word.word.length} letters)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column for analysis */}
        <div className="space-y-6">
           <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary"/>
                        3. AI Thematic Analysis
                    </CardTitle>
                    <CardDescription>
                        Ask the AI to analyze your theme and mappings to suggest words.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Button onClick={handleAnalyze} disabled={isAnalyzing || !theme} className="w-full">
                        {isAnalyzing ? (
                            <LoaderCircle className="animate-spin" />
                        ) : (
                            <Lightbulb />
                        )}
                        <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Theme'}</span>
                     </Button>

                     <div className="mt-6">
                        {analysisResult ? (
                            <div className="prose prose-sm max-w-none dark:prose-invert text-card-foreground p-4 bg-muted rounded-lg">
                                {analysisResult}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                                <p className="text-muted-foreground">AI analysis will appear here...</p>
                            </div>
                        )}
                     </div>
                </CardContent>
           </Card>
        </div>
      </div>
    </div>
    </>
  );
}
