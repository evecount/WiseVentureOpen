
import { words } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AppHeader } from '@/components/layout/header';

export default function WordAnalysisDirectory() {
  return (
    <>
    <AppHeader />
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Word Analysis Directory
        </h1>
        <p className="text-sm text-muted-foreground">
          Select a word to see a detailed analysis and candidate solutions.
        </p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {words.map((word) => (
          <Card key={word.id}>
            <CardHeader>
              <CardTitle>Word #{word.id}</CardTitle>
              <CardDescription>{word.word.length} letters</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href={`/word/${word.id}`}>
                  Analyze Word
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
    </>
  );
}
