
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Binary, DatabaseZap, Lightbulb } from 'lucide-react';

const algorithms = [
  {
    id: 'BOB1',
    name: 'BOB1: Brute-Force Solver',
    icon: Binary,
    description: 'An intelligent brute-force approach that sends word length, pattern, and negative constraints to an AI to find all possible matching English words.',
    versions: [
      {
        version: '2.0',
        id: 'BOB1.2',
        notes: 'Adds support for letterRelationships, allowing the AI to find words where letters at different positions must be the same. This is currently hardcoded for Word #10.',
      },
      {
        version: '1.1',
        id: 'BOB1.1',
        notes: 'Introduced an intelligent sorting order, prioritizing words with a higher percentage of locked cells. Shorter words are used as a tie-breaker.',
      },
      {
        version: '1.0',
        id: 'BOB1',
        notes: 'Initial version. Iterated through words in their default order and called the `findConstrainedWords` flow.',
      },
    ],
  },
    {
    id: 'BOB2',
    name: 'BOB2: Index-Based Solver',
    icon: DatabaseZap,
    description: 'Uses a pre-built JSON index (`word-index.json`) mapping hints to words of specific lengths. It scores candidates against the current solution.',
    versions: [
        {
            version: '1.0',
            id: 'BOB2',
            notes: 'Initial version. Allows selecting a word and shows all possible candidates from the index, with a score based on matches and conflicts.',
        }
    ]
  },
    {
    id: 'BOB3',
    name: 'BOB3: Thematic Solver',
    icon: Lightbulb,
    description: 'A conceptual solver where the user provides a central theme (e.g., "Gardens by the Bay") and maps hints to words. An AI then analyzes the theme\'s plausibility.',
     versions: [
        {
            version: '1.0',
            id: 'BOB3',
            notes: 'Initial version. UI allows theme input and hint-to-word mapping. The AI analysis is currently a placeholder.',
        }
    ]
  },
];

export default function AlgorithmsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Algorithm Directory
        </h1>
        <p className="text-sm text-muted-foreground">
          A version history and description of each cypher-solving algorithm.
        </p>
      </header>
      <div className="space-y-8">
        {algorithms.map((algo) => (
          <Card key={algo.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <algo.icon className="h-6 w-6" />
                {algo.name}
              </CardTitle>
              <CardDescription>{algo.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h3 className="font-semibold text-lg">Version History</h3>
                <Separator />
                <div className="space-y-4">
                    {algo.versions.map(version => (
                        <div key={version.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 p-3 bg-muted/50 rounded-lg">
                            <div className="md:col-span-1">
                                <Badge variant="secondary">Version {version.version}</Badge>
                                <p className="text-xs font-mono text-muted-foreground mt-1">ID: {version.id}</p>
                            </div>
                            <div className="md:col-span-3">
                                <p className="text-sm">{version.notes}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
