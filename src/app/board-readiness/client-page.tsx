
'use client';

import React from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, Shield, TrendingUp, Cpu, CheckSquare, Trophy, Network, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';
import { Separator } from '@/components/ui/separator';

export const BoardReadinessClientPage = () => {

  const curriculum = [
    {
      title: "Algorithmic Wealth Governance",
      shift: "Transitioning from 'Classical' insurance-based benefits to 'Predictive' equity models.",
      ipMastery: "Understanding how ML identifies market anomalies in executive compensation that traditional audits miss.",
      boardCompetency: "Learning to report on wealth-preservation metrics as a core component of fiduciary duty.",
      icon: <Cpu size={24} className="text-blue-400" />
    },
    {
      title: "Equity Intelligence & Retention Strategy",
      shift: "Moving beyond 'Talent Management' to 'Human Capital Arbitrage.'",
      ipMastery: "Leveraging Studio benchmarks to map the 'Technical Gaps' in cross-border equity and RSU structures.",
      boardCompetency: "Developing the authority to advise on long-term retention frameworks that survive market volatility.",
      icon: <TrendingUp size={24} className="text-blue-400" />
    },
    {
      title: "Horizontal Solution Architecture",
      shift: "Moving from siloed product sales to unified, algorithmic organizational stability.",
      ipMastery: "Training on the Equity Intelligence Engine to synthesize disparate data points into a single 'Alpha Briefing.'",
      boardCompetency: "Mastering the art of 'Identifying and Advocating' for innovative structural changes at the C-Suite level.",
      icon: <Shield size={24} className="text-blue-400" />
    },
  ];

  const benefits = [
    {
      title: "Proprietary IP Access",
      description: "Full utilization of the Studio’s ML-driven data sets for sector benchmarking.",
      icon: <Trophy size={20} className="text-blue-500" />
    },
    {
      title: "GFTN Networking",
      description: "Direct exposure to the Global Finance & Technology Network and MAS-aligned innovators.",
      icon: <Network size={20} className="text-blue-500" />
    },
    {
      title: "Verified Track Record",
      description: "Every pilot study you lead is logged, providing documented evidence of your impact.",
      icon: <CheckSquare size={20} className="text-blue-500" />
    },
    {
      title: "Board-Readiness Seal",
      description: "Completion grants the 'Equity Intelligence Specialist' designation, a signal to search firms.",
      icon: <UserCheck size={20} className="text-blue-500" />
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      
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
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter !leading-tight uppercase italic">Expert Cohort</h1>
            <p className="text-2xl font-bold text-slate-400 tracking-widest uppercase mt-2">The Board Readiness Path</p>
            <p className="text-xl text-blue-400 mt-4 max-w-3xl mx-auto font-medium">An exclusive track for senior professionals seeking to transition from operational leadership to Board of Director (BoD) advisory roles.</p>
        </section>

        <section className="mb-20 bg-slate-900/40 border border-slate-800 p-8 md:p-12 rounded-[2rem] backdrop-blur-xl">
             <h2 className="text-3xl font-black text-white tracking-tighter text-center uppercase italic">The Boardroom Gap</h2>
            <p className="text-slate-400 max-w-3xl mx-auto mt-4 text-center leading-relaxed">
              Modern Boards are increasingly vulnerable to "Intelligence Latency." While fiscal governance is standard, most Boards lack the technical rigor to oversee Equity Stability and Human Capital Risk. This cohort bridges that gap, positioning you as the specialist who ensures organizational resilience through data-driven benefits architecture.
            </p>
        </section>
        
        <Separator className="my-20 bg-slate-800/50" />

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Core Curriculum</h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-2">Master the intersection of Machine Learning and Human Capital IP.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {curriculum.map((module, index) => (
              <div key={index} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl flex flex-col">
                <div className="flex-shrink-0 mb-6">
                  <div className="w-16 h-16 bg-slate-950 border border-slate-700 rounded-2xl flex items-center justify-center">
                    {module.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight leading-tight mb-3">Module {index+1}: {module.title}</h3>
                <div className="flex-grow space-y-4 text-sm text-slate-400">
                  <p><strong className="text-blue-400 block text-xs uppercase tracking-widest">The Shift:</strong> {module.shift}</p>
                  <p><strong className="text-blue-400 block text-xs uppercase tracking-widest">IP Mastery:</strong> {module.ipMastery}</p>
                  <p><strong className="text-blue-400 block text-xs uppercase tracking-widest">Board Competency:</strong> {module.boardCompetency}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator className="my-20 bg-slate-800/50" />
        
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Benefits & Credentialing</h2>
             <p className="text-slate-400 max-w-2xl mx-auto mt-2">"The future of the boardroom is not just financial; it is technical."</p>
          </div>
           <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {benefits.map((benefit, index) => (
                 <div key={index} className="flex items-start gap-4 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
                    <div className="flex-shrink-0 w-10 h-10 bg-slate-950 border border-slate-700 rounded-lg flex items-center justify-center">
                        {benefit.icon}
                    </div>
                    <div>
                        <h4 className="font-bold text-white">{benefit.title}</h4>
                        <p className="text-sm text-slate-400">{benefit.description}</p>
                    </div>
                 </div>
              ))}
           </div>
        </section>

        <Separator className="my-20 bg-slate-800/50" />

        <section>
          <div className="bg-blue-600/10 border border-blue-500/20 p-8 md:p-12 rounded-[2rem] backdrop-blur-xl text-center">
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Who Should Join</h2>
              <p className="text-slate-300 max-w-2xl mx-auto mt-3 mb-6">We are seeking senior operators & consultants who have deep domain expertise in building resilient enterprise systems.</p>
              <ul className="text-slate-200 space-y-2 max-w-md mx-auto list-inside list-disc text-left marker:text-blue-400">
                <li>**The Skilled Advisor:** Senior consultants (Legal, Capital, Talent) who design and advocate for innovative corporate structures.</li>
                <li>**The Tech Floater:** Data scientists, AI researchers, and technical specialists who architect solutions for high-dimensional gaps in security and data.</li>
                <li>**The Operator:** C-Suite executives and founders preparing to translate their operational experience into strategic governance roles.</li>
              </ul>
              <Button asChild size="lg" className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                  <Link href="/">
                      Apply to the Advisor Pool <ArrowRight size={16} className="ml-2"/>
                  </Link>
              </Button>
          </div>
        </section>

      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        <LegalFooter />
      </footer>

    </div>
  );
};
