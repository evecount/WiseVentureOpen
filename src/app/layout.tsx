
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Wise Venture | Equity Intelligence & Employee Benefits',
  description: 'Wise Venture builds sustainable relationships between employers and teams through strategic benefits, wealth accumulation, and a strong ESG mandate. We provide tools and intelligence for modern workforce architecture.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className={cn("font-sans antialiased")}>
        <div className="bg-logo-pattern absolute inset-0 -z-10" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
