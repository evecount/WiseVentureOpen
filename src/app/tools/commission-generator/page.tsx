
'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import { Shield, FileText, Download, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';

export const metadata: Metadata = {
    title: 'Commission Agreement Generator | Wise Venture',
    description: 'Instantly generate a secure, compliant commission-only agreement for free. A key tool for building a sustainable and protected sales force.',
};

const CommissionGeneratorPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    role: '',
    commissionRate: '',
    companyName: '',
    contractorName: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const FormInput = ({ label, value, onChange, placeholder, type = "text" }: { label: string, value: string, onChange: (value: string) => void, placeholder: string, type?: string }) => (
    <div className="space-y-3 text-left">
      <label className="text-sm font-bold text-slate-300 uppercase tracking-widest font-mono">{label}</label>
      <input type={type} required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-base text-slate-200 transition-all placeholder:text-slate-700 font-medium" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,#1e293b,transparent)] opacity-40"></div>
      <div className="w-full max-w-2xl relative z-10 space-y-8">
        
        <header className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-2">
              <FileText size={28} className="text-blue-500" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Commission Agreement Generator</h1>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-[0.2em]">Referru Module • Tier 3 Access</p>
        </header>

        {submitted ? (
          <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
            <div className="prose prose-invert prose-p:text-slate-300 max-w-none">
              <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} className="text-emerald-500" />
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-white mt-0">Your Commission Agreement is ready.</h3>
                      <p className="text-slate-400 text-sm mt-1">
                        A **Commission-Based Service Agreement** for a **{formData.role}** has been generated.
                      </p>
                       <Button size="sm" className="mt-4 bg-blue-600 hover:bg-blue-500">
                          <Download size={16} className="mr-2"/> Download PDF
                       </Button>
                  </div>
              </div>
              
              <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 not-prose">
                  <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                  <div className='space-y-2'>
                      <h4 className="font-bold text-amber-300">Compliance & Liability Notice</h4>
                      <p className="text-amber-400/80 text-sm leading-relaxed">
                          Because this is a "Contract for Service" (100% Commission), your new hire **does not** qualify for statutory Employee Benefits (CPF, WICA, or Medical). However, **you may still be liable** under common law if they are injured while performing duties for you. We recommend closing this gap immediately.
                      </p>
                      <div className="text-xs space-y-2 pt-2">
                        <p className="font-bold text-slate-300">Option A: <span className="font-medium text-slate-400">**Group Personal Accident (GPA):** Covers your liability for accidental injuries (~$50-$100/year per head).</span></p>
                        <p className="font-bold text-slate-300">Option B: <span className="font-medium text-slate-400">**Affinity Scheme:** Give your contractors access to Corporate Rates for their own insurance (Zero cost to you).</span></p>
                      </div>

                      <Button variant="link" className="p-0 h-auto text-amber-300 hover:text-white transition-colors text-sm font-bold">
                          View Coverage Options & Rates <ArrowRight size={14} className="ml-1" />
                      </Button>
                  </div>
              </div>

               <div className="prose-sm mt-8">
                  <h4 className='text-white'>Next Steps</h4>
                  <p>To edit this contract, manage your team, or activate the coverage above, log in to your **Wise Venture Console**.</p>
                  <Button variant="outline" size="sm">
                      Login to Dashboard
                  </Button>
              </div>

            </div>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <FormInput label="Company Name" value={formData.companyName} onChange={(v) => setFormData({...formData, companyName: v})} placeholder="Your Company LLC" />
                <FormInput label="Contractor Name" value={formData.contractorName} onChange={(v) => setFormData({...formData, contractorName: v})} placeholder="e.g. Jane Doe" />
            </div>
             <div className="grid md:grid-cols-2 gap-6">
                <FormInput label="Role/Title" value={formData.role} onChange={(v) => setFormData({...formData, role: v})} placeholder="e.g. Sales Director" />
                <FormInput label="Commission Rate (%)" type="number" value={formData.commissionRate} onChange={(v) => setFormData({...formData, commissionRate: v})} placeholder="e.g. 15" />
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              Generate Secure Agreement
            </button>
          </form>
        )}
        <LegalFooter />
      </div>
    </div>
  );
};

export default CommissionGeneratorPage;

    