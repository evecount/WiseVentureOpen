
'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import { Shield, Download, AlertTriangle, ArrowRight, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';

export const metadata: Metadata = {
    title: 'Key Person Risk Calculator | Wise Venture',
    description: "What's the financial impact if a key founder leaves? Quantify your 'Key Person' risk and learn how to build a more resilient company by protecting your most valuable assets.",
};

// Minimal Firebase config for this page
const firebaseConfig = {
    "projectId": "referru-outreach-ai",
    "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
    "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
    "authDomain": "referru-outreach-ai.firebaseapp.com",
};
const appId = 'wise-venture';

const KeymanCalculatorPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    revenue: '5000000',
    impact: '60',
    email: '',
  });
  const [exposure, setExposure] = useState(0);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const calculatedExposure = Number(formData.revenue) * (Number(formData.impact) / 100);
    setExposure(calculatedExposure);
    
    try {
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');

        const params = new URLSearchParams(window.location.search);
        const referralId = params.get('ref');

        await addDoc(publicLeadsRef, {
            email: formData.email,
            tool: 'Key Person Risk Calculator',
            inputs: { revenue: Number(formData.revenue), founderImpact: Number(formData.impact) },
            output: { unhedgedRisk: calculatedExposure },
            ownerId: referralId || 'direct',
            createdAt: serverTimestamp(),
            status: 'Lead Captured',
        });

        setSubmitted(true);
    } catch(err) {
        console.error("Error submitting to Firestore: ", err);
        setSubmitted(true);
    }
  };

  const FormInput = ({ label, value, onChange, placeholder, type = "text" }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, type?: string }) => (
    <div className="space-y-3 text-left">
      <label className="text-sm font-bold text-slate-300 uppercase tracking-widest font-mono">{label}</label>
      <input type={type} required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-base text-slate-200 transition-all placeholder:text-slate-700 font-medium" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,#1e293b,transparent)] opacity-40"></div>
      <div className="w-full max-w-2xl relative z-10 space-y-8">
        
        <header className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-2">
              <UserX size={28} className="text-blue-500" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Key Person Risk Calculator</h1>
            <p className="text-slate-400 max-w-lg mx-auto">What happens to the share price if the Founder gets hit by a bus? Calculate your 'Key Person' risk value.</p>
        </header>

        {submitted ? (
          <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center">
                  <AlertTriangle size={32} className="text-red-500" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Risk Exposure Calculated</h3>
                    <p className="text-red-400 text-sm font-bold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(exposure)} Unhedged Risk</p>
                </div>
            </div>
            
            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 mt-6">
                <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                <div className='space-y-2'>
                    <h4 className="font-bold text-amber-300">Liability Alert: Unhedged Risk</h4>
                    <p className="text-amber-400/80 text-sm leading-relaxed">
                        Your business faces a significant financial loss if this key person exits unexpectedly. This is a critical, unhedged risk on your balance sheet.
                    </p>
                    <button className="flex items-center gap-2 text-xs font-bold text-white hover:text-amber-300 transition-colors pt-2">
                        See How to Hedge This with a Keyman Policy (Tax Deductible) <ArrowRight size={14} />
                    </button>
                </div>
            </div>

          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <FormInput label="Annual Revenue (USD)" value={formData.revenue} onChange={(e) => setFormData({...formData, revenue: e.target.value})} placeholder="e.g. 5000000" type="number" />
                <FormInput label="Founder's Impact (%)" value={formData.impact} onChange={(e) => setFormData({...formData, impact: e.target.value})} placeholder="e.g. 60" type="number" />
            </div>
            <FormInput label="Your Email to Send Analysis" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="e.g. your@email.com" type="email" />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              Calculate Exposure
            </button>
          </form>
        )}
        <LegalFooter />
      </div>
    </div>
  );
};

export default KeymanCalculatorPage;

    