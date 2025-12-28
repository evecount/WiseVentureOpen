
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Puzzle, DatabaseZap, Lightbulb, Binary, SlidersHorizontal, Group, FileJson, Grid } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
    { href: '/', label: 'Grid', icon: Puzzle },
    { href: '/cypher-board', label: 'Cypher Board', icon: Grid },
    { href: "/word-analysis", label: "Word Analysis", icon: SlidersHorizontal },
    { href: "/algorithms", label: "Algorithms", icon: Group },
    { href: '/BOB1', label: 'BOB1', icon: Binary },
    { href: '/BOB2', label: 'BOB2', icon: DatabaseZap },
    { href: '/BOB3', label: 'BOB3', icon: Lightbulb },
    { href: '/new', label: 'Logic', icon: FileJson },
];

export function AppHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-card px-4 sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-semibold mr-4">
        <Puzzle className="h-6 w-6 text-primary" />
        <span className="hidden sm:inline-block">Cypher Master</span>
      </Link>

      <nav className="flex items-center gap-2">
        {navLinks.map((link) => (
             <Button asChild key={link.href} variant={pathname.startsWith(link.href) && link.href !== '/' || pathname === '/' && link.href === '/' || pathname === link.href ? "secondary" : "ghost"} size="sm">
                <Link href={link.href}>
                    <link.icon className="h-4 w-4" />
                    <span className="hidden sm:inline-block">{link.label}</span>
                </Link>
             </Button>
        ))}
      </nav>
    </header>
  );
}
