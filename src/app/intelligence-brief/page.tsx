
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText, Shield } from 'lucide-react';

const IntelligenceBriefPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real scenario, this would trigger the Firestore logic.
    // For now, we just show the success state.
    if (email) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom"></div>
        <div className="w-full max-w-2xl relative z-10 text-center space-y-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <CheckCircle size={40} className="text-emerald-500" />
            </div>
            <div className='space-y-3'>
                <h1 className="text-3xl font-black text-white tracking-tight">You are subscribed.</h1>
                <p className="text-slate-400 max-w-md mx-auto">
                    While you wait for the next brief, check your hiring risk exposure with our free tool.
                </p>
            </div>
            <Link href="/tools/commission-generator">
                <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm mx-auto">
                    Launch Contract Generator
                    <ArrowRight size={16} />
                </button>
            </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      
      <header className="absolute top-6 left-6 md:top-8 md:left-8">
        <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                <Shield size={16} className="text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors">Equity Intelligence Initiative</span>
        </Link>
      </header>

      <div className="w-full max-w-2xl relative z-10 text-center space-y-10">
        
        <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">The Future of Hybrid Work & Equity.</h1>
            <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
                Weekly intelligence for Leaders building the next generation of workforce. Compensation, Compliance, and Culture.
            </p>
        </div>

        <div className="space-y-4">
          <form onSubmit={handleSubscribe} className="max-w-lg mx-auto flex gap-3">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-grow bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
              placeholder="Your email address..." />
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-blue-900/30 transition-all">
                <ArrowRight size={24}/>
            </button>
          </form>
          <p className="text-xs text-slate-600 font-medium">Join 500+ Executives navigating the shift to flexible teams.</p>
        </div>

        <div className="pt-8">
            <Link href="/tools/commission-generator">
                <div className="max-w-lg mx-auto bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl group hover:border-blue-500/50 transition-colors">
                    <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center">
                            <FileText size={20} className="text-blue-500" />
                        </div>
                        <div className="text-left flex-1">
                            <p className="text-slate-400 text-sm">Need to hire sales staff fast?</p>
                            <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">Try our Free Commission Contract Generator</h3>
                        </div>
                        <ArrowRight size={20} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </Link>
        </div>

      </div>
    </div>
  );
};

export default IntelligenceBriefPage;
