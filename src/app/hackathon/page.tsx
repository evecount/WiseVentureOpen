
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, Code, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const HackathonPage = () => {
  const [email, setEmail] = useState('');
  const [formType, setFormType] = useState<'company' | 'developer' | 'sponsor' | 'observer' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Submitted waitlist form with email:`, email, `and type:`, formType);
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
         <h3 className="text-2xl font-bold text-white">Initialization Confirmed.</h3>
         <p className="text-slate-400">You have been added to the waitlist. We will be in touch with the next steps for The Latency Sprint.</p>
       </div>
      );
    }

    if (!formType) return null;

    return (
        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2rem] backdrop-blur-xl animate-in fade-in duration-500">
            <h3 className="text-2xl font-black text-white tracking-tighter text-center">
                THE GRID OPENS Q1 2026.
            </h3>
            <p className="text-slate-400 mt-2 mb-6 text-center">
                "Intelligence Latency is the only metric that matters."
            </p>
            <form onSubmit={handleFormSubmit} className="flex flex-col md:flex-row gap-3 max-w-lg mx-auto">
                <Input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-grow bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                    placeholder="Your email address..." />
                
                <Select required onValueChange={(value) => setFormType(value as any)} defaultValue={formType}>
                  <SelectTrigger className="md:w-[180px] bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 placeholder:text-slate-600 font-medium">
                    <SelectValue placeholder="Join as..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="developer">Architect (Talent)</SelectItem>
                    <SelectItem value="company">Challenge Owner</SelectItem>
                    <SelectItem value="sponsor">Sponsor</SelectItem>
                    <SelectItem value="observer">Observer</SelectItem>
                  </SelectContent>
                </Select>

                <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/30 transition-all px-6">
                    Initialize
                </Button>
            </form>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
       <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5" style={{backgroundSize: '30px 30px'}}></div>
      
       <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                    <Newspaper size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <span className="font-black text-sm tracking-tighter text-white uppercase group-hover:text-white transition-colors italic">Wise Venture</span>
            </Link>
            <Button variant="ghost" size="sm" asChild>
                <Link href="/team">Team Login</Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-5xl relative z-10">
        <section className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter !leading-tight uppercase italic">The Latency Sprint.</h1>
            <p className="text-xl text-blue-400 mt-4 max-w-3xl mx-auto font-medium">The World’s First Reverse-Hackathon.</p>
            <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
                Most hackathons build toys. We build assets. We don’t ask coders to "invent" ideas. We ask Forward-Thinking Companies to submit their actual operational bottlenecks. Then, we unleash the region’s best Sovereign Architects to fix them in 48 hours.
            </p>
             <div className="flex justify-center gap-4 mt-8">
                <Button onClick={() => setFormType('company')} size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                    I Have a Challenge
                </Button>
                <Button onClick={() => setFormType('developer')} size="lg" variant="outline" className="font-bold">
                    I Want to Build
                </Button>
            </div>
        </section>
        
        <Separator className="my-20 bg-slate-800/50" />

        <section className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 items-center">
            {/* For Companies */}
            <div className="space-y-4">
                <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-slate-900 border border-slate-800 rounded-lg">
                        <Building size={20} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">FOR COMPANIES:</h2>
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight leading-tight">Stop Buying Slides. Start Buying Code.</h3>
                <p className="text-slate-400">You have an "Intelligence Latency"—a gap between your manual operations and the AI future. Consultants charge you $50k to *describe* the problem. We curate a squad of elite builders to *prototype* the solution. You leave with IP, not a PDF.</p>
                <p className="text-xs text-slate-500">Challenges are anonymized until the NDA is signed.</p>
            </div>

            {/* For Developers */}
            <div className="space-y-4">
                 <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-slate-900 border border-slate-800 rounded-lg">
                        <Code size={20} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">FOR BUILDERS:</h2>
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight leading-tight">Stop Building To-Do Lists.</h3>
                <p className="text-slate-400">You are tired of "hackathons" where the prize is a gift card and the project dies on Sunday. The Sprint lets you work on live specs from solvent companies. The output is a portfolio piece that proves you can solve enterprise-grade pain. The prize is direct access to the hiring managers who submitted the challenge.</p>
            </div>
        </section>
        
        <section className="min-h-[250px] pt-12">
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
