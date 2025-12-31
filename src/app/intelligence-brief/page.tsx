'use client';

import React from 'react';
import Link from 'next/link';
import { Newspaper, Home, Wrench, ArrowRight, Shield } from 'lucide-react';

const IntelligenceBriefPage = () => {

  const articles = [
    {
      title: "Campaign 1: The Advisory Board Initiative",
      description: "An overview of our core mission to build a proprietary benchmark of executive equity and compensation strategies across the APAC region by recruiting top-tier COIs.",
      link: "/",
      icon: <Home size={24} className="text-blue-400" />,
      cta: "Visit the Prestige Layer"
    },
    {
      title: "Campaign 2: The Commission Generator Tool",
      description: "A lead magnet designed for hiring managers, providing instant value by generating secure commission sales agreements and opening a door for GPA insurance products.",
      link: "/tools/commission-generator",
      icon: <Wrench size={24} className="text-purple-400" />,
      cta: "Access the Tool"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      <div className="w-full max-w-3xl relative z-10 space-y-12">
        
        <header className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-2">
              <Newspaper size={28} className="text-blue-500" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Intelligence Brief</h1>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-[0.2em]">The Campaign House • Ecosystem Index</p>
        </header>

        <main className="space-y-6">
            {articles.map((article, index) => (
                <Link href={article.link} key={index} className="block group">
                    <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/70">
                        <div className="flex items-start gap-6">
                            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                                {article.icon}
                            </div>
                            <div className="flex-1">
                                <h2 className="font-bold text-lg text-white tracking-tight">{article.title}</h2>
                                <p className="text-slate-400 text-sm mt-1 mb-4 leading-relaxed">{article.description}</p>
                                <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest group-hover:text-blue-300 transition-colors">
                                    {article.cta}
                                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </main>

        <footer className="text-center">
            <Link href="/" className="inline-flex items-center gap-3 group">
                <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                    <Shield size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors">Equity Intelligence Studio</span>
            </Link>
             <p className="text-center text-[10px] text-slate-700 font-mono uppercase tracking-[0.2em] mt-4">© 2025 Equity Intelligence Studio • The "Spider Link" Protocol</p>
        </footer>

      </div>
    </div>
  );
};

export default IntelligenceBriefPage;
