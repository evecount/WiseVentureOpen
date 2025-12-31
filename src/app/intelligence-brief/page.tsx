
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, FileText, Shield } from 'lucide-react';

const IntelligenceBriefPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  const articles = [
    {
      title: 'The Prestige Layer: Joining the Advisory Board',
      description: 'An inside look at our core mission to build a proprietary benchmark of executive equity and compensation strategies across the APAC region.',
      link: '/',
      icon: Shield,
      cta: 'Explore the Initiative'
    },
    {
      title: 'The "Trap" Layer: Free Commission Contract Generator',
      description: 'Need to hire sales staff fast? Instantly generate a secure, compliant commission-only agreement for free with our Referru module.',
      link: '/tools/commission-generator',
      icon: FileText,
      cta: 'Launch Free Tool'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      
      <header className="absolute top-6 left-6 md:top-8 md:left-8">
        <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                <Newspaper size={16} className="text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors">Intelligence Brief</span>
        </Link>
      </header>

      <div className="w-full max-w-4xl relative z-10 text-center space-y-16 px-4">
        
        <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">The Future of Hybrid Work & Equity.</h1>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
                Weekly intelligence for Leaders building the next generation of workforce. Compensation, Compliance, and Culture.
            </p>
        </div>

        <div className="space-y-8">
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em]">Campaign Library</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <Link href={article.link} key={article.title}>
                <div className="h-full bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                    <div className="flex flex-col items-start text-left h-full">
                        <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center mb-5">
                            <article.icon size={20} className="text-blue-500" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{article.title}</h3>
                            <p className="text-slate-400 text-sm mt-2">{article.description}</p>
                        </div>
                        <div className="font-bold text-sm text-blue-500 mt-6 flex items-center gap-2">
                          {article.cta} <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="pt-8">
          {submitted ? (
            <div className="max-w-xl mx-auto text-center space-y-4 py-10">
               <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-white">You are subscribed.</h3>
              <p className="text-slate-400">Thank you for joining the briefing. Keep an eye on your inbox.</p>
            </div>
          ) : (
            <div className="max-w-xl mx-auto bg-slate-900/40 border border-slate-800/60 p-8 rounded-3xl space-y-6">
              <h3 className="font-bold text-white text-center">Join 500+ Executives Navigating The Shift</h3>
              <form onSubmit={handleSubscribe} className="flex gap-3">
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
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default IntelligenceBriefPage;
