
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText, Briefcase, UserX, Globe, Users, Home, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'The Wise Venture Briefing | Intelligence for Modern Leaders',
    description: 'Weekly intelligence on compensation, compliance, and culture. We provide leaders with the tools and insights to build sustainable relationships with their teams and drive long-term value.',
};

const IntelligenceBriefHubPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribed with:', email);
      setSubmitted(true);
    }
  };

  const articles = [
    {
      issue: 1,
      title: 'Bridging the "Intelligence Latency" in APAC Equity',
      description: 'A deep dive into the strategic gap between high-performance tech teams and their "classical" wealth generation strategies.',
      href: '/intelligence/issue-1',
      icon: <FileText size={20} className="text-blue-500" />
    },
    {
      issue: 2,
      title: 'Operationalizing Sales: The "Commission-Only" Contract Trap',
      description: 'How to standardize your sales force and avoid compliance risks with a secure, automated contract generation tool.',
      href: '/intelligence/issue-2',
      icon: <FileText size={20} className="text-blue-500" />
    },
    {
      issue: 3,
      title: 'SME Grant Eligibility Checker',
      description: "Don't leave money on the table. Check which government grants your business qualifies for in 60 seconds.",
      href: '/tools/grant-check',
      icon: <Briefcase size={20} className="text-blue-500" />
    },
    {
      issue: 4,
      title: 'Keyman Valuation Calculator',
      description: "What happens to the share price if the Founder gets hit by a bus? Calculate your 'Key Person' risk value.",
      href: '/tools/keyman-calc',
      icon: <UserX size={20} className="text-blue-500" />
    },
    {
      issue: 5,
      title: 'Remote Team Compliance Auditor',
      description: 'Is your remote team actually legal? Check your exposure to foreign labor laws.',
      href: '/tools/remote-audit',
      icon: <Globe size={20} className="text-blue-500" />
    },
    {
      issue: 6,
      title: 'Buy-Sell Term Sheet Generator',
      description: "Help your clients draft a basic 'Business Will' (Buy-Sell Term Sheet) in 5 minutes. A free value-add for your firm.",
      href: '/tools/buy-sell',
      icon: <Users size={20} className="text-blue-500" />
    },
    {
      issue: 7,
      title: 'Legacy Liquidity Visualizer',
      description: "Show your clients exactly how much 'Instant Cash' their heirs need to keep the family home.",
      href: '/tools/legacy-liquidity',
      icon: <Home size={20} className="text-blue-500" />
    },
    {
      issue: 8,
      title: 'Retention Risk Auditor',
      description: "Calculate the 'Flight Risk' of your client's compensation package compared to Market Standards.",
      href: '/tools/retention-score',
      icon: <TrendingUp size={20} className="text-blue-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
              <Newspaper size={16} className="text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors italic">Wise Venture</span>
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">Join The Board</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-3xl relative z-10">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter !leading-tight">The Wise Venture Briefing</h1>
          <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto">Weekly intelligence for Leaders building the next generation of workforce. Compensation, Compliance, and Culture.</p>
        </section>

        <section className="mb-20">
          {submitted ? (
            <div className="text-center space-y-4 py-10 bg-slate-900/40 border border-slate-800 rounded-3xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                 <CheckCircle size={32} className="text-emerald-500" />
             </div>
             <h3 className="text-2xl font-bold text-white">Accreditation Confirmed.</h3>
             <p className="text-slate-400">Thank you. You will now receive all future intelligence briefings.</p>
           </div>
          ) : (
            <div className='text-center bg-slate-900/40 border border-slate-800 p-10 rounded-3xl backdrop-blur-xl'>
                <h3 className="text-2xl font-black text-white tracking-tighter">Become an accredited Wise Venture advisor.</h3>
                <p className="text-slate-400 mt-2 mb-6">Join 500+ Executives navigating the shift and receive weekly intelligence.</p>
                <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
                    <Input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="flex-grow bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                        placeholder="Your email address..." />
                    <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/30 transition-all px-6">
                        <ArrowRight size={24}/>
                    </Button>
                </form>
            </div>
          )}
        </section>
        
        <Separator className="my-16 bg-slate-800/50" />

        <section>
            <h2 className="text-2xl font-black text-white tracking-tighter text-center mb-10">Briefing & Tool Archive</h2>
            <div className="space-y-8">
              {articles.sort((a, b) => a.issue - b.issue).map((article) => (
                <Link key={article.issue} href={article.href} className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                      <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                          {article.icon}
                      </div>
                      <div className="flex-1">
                          <p className="text-sm font-bold text-blue-500 uppercase tracking-widest">{article.href.startsWith('/tools') ? 'Tool' : 'Issue'} #{article.issue}</p>
                          <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors mt-2">{article.title}</h3>
                          <p className="text-slate-400 text-sm mt-2">{article.description}</p>
                      </div>
                      <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2 self-start md:self-center shrink-0">
                        {article.href.startsWith('/tools') ? 'Launch Tool' : 'Read Issue'} <ArrowRight size={16} />
                      </div>
                  </div>
                </Link>
              ))}
            </div>
        </section>
      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <LegalFooter />
      </footer>
    </div>
  );
};

export default IntelligenceBriefHubPage;
