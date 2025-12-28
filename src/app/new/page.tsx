
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle } from 'lucide-react';
import { AppHeader } from '@/components/layout/header';

const word1Rules = [
    { rule: "The 2nd and 10th letters must be identical (The 'Key').", valid: true },
    { rule: "The 3rd and 4th letters must be identical (The 'Double').", valid: true },
    { rule: "Letters at positions 5, 7, 8, 9 must be unique.", valid: true },
    { rule: "The unique set (5,7,8,9) cannot contain the 'Key' or 'Double' letter.", valid: true },
];

const word2Rules = [
    { rule: "The 3rd letter must be the 'Key' from Word 1.", valid: true },
    { rule: "The 2nd and 5th letters must be identical (The 'Alpha').", valid: true },
    { rule: "Letters at 1, 3, 4 cannot be the 'Alpha' letter.", valid: true },
    { rule: "The 'Key' (at L3) is the ONLY letter shared with Word 1.", valid: true },
    { rule: "The 1st letter must not be 'I'.", valid: false, isConstraint: true },
];


export default function NewPage() {
  return (
    <>
    <AppHeader />
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">
          Interlocking Word Logic
        </h1>
        <p className="text-sm text-muted-foreground">
          A visual representation of the core rules for the interlocking word solver.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Word 1 (10 Letters)</CardTitle>
            <CardDescription>Rules that the first word must adhere to.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {word1Rules.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <p className="text-sm">{item.rule}</p>
                </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Word 2 (5 Letters)</CardTitle>
            <CardDescription>Rules for the second word and its relationship to the first.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
             {word2Rules.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                    {item.isConstraint ? (
                        <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                    ) : (
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    )}
                    <p className="text-sm">{item.rule}</p>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
