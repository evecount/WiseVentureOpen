
'use client';

import React from 'react';
import Link from 'next/link';
import { Newspaper, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';
import { Separator } from '@/components/ui/separator';

export const MediaClientPage = () => {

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

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-4xl relative z-10">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter !leading-tight uppercase italic">Media & Press</h1>
          <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto">Information and resources for journalists, partners, and collaborators.</p>
        </section>

        <div className="bg-slate-900/40 border border-slate-800 p-8 md:p-12 rounded-[2rem] backdrop-blur-xl">
             <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-relaxed prose-p:text-slate-300">
                <p className="text-sm font-bold text-blue-400 uppercase tracking-widest text-center">For Immediate Release</p>
                <h2 className='text-center text-3xl md:text-4xl !leading-tight text-white'>The "Anti-Hackathon": Wise Venture Launches Singapore’s First ‘Reverse-Sprint’ to Solve Corporate Bottlenecks in 48 Hours</h2>
                
                <p className="text-center text-slate-400"><strong>SINGAPORE — January 1, 2026</strong> — Wise Venture, in partnership with the <em>ML-Engineering & AI-Ops Singapore</em> community, today announced the launch of "The Latency Sprint," a high-intensity deployment event scheduled for <strong>February 27 – March 1, 2026</strong>.</p>
                
                <p>Challenging the traditional "hackathon" format where developers create hypothetical startups for prize money, The Latency Sprint introduces a <strong>"Reverse-Hackathon" model</strong>. In this format, forward-thinking companies submit actual operational inefficiencies—"challenges"—and squads of senior engineers deploy working assets to fix them over a single weekend.</p>

                <Separator className="my-12 bg-slate-800" />
                
                <h3 className='text-white'>The End of "Pitch Deck Theater"</h3>
                <blockquote className="border-l-4 border-blue-500 pl-6 italic text-slate-300">
                    "Most hackathons build toys. We build assets. We are seeing a massive 'Intelligence Latency' in Singapore. We have world-class talent, and we have companies with data bottlenecks. But they aren't talking. The Latency Sprint is designed to close that gap. We don't want to see pitch decks or business plans. We want to see code that parses invoices, automates compliance, and cleans data."
                    <footer className='mt-4 text-sm text-slate-400 not-italic'>— <strong>Gwendalynn Lim</strong>, Founder of Wise Venture and Organizer of the 564-member <em>ML-Engineering & AI-Ops</em> community.</footer>
                </blockquote>

                <h3 className='text-white'>A Focus on Stewardship and ESG</h3>
                <p>Distinct from purely commercial events, The Latency Sprint places a heavy emphasis on <strong>Corporate Stewardship and Employee Welfare</strong>. The event actively encourages participation from Non-Profits, Social Enterprises, and SMEs that may not have the budget for high-end AI consulting but need to automate low-value tasks to improve employee retention.</p>
                
                <p>"Real stewardship means protecting your human capital," says Gwendalynn, a wealth consultant at HSBC focusing on machine learning, founder of Eve Count Pte. Ltd., and an incoming AI specialist at NTU. "By using AI to strip away the drudgery of manual data entry, companies can offer better work-life balance and retention benefits to their staff. This is the 'S' in ESG (Social) made practical."</p>
                
                <h3 className='text-white'>Event Mechanics & The "Commitment Bond"</h3>
                <p>To ensure a high-density environment of professional builders, the event utilizes a <strong>Refundable Commitment Bond</strong>. Admission is free, but participants place a deposit that is fully refunded upon physical attendance.</p>
                <ul>
                    <li><strong>For Companies:</strong> An opportunity to have a $50,000 problem solved for the cost of a sponsorship bounty.</li>
                    <li><strong>For Builders:</strong> Access to proprietary datasets and the chance to secure contracts with hiring managers on the spot.</li>
                </ul>

                <h3 className='text-white'>Call for Corporate Partners</h3>
                <p>Wise Venture is currently accepting "Challenge Statements" from three select corporate partners for the inaugural sprint. Interested organizations are invited to submit their operational bottlenecks for review.</p>

                 <Separator className="my-12 bg-slate-800" />
                
                <h3 className='text-white'>About Wise Venture</h3>
                <p>Wise Venture is a Singapore-based builder collective that helps organizations transition from renting intelligence to owning it. We leverage a network of specialized Ops-Engineers to deploy internal AI assets.</p>
                
                <h3 className='text-white'>Media Contact:</h3>
                <p>
                    Gwendalynn Lim<br/>
                    Organizer, The Latency Sprint<br/>
                    <a href="mailto:gwen@evecount.com" className="text-blue-400 hover:underline">gwen@evecount.com</a><br/>
                    <a href="https://linkedin.com/in/gwendalynn-lim" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">LinkedIn Profile</a>
                </p>

                <p className="text-center font-bold text-2xl tracking-widest"># # #</p>
            </article>
        </div>

      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        <LegalFooter />
      </footer>

    </div>
  );
};
