
'use client';

import React, { useState } from 'react';
import { Shield, FileText, Download, AlertTriangle, ArrowRight } from 'lucide-react';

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
    // In a real scenario, this would trigger PDF generation and account creation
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
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                  <Download size={32} className="text-emerald-500" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Your Document is Ready</h3>
                    <p className="text-slate-400 text-sm">A secure link has been sent to your inbox.</p>
                </div>
            </div>
            
            {/* The "Trap" Banner */}
            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 mt-6">
                <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                <div className='space-y-2'>
                    <h4 className="font-bold text-amber-300">Coverage Alert: Liability Risk Detected</h4>
                    <p className="text-amber-400/80 text-sm leading-relaxed">
                        Heads Up: Independent contractors in your jurisdiction may not have WICA coverage, creating a potential liability gap.
                    </p>
                    <button className="flex items-center gap-2 text-xs font-bold text-white hover:text-amber-300 transition-colors pt-2">
                        Explore Group Personal Accident Options <ArrowRight size={14} />
                    </button>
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
        <p className="text-center text-[10px] text-slate-700 font-mono uppercase tracking-[0.2em]">Powered by Wise Venture Intelligence. Assessing Risk. Ensuring Equity.</p>
      </div>
    </div>
  );
};

export default CommissionGeneratorPage;

    