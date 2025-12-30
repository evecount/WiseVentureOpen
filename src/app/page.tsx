
'use client';

import { AppHeader } from '@/components/layout/header';

export default function Home() {
  return (
    <>
      <AppHeader />
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold">Welcome to your app!</h1>
        <p className="text-lg text-muted-foreground mt-2">
          The old cypher puzzle has been removed. We have a clean slate to build something new.
        </p>
      </main>
    </>
  );
}
