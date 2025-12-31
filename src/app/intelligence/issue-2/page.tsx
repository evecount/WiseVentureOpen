
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText, AlertTriangle, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Wise Venture Briefing Issue #2: The "Commission-Only" Contract Trap',
    description: 'High-velocity sales hiring often leads to compliance chaos. Learn how to standardize your commission-only contracts to protect your company and your team.',
};


const IntelligenceBriefPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribed with:', email);
      setSubmitted(true);
    }
  };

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
        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-relaxed prose-p:text-slate-300">
            <h1 className="text-4xl md:text-5xl !leading-tight text-white mb-4">Wise Venture Briefing - Issue #2</h1>
            <h2 className="text-2xl !mt-0 !mb-12 text-blue-400">Operationalizing Sales: The "Commission-Only" Contract Trap</h2>

            <div className='border-l-2 border-blue-500 pl-6 italic text-slate-400 text-base mb-12'>
                <h3 className="text-base font-bold uppercase tracking-widest text-slate-500 not-italic">0. The Architect's Log</h3>
                A note on high-velocity hiring from Gwendalynn Lim
            </div>

            <p>Speed is everything in a scaling company. But speed without a solid operational structure is just a faster way to create chaos. One of the first places this chaos appears is in the sales function.</p>
            
            <p>When you need to hire salespeople quickly, the temptation is to use handshake deals, informal emails, or poorly structured contracts. This is the **"Commission-Only Contract Trap."** It feels fast, but it introduces massive compliance risk, disputes over payment, and a lack of standardization that will cripple you at scale.</p>

            <p>Your sales team is the engine of your growth. Their contracts shouldn't be an afterthought; they should be a strategic asset.</p>

            <Separator className="my-12 bg-slate-800" />
            
            <h3 className='font-bold text-white'>1. The Problem: "Informal" is a Euphemism for "Risky"</h3>
            <p>Every founder I advise who has scaled a sales team past 10 reps has faced this issue. The first few hires are based on trust. By the tenth, you have ten different sets of expectations. This leads to:</p>
            <ul className='text-slate-300'>
                <li>**Payment Disputes:** Ambiguity in commission structures leads to arguments that sap morale and time.</li>
                <li>**Compliance Gaps:** Different jurisdictions have different rules for independent contractors. An "informal" agreement might not hold up, classifying your reps as employees and creating huge liabilities.</li>
                <li>**Lack of Clarity:** Without a standard, you can't enforce performance metrics or termination clauses effectively.</li>
            </ul>

            <div className="my-12 not-prose bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={20} className="text-blue-500" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-white">The Solution: Automate and Standardize</h4>
                        <p className="text-slate-400 text-sm mt-1 mb-4">Stop drafting contracts from scratch. Our free Commission Contract Generator creates secure, compliant, and standardized agreements in seconds. Operationalize your sales team the right way, right now.</p>
                        <Button asChild className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                            <Link href="/tools/referru">
                                Launch Free Tool <ArrowRight size={16} className="ml-2"/>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            <h3 className='font-bold text-white'>2. The Strategic Upside: A Liability Shield</h3>
            <p>A standardized contract isn't just about avoiding problems; it's about building a scalable foundation. By using a tool to generate your agreements, you are codifying your sales operations.</p>
            <p>But there's a second-order effect many founders miss: the **"Liability Shield."** A properly structured contractor agreement is your first line of defense. However, in many jurisdictions (like Singapore with WICA), even independent contractors can represent a liability gap if they are injured on the job.</p>
            
            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 mt-8 not-prose">
                <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                <div className='space-y-2'>
                    <h4 className="font-bold text-amber-300">Coverage Alert: Liability Risk Detected</h4>
                    <p className="text-amber-400/80 text-sm leading-relaxed">
                        Our system shows that hiring commission-only contractors often creates a liability gap for the company. Standard contractor agreements do not typically include personal accident or injury coverage.
                    </p>
                    <button className="flex items-center gap-2 text-xs font-bold text-white hover:text-amber-300 transition-colors pt-2">
                        Explore Group Personal Accident Options <ArrowRight size={14} />
                    </button>
                </div>
            </div>

            <p className='mt-8'>By first standardizing your contracts, you make it possible to then implement a group insurance policy that covers all your contractors, closing this gap and protecting both them and the company. This is moving from reactive hiring to building a resilient, strategic workforce.</p>

            <p className="mt-8">Stay steely.</p>
            <p className="!mt-0"><strong>Gwendalynn Lim</strong><br/>AI Research & Growth | Lead Architect, Wise Venture</p>

        </article>
      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        {submitted ? (
             <div className="text-center space-y-4 py-10">
               <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-white">Accreditation Confirmed.</h3>
              <p className="text-slate-400">Thank you. You will now receive all future intelligence briefings.</p>
            </div>
        ) : (
            <div className='text-center'>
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

        <div className="mt-16">
          <h4 className="text-2xl font-black text-white tracking-tighter text-center mb-10">Explore Next</h4>
           <div className="space-y-8">
                <Link href="/tools/grant-check" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                      <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                          <Briefcase size={20} className="text-blue-500" />
                      </div>
                      <div className="flex-1">
                          <p className="text-sm font-bold text-blue-500 uppercase tracking-widest">Tool #3</p>
                          <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors mt-2">SME Grant Eligibility Checker</h3>
                          <p className="text-slate-400 text-sm mt-2">Don't leave money on the table. Check which government grants your business qualifies for in 60 seconds.</p>
                      </div>
                      <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2 self-start md:self-center shrink-0">
                        Launch Tool <ArrowRight size={16} />
                      </div>
                  </div>
                </Link>
            </div>
        </div>

        <div className="mt-16 text-center">
            <h4 className="font-bold text-white">Are you an Executive?</h4>
            <p className="text-slate-500 text-sm mt-1">We're building a proprietary benchmark of executive equity strategies in APAC.</p>
            <Button variant="link" asChild className="text-blue-500">
                <Link href="/">Join the Advisory Board <ArrowRight size={16} className="ml-2" /></Link>
            </Button>
        </div>

        <LegalFooter />
      </footer>

    </div>
  );
};

export default IntelligenceBriefPage;
