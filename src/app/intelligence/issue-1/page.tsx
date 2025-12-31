
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Wise Venture Briefing Issue #1: The "Dirty Data" in Your Cap Table',
    description: "Your company's legal templates are an input layer. Learn how outdated employment contracts create hidden liabilities and how to build a resilient workforce architecture.",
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
            <h1 className="text-4xl md:text-5xl !leading-tight text-white mb-4">Wise Venture Briefing - Issue #1</h1>
            <h2 className="text-2xl !mt-0 !mb-12 text-blue-400">The "Dirty Data" in Your Cap Table</h2>

            <div className='border-l-2 border-blue-500 pl-6 italic text-slate-400 text-base mb-12'>
                <h3 className="text-base font-bold uppercase tracking-widest text-slate-500 not-italic">0. The Architect's Log</h3>
            </div>

            <p>In Machine Learning, a model is only as good as its training data. If the input is noisy, the prediction is useless.</p>
            
            <p>In my dual role as a Wealth Consultant and ML Architect, I see the same error in business. We obsess over "High-Level Equity" (Stock Options, Exits, IPOs), but we ignore the **"Input Layer"**—the actual employment contracts that define who owns what.</p>

            <p>I call this **"Intelligence Latency."** You are trying to build a futuristic company on "Classical" legal templates that don't account for remote risks, IP ownership, or variable commission structures.</p>

            <Separator className="my-12 bg-slate-800" />
            
            <h3 className='font-bold text-white'>1. The Trap: "Stability" is an Illusion</h3>
            <p>Classical financial planning assumes that if you have a contract, you are safe. Our research shows the opposite. Most "standard" employment agreements in the gig-economy era create **Hidden Liabilities**:</p>
            <ul className='text-slate-300'>
                <li>**Unintended Employee Status:** Commission agents becoming "de facto" employees (CPF/WICA liability).</li>
                <li>**IP Leakage:** Remote contractors owning the code they wrote for you.</li>
                <li>**Benefits Friction:** High turnover because compensation isn't algorithmically aligned with market rates.</li>
            </ul>
            <p>You cannot secure your "Concentrated Stock" if your workforce architecture is leaking value at the bottom.</p>


            <div className="my-12 not-prose bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={20} className="text-blue-500" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-white">Need to clean your Input Layer?</h4>
                        <p className="text-slate-400 text-sm mt-1 mb-4">Stop using generic templates. We built a tool to standardize your sales force architecture instantly. Generates a secure, compliance-ready agreement in 60 seconds.</p>
                        <Button asChild className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                            <Link href="/tools/referru">
                                Launch Commission Contract Generator <ArrowRight size={16} className="ml-2"/>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            <h3 className='font-bold text-white'>2. The Pilot: From Admin to Architecture</h3>
            <p>We are running a pilot study to map these "Technical Gaps" in APAC benefit structures.</p>
            <p>This is not just paperwork; it is **Asset Protection.** By using the tool above, you aren't just "hiring a guy"; you are generating a **clean data point** for your organization. This is the first step to being Board-Ready.</p>
            <p>If you are ready to move from "Standard Planning" to "Strategic Intelligence," start by fixing the foundation.</p>

            <p className="mt-8">Stay steely.</p>
            <p className="!mt-0"><strong>Gwendalynn Lim</strong><br/>Lead Architect, Wise Venture</p>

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
          <h4 className="text-2xl font-black text-white tracking-tighter text-center mb-10">Read Next</h4>
           <div className="space-y-8">
                <Link href="/intelligence/issue-2" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                      <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                          <FileText size={20} className="text-blue-500" />
                      </div>
                      <div className="flex-1">
                          <p className="text-sm font-bold text-blue-500 uppercase tracking-widest">Issue #2</p>
                          <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors mt-2">Operationalizing Sales: The "Commission-Only" Contract Trap</h3>
                          <p className="text-slate-400 text-sm mt-2">How to standardize your sales force and avoid compliance risks with a secure, automated contract generation tool.</p>
                      </div>
                      <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2 self-start md:self-center shrink-0">
                        Read Issue <ArrowRight size={16} />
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
