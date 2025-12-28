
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
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppHeader } from '@/components/layout/header';

const algorithms = [
  {
    id: 'BOB1',
    name: 'BOB1: Interlocking Word Solver',
    icon: Binary,
    description: 'An AI-powered solver that finds word pairs (Word #10 and #14) based on complex structural and relational rules.',
    href: '/BOB1',
    versions: [
      {
        version: '1.0',
        id: 'BOB_INTERLOCK_V1',
        notes: 'Initial version. Uses the `solveInterlockingWords` AI flow to find pairs that satisfy the logic table.',
      },
    ],
  },
  {
    id: 'BOB2',
    name: 'BOB2: Index-Based Solver',
    icon: DatabaseZap,
    description: 'Uses a pre-built JSON index (`word-index.json`) mapping hints to words of specific lengths. It scores candidates against the current solution.',
    href: '/BOB2',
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
    href: '/BOB3',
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
    <>
    <AppHeader />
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
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="flex items-center gap-3">
                            <algo.icon className="h-6 w-6" />
                            {algo.name}
                        </CardTitle>
                        <CardDescription className="mt-1">{algo.description}</CardDescription>
                    </div>
                    <Button asChild>
                        <Link href={algo.href}>
                            Go to Solver
                        </Link>
                    </Button>
                </div>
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
    </>
  );
}
