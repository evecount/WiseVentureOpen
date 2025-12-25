
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Puzzle } from 'lucide-react';

const hints = [
  'Observe the colour',
  'Follow the rules',
  'Think about growth',
  'Think of royalty',
  'You may find it in children\'s books',
  'Zero in on the humour',
  'Something is dense',
  'Think about the population',
  'Think of something fierce',
  'Discover the journey',
  'Some time you just need to be brave',
  '_ _ _ _! A mouse!',
  'Analyse the harbour',
];

const words = [
  { id: 1, length: 5, solution: ['H', '', '', '', 'Y'] },
  { id: 2, length: 3, solution: [] },
  { id: 3, length: 3, solution: [] },
  { id: 4, length: 8, solution: [] },
  { id: 5, length: 3, solution: [] },
  { id: 6, length: 9, solution: ['B', '', 'T', '', '', 'T', 'I', '', ''] },
  { id: 7, length: 5, solution: ['E', 'A', 'G', 'L', 'E'] },
  { id: 8, length: 4, solution: ['E', 'E', 'E', 'K'] },
  { id: 9, length: 9, solution: [] },
  { id: 10, length: 8, solution: [] },
  { id: 11, length: 10, solution: [] },
  { id: 12, length: 3, solution: [] },
  { id: 13, length: 4, solution: [] },
  { id: 14, length: 4, solution: [] },
  { id: 15, length: 2, solution: [] },
];

const WordInput = ({ letter, isRevealed }: { letter: string; isRevealed: boolean }) => (
  <div
    className={`flex items-center justify-center h-12 w-12 border-2 rounded-md text-2xl font-bold
    ${isRevealed ? 'border-primary/50 bg-primary/10 text-primary' : 'border-input bg-card'}
    `}
  >
    {letter}
  </div>
);

export default function CypherPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-6">
      <header className="flex items-center gap-4">
        <Puzzle className="h-10 w-10 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tighter">
            Cypher Master
          </h1>
          <p className="text-muted-foreground">
            The decrambling and elimination grid.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Word Grid
              </CardTitle>
              <CardDescription>
                Fill in the letters for the 15 words based on the rules and
                hints.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {words.map(({ id, length, solution }) => (
                <div key={id} className="flex items-center gap-2">
                  <div className="w-8 font-mono text-sm text-muted-foreground">
                    #{id}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length }, (_, i) => (
                      <WordInput
                        key={i}
                        letter={solution[i] || ''}
                        isRevealed={!!solution[i]}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Hints
              </CardTitle>
              <CardDescription>
                12 available hints for the 15 words. Which one goes where?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hints.map((hint, i) => (
                  <Badge key={i} variant="outline" className="text-sm">
                    {hint}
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
