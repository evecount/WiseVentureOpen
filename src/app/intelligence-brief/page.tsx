
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const IntelligenceBriefPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // In a real app, you'd handle the submission logic here
      // (e.g., API call to a newsletter service).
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
                <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors">Equity Intelligence</span>
            </Link>
            <Button variant="ghost" size="sm" asChild>
                <Link href="/">Join The Board</Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-3xl relative z-10">
        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-relaxed prose-p:text-slate-300">
            <h1 className="text-4xl md:text-5xl !leading-tight text-white mb-4">Equity Intelligence Briefing - Issue #1</h1>
            <h2 className="text-2xl !mt-0 !mb-12 text-blue-400">Bridging the "Intelligence Latency" in APAC Equity</h2>

            <div className='border-l-2 border-blue-500 pl-6 italic text-slate-400 text-base mb-12'>
                <h3 className="text-base font-bold uppercase tracking-widest text-slate-500 not-italic">0. The Architect's Log</h3>
                A personal note from Gwendalynn Lim
            </div>

            <p>In the field of Machine Learning, we obsess over "latency." A delay of a few milliseconds can render a predictive model useless. In the world of wealth and employee benefits, I see a much more dangerous delay: <strong>Intelligence Latency</strong>.</p>
            
            <p>As a Wealth Consultant and ML Specialist, I see high-performance teams working on world-changing tech, while their own wealth generation strategies are stuck in "Classical" mode—manual, reactive, and siloed.</p>

            <p>I’ve launched the Equity Intelligence Studio to close this gap and empower the next generation of strategic leaders.</p>

            <p className="text-xs text-slate-500 italic">Disclaimer: These insights are part of a personal research initiative as a consultant in wealth accumulation, and do not represent any official positions or hold affiliations to any organisational mandates.</p>

            <Separator className="my-12 bg-slate-800" />
            
            <h3 className='font-bold text-white'>1. The Steely Combination: ML + Wealth</h3>
            <p>Classical financial planning looks in the rearview mirror. It assumes the future will be a linear progression of the past.</p>
            <p>Our Equity Intelligence Engine uses a different canvas. We look for Market Anomalies. For example, we are currently benchmarking how "Concentrated Stock Risk" is managed in the Singapore tech sector.</p>
            <p>Most leaders are over-exposed, relying on the concept of "Stability" that is actually fragile.</p>
            <p>We are identifying and advocating for Parallel Solution Strategies—methods that treat equity not as a static benefit, but as a dynamic data point that requires constant, algorithmic alignment.</p>

            {/* --- The "Contextual Insert" (The Trap) --- */}
            <div className="my-12 not-prose bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={20} className="text-blue-500" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-white">Need to operationalize this?</h4>
                        <p className="text-slate-400 text-sm mt-1 mb-4">Don't build from scratch. Use our Commission Contract Generator to standardize your sales team today.</p>
                        <Button asChild className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                            <Link href="/tools/commission-generator">
                                Launch Tool <ArrowRight size={16} className="ml-2"/>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            <h3 className='font-bold text-white'>2. The Pilot: A Track for Innovative Leadership</h3>
            <p>A real leader cares about the architecture of their team’s future. We are currently running a pilot study to map the Technical Gaps in APAC benefit structures.</p>
            <p>However, this pilot is more than a data exercise—it is a platform for Strategic Advisory.</p>
            <p>By enrolling in this initiative, participants are positioning themselves as forerunners in innovative leadership. You are building the specific credibility required to discuss high-level retention and organizational stability—expertise that is increasingly pivotal for those transitioning into Board Member positions. We are providing the technical research and data-backed authority you need to speak as a true advisor on the future of human capital.</p>
            <p>The Goal: To move from "Standard Planning" to "Strategic Intelligence" and Board-level readiness.</p>
            <p>If you haven't yet, I invite you to scan the QR code in my latest LinkedIn post and contribute your "Voice of the Customer."</p>

            <p className="mt-8">Stay steely.</p>
            <p className="!mt-0"><strong>Gwendalynn Lim</strong><br/>AI Research & Growth | Lead Architect, Equity Intelligence Studio</p>

        </article>
      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        {submitted ? (
             <div className="text-center space-y-4 py-10">
               <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-white">You are subscribed.</h3>
              <p className="text-slate-400">Thank you. Get ready for Issue #2.</p>
            </div>
        ) : (
            <div className='text-center'>
                <h3 className="text-2xl font-black text-white tracking-tighter">Get Issue #2 delivered to your inbox.</h3>
                <p className="text-slate-400 mt-2 mb-6">Join 500+ Executives navigating the shift.</p>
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

        <div className="mt-16 text-center">
            <h4 className="font-bold text-white">Are you an Executive?</h4>
            <p className="text-slate-500 text-sm mt-1">We're building a proprietary benchmark of executive equity strategies in APAC.</p>
            <Button variant="link" asChild className="text-blue-500">
                <Link href="/">Join the Advisory Board <ArrowRight size={16} className="ml-2" /></Link>
            </Button>
        </div>

        <p className="text-center text-xs text-slate-700 mt-16">© 2026 Equity Intelligence Initiative</p>

      </footer>

    </div>
  );
};

export default IntelligenceBriefPage;

    