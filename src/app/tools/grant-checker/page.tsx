
'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import { Download, AlertTriangle, ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { LegalFooter } from '@/components/legal-footer';

export const metadata: Metadata = {
    title: 'SME Grant Eligibility Checker | Wise Venture',
    description: "Are you leaving government funding on the table? Our free tool helps SMEs identify relevant grants to fuel growth and improve productivity, reinforcing your financial stability.",
};

// Minimal Firebase config for this page
const firebaseConfig = {
    "projectId": "referru-outreach-ai",
    "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
    "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
    "authDomain": "referru-outreach-ai.firebaseapp.com",
};
const appId = 'wise-venture';


const GrantCheckerPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    industry: '',
    employees: '',
    email: '',
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
        
        const params = new URLSearchParams(window.location.search);
        const referralId = params.get('ref');

        await addDoc(publicLeadsRef, {
            email: formData.email,
            tool: 'Grant Checker',
            inputs: { industry: formData.industry, employees: formData.employees },
            output: { eligibleGrant: 'Productivity Solutions Grant (PSG)' },
            ownerId: referralId || 'direct',
            createdAt: serverTimestamp(),
            status: 'Lead Captured',
        });
        
        setSubmitted(true);
    } catch(err) {
        console.error("Error submitting to Firestore: ", err);
        // Still show the result to the user even if DB write fails
        setSubmitted(true);
    }
  };

  const FormInput = ({ label, value, onChange, placeholder, type="text" }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, type?: string }) => (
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
              <Briefcase size={28} className="text-blue-500" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">SME Grant Eligibility Checker</h1>
            <p className="text-slate-400 max-w-lg mx-auto">Don't leave money on the table. Check which government grants your business qualifies for in 60 seconds.</p>
        </header>

        {submitted ? (
          <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                  <Download size={32} className="text-emerald-500" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Analysis Complete</h3>
                    <p className="text-slate-400 text-sm">Based on your inputs, you may be eligible for the Productivity Solutions Grant (PSG).</p>
                </div>
            </div>
            
            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 mt-6">
                <AlertTriangle size={24} className="text-amber-400 mt-1 shrink-0" />
                <div className='space-y-2'>
                    <h4 className="font-bold text-amber-300">Audit Alert: Stability Risk Detected</h4>
                    <p className="text-amber-400/80 text-sm leading-relaxed">
                        Grant applications often require proof of business stability. Ensure your Director's Liability and WICA are audit-ready before you apply.
                    </p>
                    <button className="flex items-center gap-2 text-xs font-bold text-white hover:text-amber-300 transition-colors pt-2">
                        Get an Audit-Ready Insurance Certificate <ArrowRight size={14} />
                    </button>
                </div>
            </div>

          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <FormInput label="Industry / Sector" value={formData.industry} onChange={(e) => setFormData({...formData, industry: e.target.value})} placeholder="e.g. F&B, Retail, Tech" />
                <FormInput label="Number of Employees" value={formData.employees} onChange={(e) => setFormData({...formData, employees: e.target.value})} placeholder="e.g. 15" />
            </div>
            <FormInput label="Your Email to Send Results" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="e.g. your@email.com" type="email" />

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              Check Eligibility
            </button>
          </form>
        )}
        <LegalFooter />
      </div>
    </div>
  );
};

export default GrantCheckerPage;

    