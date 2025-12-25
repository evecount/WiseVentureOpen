
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Puzzle } from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';
import { hints } from '@/lib/data';

// A simplified representation of the grid from the image
const puzzleGrid = [
    // Row 1
    ['B', {v: null, c: 'purple'}, {v: 'C1'}, {v: 27}, {v: 31, b: true}, {v: 37}, {v: 36}, {v: 16}, {v: 26}, {v: 'T', c: 'blue'}, {v: 1}, {v: 41}, {v: 'L1'}, {v: null, c: 'gray'}, {v: null, c: 'red'}],
    // Row 2
    ['E', {v: 'Z', c: 'purple'}, {v: 'Z', c: 'purple'}, {v: 'Z', c: 'purple'}, {v: 'D2'}, {v: 44}, {v: 34}, {v: 10}, {v: 43}, {v: 8}, {v: 12}, {v: 30}, {v: 'L2'}, {v: null, c: 'red'}, {v: 'B', c: 'red'}],
    // Row 3
    ['G', {v: 'A3'}, {v: 10}, {v: 'E', c: 'pink'}, {v: 42}, {v: 'E1'}, {v: 'E', c: 'pink'}, {v: 'G3'}, {v: 'K', c: 'purple'}, {v: 13}, {v: 'J3'}, {v: 'B', c: 'red'}, {v: 'L3'}, {v: 'M', c: 'blue'}, {v: 'U', c: 'blue'}],
    // Row 4
    ['J', {v: 'A4'}, {v: 28}, {v: 20}, {v: 41}, {v: 29}, {v: 7}, {v: 39}, {v: 44}, {v: 25}, {v: 40}, {v: 45}, {v: 'G', c: 'pink'}, {v: 44}, {v: 37}],
    // Row 5
    ['K', {v: 'M', c: 'green'}, {v: 45}, {v: 27}, {v: 'D5'}, {v: 'Z', c: 'pink'}, {v: 'G', c: 'pink'}, {v: 'M', c: 'pink'}, {v: null}, {v: 'T', c: 'blue'}, {v: 'Q', c: 'blue'}, {v: 'O', c: 'blue'}, {v: 'M5'}, {v: 10}, {v: null}],
    // Row 6
    ['M', {v: null}, {v: 7}, {v: 21}, {v: 'V', c: 'purple'}, {v: 8}, {v: 35}, {v: 25}, {v: 7}, {v: 22}, {v: 42}, {v: 35}, {v: 42}, {v: 'E', c: 'pink'}, {v: 31, b: true}],
    // Row 7
    ['N', {v: null}, {v: 26}, {v: 44}, {v: 'D7'}, {v: 32}, {v: 16}, {v: 35}, {v: 26}, {v: 30}, {v: 38}, {v: 'Z', c: 'pink'}, {v: 36}, {v: null}, {v: 33}],
    // Row 8
    ['O', {v: null}, {v: 27}, {v: 29}, {v: 'Q', c: 'green'}, {v: 26}, {v: 'O', c: 'pink'}, {v: 'N', c: 'pink'}, {v: 'U', c: 'pink'}, {v: 'B', c: 'pink'}, {v: null}, {v: 'J8'}, {v: 'K8'}, {v: 'L8'}, {v: 36}, {v: 40}],
    // Row 9
    ['Q', {v: null}, {v: 8}, {v: 15}, {v: null}, {v: 29}, {v: 17}, {v: 21}, {v: 43}, {v: 39}, {v: 33}, {v: 'T', c: 'red'}, {v: 27}, {v: 19}, {v: 22}, {v: 42}],
    // Row 10
    ['T', {v: 'O', c: 'green'}, {v: 'F', c: 'red'}, {v: 'C10'}, {v: 30}, {v: 28}, {v: 22}, {v: 32}, {v: 17}, {v: 'I10'}, {v: 'J', c: 'yellow'}, {v: 8}, {v: 43}, {v: 38}, {v: 30}, {v: null}],
    // Row 11
    ['U', {v: null}, {v: 'Q', c: 'green'}, {v: 31, b: true}, {v: 45}, {v: 32}, {v: 'B', c: 'red'}, {v: 'I11'}, {v: 'O', c: 'yellow'}, {v: 'J11'}, {v: 40}, {v: 34}, {v: 'M11'}, {v_id: 32}, {v: null}],
    // Row 12
    ['V', {v: null}, {v: 'B12'}, {v: 'E', c: 'pink'}, {v: 'D12'}, {v: 'K', c: 'green'}, {v: 'F12'}, {v: 15}, {v: 37}, {v: 15}, {v: 20}, {v: 17}, {v: 22}, {v: 20}, {v: 41}, {v: null}],
    // Row 13
    ['Z', {v: null}, {v: 'A13'}, {v: null}, {v: 40}, {v: 20}, {v: 33}, {v: 31, b: true}, {v: 21}, {v: 41}, {v: 38}, {v: 16}, {v: 10}, {v: 21}, {v: 18}, {v: null}],
    // Row 14
    [null, {v: 'Z', c: 'purple'}, {v: null}, {v: 'C14'}, {v: 16}, {v: 42}, {v: 'F14'}, {v: 29}, {v: 36}, {v: 28}, {v: 39}, {v: 'K14'}, {v: 17}, {v: 33}, {v: 34}, {v: null}],
];

const colorMap: { [key: string]: string } = {
    purple: 'bg-purple-500/50 border-purple-500',
    blue: 'bg-blue-500/50 border-blue-500',
    pink: 'bg-pink-500/50 border-pink-500',
    green: 'bg-green-500/50 border-green-500',
    red: 'bg-red-500/50 border-red-500',
    yellow: 'bg-yellow-500/50 border-yellow-500',
    gray: 'bg-gray-500/50 border-gray-500',
};

const Cell = ({ data }: { data: any }) => {
    let value: string | number | null = null;
    let colorClass = 'bg-card';
    let isBold = false;
    let isHeader = false;

    if (typeof data === 'string') {
        value = data;
        isHeader = true;
    } else if (data && typeof data === 'object') {
        value = data.v;
        if (data.c) colorClass = colorMap[data.c] || 'bg-card';
        if (data.b) isBold = true;
    }

    return (
        <div className={cn(
            "aspect-square flex items-center justify-center border border-border text-xs sm:text-sm",
            colorClass,
            isBold ? 'font-bold text-foreground ring-2 ring-primary' : '',
            isHeader ? 'font-bold bg-muted' : ''
        )}>
            {value}
        </div>
    );
};

export default function CypherPage() {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header className="flex items-center gap-4">
        <Puzzle className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tighter">
            Cypher Master
          </h1>
          <p className="text-sm text-muted-foreground">
            The decrambling and elimination grid.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Cypher Grid</CardTitle>
                    <CardDescription>Visual representation of the puzzle grid.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-15 gap-1 font-mono">
                        {/* Headers */}
                        <div className="bg-muted rounded-tl-lg"></div>
                        {Array.from({length: 14}).map((_, i) => (
                           <div key={`header-${i}`} className="flex items-center justify-center font-bold text-muted-foreground bg-muted">{i+1}</div>
                        ))}
                        
                        {puzzleGrid.map((row, rowIndex) => (
                            <React.Fragment key={`row-${rowIndex}`}>
                                {row.map((cell, cellIndex) => (
                                    <Cell key={`${rowIndex}-${cellIndex}`} data={cell} />
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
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
