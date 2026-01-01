
'use client';

import React from 'react';
import Link from 'next/link';
import { Newspaper, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';
import { Separator } from '@/components/ui/separator';

export const MediaClientPage = () => {
  const boilerplate = {
    short: "Wise Venture is an advisory firm focused on building sustainable relationships between employers and their teams through strategic employee benefits, wealth accumulation strategies, and robust protection.",
    long: "Wise Venture's core thesis is that a company's greatest asset is its human capital. By investing in the financial health and security of their people, companies build a more resilient, loyal, and high-performing organization. This is not just good ESG; it is a competitive advantage. Through a suite of high-utility tools and intelligence briefings, Wise Venture provides business owners, leaders, and their advisors with the resources to identify and close critical gaps in their workforce architecture."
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

        <div className="space-y-12">
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl">
                <h2 className="text-2xl font-black text-white tracking-tighter mb-4">Our Mission</h2>
                <p className="text-slate-300 leading-relaxed">
                    Wise Venture is dedicated to building sustainable, high-trust relationships between employers and their teams. We believe that investing in the financial health and security of employees is not just a social good but a powerful competitive advantage. Our tools and intelligence help leaders architect a workforce that is resilient, loyal, and high-performing.
                </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl">
                <h2 className="text-2xl font-black text-white tracking-tighter mb-4">Boilerplates</h2>
                <div className="space-y-6">
                    <div>
                        <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-2">Short Description</h3>
                        <p className="text-slate-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800">{boilerplate.short}</p>
                    </div>
                     <div>
                        <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-2">Long Description</h3>
                        <p className="text-slate-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800">{boilerplate.long}</p>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl text-center">
                <div className="flex justify-center mb-4">
                    <Mail size={24} className="text-blue-400" />
                </div>
                <h2 className="text-2xl font-black text-white tracking-tighter mb-2">Contact</h2>
                <p className="text-slate-400 mb-6">For all media inquiries, please reach out to our team.</p>
                <Button asChild className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                    <a href="mailto:gwen@evecount.com">Contact Us</a>
                </Button>
            </div>
        </div>

      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        <LegalFooter />
      </footer>

    </div>
  );
};
