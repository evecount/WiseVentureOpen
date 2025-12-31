
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, Code, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';

const HackathonPage = () => {
  const [email, setEmail] = useState('');
  const [formType, setFormType] = useState<'company' | 'developer' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Submitted ${formType} form with email:`, email);
      setSubmitted(true);
    }
  };

  const renderForm = () => {
    if (submitted) {
      return (
        <div className="text-center space-y-4 py-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
             <CheckCircle size={32} className="text-emerald-500" />
         </div>
         <h3 className="text-2xl font-bold text-white">Application Received.</h3>
         <p className="text-slate-400">Thank you. We will be in touch with the next steps for The Latency Sprint.</p>
       </div>
      );
    }

    if (!formType) return null;

    return (
        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2rem] backdrop-blur-xl animate-in fade-in duration-500">
            <h3 className="text-2xl font-black text-white tracking-tighter text-center">
                {formType === 'company' ? 'Submit a Corporate Challenge' : 'Apply as a Developer'}
            </h3>
            <p className="text-slate-400 mt-2 mb-6 text-center">
                {formType === 'company' ? 'Define a real-world problem. Get solutions in 48 hours.' : 'Work on real specs. Win contracts, not just prizes.'}
            </p>
            <form onSubmit={handleFormSubmit} className="flex gap-3 max-w-md mx-auto">
                <Input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-grow bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                    placeholder="Your corporate email..." />
                <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/30 transition-all px-6">
                    <ArrowRight size={24}/>
                </Button>
            </form>
        </div>
    );
  }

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
                <Link href="/team">Team Login</Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-4xl relative z-10">
        <section className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter !leading-tight uppercase italic">The Latency Sprint</h1>
            <p className="text-xl text-blue-400 mt-4 max-w-3xl mx-auto font-medium">Real Corporate Challenges. Solved in 48 Hours.</p>
            <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
                Typical hackathons are a solution looking for a problem. This is a **Reverse Hackathon**: a "problem looking for a solution" event. We connect companies with real operational gaps to elite developers who can build real, paid solutions.
            </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-16">
            {/* For Companies */}
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl text-center flex flex-col">
                <div className="flex-grow">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-950 border border-slate-700 rounded-xl mb-4">
                        <Building size={24} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">For Companies</h2>
                    <p className="text-slate-400 mt-2">Have an "Intelligence Latency" gap? Submit your operational challenge and get immediate prototypes from pre-vetted developers. It's high-speed, low-cost R&D.</p>
                </div>
                <Button onClick={() => setFormType('company')} className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold w-full shadow-lg shadow-blue-900/30">
                    Submit a Challenge
                </Button>
            </div>

            {/* For Developers */}
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl text-center flex flex-col">
                <div className="flex-grow">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-950 border border-slate-700 rounded-xl mb-4">
                        <Code size={24} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">For Developers</h2>
                    <p className="text-slate-400 mt-2">Stop building toys. Work on real corporate specs and build solutions for companies that are ready to pay. Win the sprint, win the contract.</p>
                </div>
                <Button onClick={() => setFormType('developer')} className="mt-6 bg-slate-700 hover:bg-slate-600 text-white font-bold w-full">
                    Apply to Compete
                </Button>
            </div>
        </section>
        
        <section className="min-h-[250px]">
            {renderForm()}
        </section>

      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        <LegalFooter />
      </footer>

    </div>
  );
};

export default HackathonPage;

    