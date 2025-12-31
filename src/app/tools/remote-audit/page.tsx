
'use client';

import React, { useState } from 'react';
import { Download, AlertTriangle, ArrowRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RemoteAuditPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    locations: 'Bali, Bangkok',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const FormInput = ({ label, value, onChange, placeholder }: { label: string, value: string, onChange: (value: string) => void, placeholder: string }) => (
    <div className="space-y-3 text-left">
      <label className="text-sm font-bold text-slate-300 uppercase tracking-widest font-mono">{label}</label>
      <input required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-base text-slate-200 transition-all placeholder:text-slate-700 font-medium" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,#1e293b,transparent)] opacity-40"></div>
      <div className="w-full max-w-2xl relative z-10 space-y-8">
        
        <header className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-2">
              <Globe size={28} className="text-blue-500" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Remote Team Compliance Auditor</h1>
            <p className="text-slate-400 max-w-lg mx-auto">Is your remote team actually legal? Check your exposure to foreign labor laws.</p>
        </header>

        {submitted ? (
          <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center">
                  <AlertTriangle size={32} className="text-red-500" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Compliance Risk Detected</h3>
                    <p className="text-red-400 text-sm font-bold">Your Singapore WICA does not cover staff in Bali or Bangkok.</p>
                </div>
            </div>
            
            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 mt-6">
                <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                <div className='space-y-2'>
                    <h4 className="font-bold text-amber-300">Liability Alert: Personal Liability Detected</h4>
                    <p className="text-amber-400/80 text-sm leading-relaxed">
                        You are personally liable for medical bills and workplace accidents for your foreign remote staff. Standard insurance does not cover this.
                    </p>
                    <button className="flex items-center gap-2 text-xs font-bold text-white hover:text-amber-300 transition-colors pt-2">
                        Get a 'Global Nomad' Team Policy (Starts at $80/mo) <ArrowRight size={14} />
                    </button>
                </div>
            </div>

          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
            <div>
                <FormInput label="Where does your team live? (Comma-separated)" value={formData.locations} onChange={(v) => setFormData({...formData, locations: v})} placeholder="e.g. Bali, Johor Bahru, Bangkok" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              Audit Compliance
            </button>
          </form>
        )}
        <p className="text-center text-[10px] text-slate-700 font-mono uppercase tracking-[0.2em]">Powered by Wise Venture Intelligence. Assessing Risk. Ensuring Equity.</p>
      </div>
    </div>
  );
};

export default RemoteAuditPage;

    