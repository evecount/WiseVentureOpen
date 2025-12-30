
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged,
  signOut,
  type Auth
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc,
  onSnapshot, 
  query, 
  addDoc, 
  serverTimestamp,
  type Firestore
} from 'firebase/firestore';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Shield, 
  Users, 
  Database, 
  Cpu, 
  Plus, 
  LayoutDashboard, 
  ChevronRight, 
  BarChart3, 
  Lock,
  Search,
  CheckCircle2,
  FileText,
  Zap,
  Activity,
  KeyRound,
  Fingerprint,
  AlertCircle,
  LogOut,
  ShieldCheck,
  QrCode,
  Share2,
  Download,
  ExternalLink,
  Smartphone,
  ArrowRight
} from 'lucide-react';

// --- Firebase Configuration & Strategic Identity ---
const firebaseConfig = {
  "projectId": "referru-outreach-ai",
  "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
  "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
  "authDomain": "referru-outreach-ai.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "331509652148"
};
const appId = 'equity-intelligence-studio';

interface FirebaseInstances {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}

const App = () => {
  // Strategic State Management
  const [user, setUser] = useState<any>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [view, setView] = useState('landing'); // 'landing', 'login', 'dashboard', 'public-capture'
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [referralId, setReferralId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({ 
    name: '', title: '', company: '', technicalGap: '', sector: 'Tech'
  });

  const { app, auth, db } = useMemo<Partial<FirebaseInstances>>(() => {
    try {
      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const db = getFirestore(app);
      return { app, auth, db };
    } catch (e) {
      console.error("Firebase initialization error:", e);
      return {};
    }
  }, []);

  // 1. App Routing Logic
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      setReferralId(ref);
      setView('public-capture');
    }
  }, []);

  useEffect(() => {
    if (view === 'login' || view === 'public-capture') return;

    if (!user) {
      setView('landing');
    } else {
      setView('dashboard');
    }
  }, [user, view]);


  // 2. Authentication Lifecycle (Rule 3)
  useEffect(() => {
    if (!auth) return;
    
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  // Secure Passcode / Token Verification
  const handlePasscodeLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      // This is a placeholder for custom token logic.
      if (passcode === "GFTN-2025") {
        await signInAnonymously(auth);
        setView('dashboard');
      } else {
        // This will likely fail without a real backend generating tokens.
        await signInWithCustomToken(auth, passcode);
        setView('dashboard');
      }
    } catch (err) {
      setAuthError("Unauthorized Token. Access Denied.");
      // Fallback for demo purposes
      if (passcode === "GFTN-2025") {
        await signInAnonymously(auth);
        setView('dashboard');
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        setView('landing');
      });
    }
  };

  // 3. Intelligence Aggregation (Rules 1 & 2)
  useEffect(() => {
    if (!user || referralId || !db) return; 

    const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
    const unsubscribe = onSnapshot(publicLeadsRef, (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const filteredLeads = leadsData.filter(l => l.ownerId === user.uid || user.uid === 'ARCHITECT_ID');
      setLeads(filteredLeads.sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds));
    }, (err) => console.error("Sync Interrupted", err));

    return () => unsubscribe();
  }, [user, referralId, db]);

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
        setStep(2);
        return;
    }

    try {
      // For public submissions, we need to ensure an owner is assigned.
      let finalOwnerId = referralId || user?.uid || 'public-enrollment-lead';

      const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
      await addDoc(publicLeadsRef, {
        ...formData,
        ownerId: finalOwnerId,
        createdAt: serverTimestamp(),
        status: 'Pilot Vetting',
        source: referralId ? 'QR_SCAN' : 'LANDING_PAGE',
        intelligenceTier: formData.technicalGap.toLowerCase().includes('quantum') ? 'Quantum-Ready' : 'Classical-ML'
      });
      
      setSubmitted(true);
      
    } catch (err) { console.error("Injection Error:", err); }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-slate-400 gap-4">
      <Cpu className="animate-spin text-blue-500" size={48} />
      <p className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-50">Secure_Handshake_Initiated</p>
    </div>
  );

  // --- VIEW: LANDING PAGE (For Ad Campaigns / COIs) ---
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
        <div className="container mx-auto px-6 py-12 relative z-10">
          <header className="flex justify-between items-center mb-24">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
                <Shield size={18} className="text-white" />
              </div>
              <h1 className="font-black text-sm tracking-tighter text-white uppercase">Equity Intelligence</h1>
            </div>
            <button onClick={() => setView('login')} className="px-5 py-2.5 bg-slate-800/50 border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-colors">Team Login</button>
          </header>

          <main className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-bold uppercase tracking-widest italic">
                Confidential Research Initiative
              </div>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-[1.1]">Join the APAC Equity Intelligence Project</h1>
              <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
                As a trusted Center of Influence—a premier CPA, attorney, or consultant—your insights are invaluable. We are aggregating expert perspectives to build a proprietary benchmark of executive equity and compensation strategies across the APAC region.
              </p>
              <p className="text-slate-500 text-sm max-w-lg">
                Contribute your anonymous "voice of the customer" data and gain priority access to the resulting intelligence briefs. Help shape the future of strategic wealth architecture.
              </p>
            </div>
            
            <div>
            {submitted ? (
              <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-emerald-500" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Session Authorized: Welcome</h3>
                        <p className="text-slate-400 text-sm">Hello {formData.name}, thank you for contributing.</p>
                    </div>
                </div>
                <div className="text-slate-400 text-xs space-y-4 leading-relaxed prose prose-sm prose-invert prose-p:my-0 prose-headings:my-0">
                    <p>By sharing your perspective on {formData.company}'s current technical gaps, you have helped us move one step closer to bridging the "Intelligence Latency" that currently plagues the APAC wealth landscape.</p>
                    <h4 className="font-bold text-white !mt-4">What Happens Next?</h4>
                    <p>As a Founding Member of this research cycle, your data is now being processed by our proprietary Machine Learning engine. My team and I are analyzing your specific "Technical Gap" against our current sector benchmarks.</p>
                    <p>You can expect:</p>
                    <ul className="list-disc list-outside pl-4 space-y-1">
                      <li><span className="font-bold text-slate-300">The Alpha Briefing:</span> A preliminary summary of our aggregate findings.</li>
                      <li><span className="font-bold text-slate-300">Technical Alignment:</span> A 10-minute briefing call with me to discuss "Horizontal Solution Strategies".</li>
                      <li><span className="font-bold text-slate-300">Strategic Access:</span> Monthly "Studio Notes" with data-backed institutional insights.</li>
                    </ul>
                     <p className="text-[11px] text-slate-500 pt-4">
                        Note: This initiative is an advisor-led research motion within my team at HSBC Life and is designed to identify economic opportunities through technical innovation.
                    </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
                 <div className="space-y-2 text-center">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Stage {step} of 2</span>
                  <h3 className="text-center font-bold text-white text-lg uppercase tracking-widest">{step === 1 ? 'Strategic Profile' : 'Technical Intelligence'}</h3>
                </div>

                {step === 1 ? (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="grid grid-cols-2 gap-6">
                            <FormInput label="Your Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="Full Name" />
                            <FormInput label="Organization" value={formData.company} onChange={(v) => setFormData({...formData, company: v})} placeholder="Firm or Company Name" />
                        </div>
                        <FormInput label="Professional Title" value={formData.title} onChange={(v) => setFormData({...formData, title: v})} placeholder="e.g. Partner, CPA" />
                    </div>
                ) : (
                    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">Observed Gap in Client Equity/Benefits</label>
                            <textarea required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px] text-sm text-slate-300 placeholder:text-slate-800 transition-all" value={formData.technicalGap} onChange={(e) => setFormData({...formData, technicalGap: e.target.value})} placeholder="Describe a common challenge you see..." />
                        </div>
                    </div>
                )}
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                   {step === 1 ? 'Next Phase' : 'Submit & Enroll'} <ArrowRight size={16}/>
                </button>
              </form>
            )}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // --- VIEW: PUBLIC LEAD CAPTURE (Scan Result) ---
  if (view === 'public-capture') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,#1e293b,transparent)] opacity-40"></div>
        <div className="w-full max-w-xl relative z-10 space-y-8">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-2">
              <Database size={28} className="text-blue-500" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Equity Intelligence Pilot</h1>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-[0.2em]">Sourcing Sector Benchmarks • Member ID: {referralId?.substring(0,8)}</p>
          </div>

          {submitted ? (
              <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-left space-y-6 animate-in zoom-in duration-500">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-emerald-500" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Session Authorized: Welcome</h3>
                        <p className="text-slate-400 text-sm">Hello {formData.name}, thank you for contributing.</p>
                    </div>
                </div>
                <div className="text-slate-400 text-xs space-y-4 leading-relaxed prose prose-sm prose-invert prose-p:my-0 prose-headings:my-0">
                    <p>By sharing your perspective on {formData.company}'s current technical gaps, you have helped us move one step closer to bridging the "Intelligence Latency" that currently plagues the APAC wealth landscape.</p>
                    <h4 className="font-bold text-white !mt-4">What Happens Next?</h4>
                    <p>As a Founding Member of this research cycle, your data is now being processed by our proprietary Machine Learning engine. My team and I are analyzing your specific "Technical Gap" against our current sector benchmarks.</p>
                    <p>You can expect:</p>
                    <ul className="list-disc list-outside pl-4 space-y-1">
                      <li><span className="font-bold text-slate-300">The Alpha Briefing:</span> A preliminary summary of our aggregate findings.</li>
                      <li><span className="font-bold text-slate-300">Technical Alignment:</span> A 10-minute briefing call with me to discuss "Horizontal Solution Strategies".</li>
                      <li><span className="font-bold text-slate-300">Strategic Access:</span> Monthly "Studio Notes" with data-backed institutional insights.</li>
                    </ul>
                     <p className="text-[11px] text-slate-500 pt-4">
                        Note: This initiative is an advisor-led research motion within my team at HSBC Life and is designed to identify economic opportunities through technical innovation.
                    </p>
                </div>
              </div>
          ) : (
            <form onSubmit={handleSubmitLead} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <FormInput label="Your Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="Full Name" />
                <FormInput label="Organization" value={formData.company} onChange={(v) => setFormData({...formData, company: v})} placeholder="Company Name" />
              </div>
              <FormInput label="Professional Title" value={formData.title} onChange={(v) => setFormData({...formData, title: v})} placeholder="e.g. VP of Operations" />
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">What is the #1 Gap in your current Equity/Benefits strategy?</label>
                <textarea required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none min-h-[140px] text-sm text-slate-300 placeholder:text-slate-900 transition-all" value={formData.technicalGap} onChange={(e) => setFormData({...formData, technicalGap: e.target.value})} placeholder="Describe your technical or wealth generation challenge..." />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                Submit Voice of Customer
              </button>
            </form>
          )}
          <p className="text-center text-[9px] text-slate-700 font-mono uppercase tracking-[0.2em]">© 2025 Equity Intelligence Studio • Confidential Research Protocol</p>
        </div>
      </div>
    );
  }

  // --- VIEW: SECURE GATEWAY (Team Login) ---
  if (view === 'login' || !user) return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0f172a,transparent)] opacity-40"></div>
      <div className="w-full max-w-md relative z-10 space-y-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl mb-4 relative">
            <ShieldCheck size={40} className="text-blue-500" />
            <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full"></div>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Equity Intelligence Studio</h1>
          <p className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.25em]">Secure Terminal • GFTN Framework</p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] backdrop-blur-3xl shadow-2xl">
          <form onSubmit={handlePasscodeLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                <KeyRound size={12} className="text-blue-500" /> Authorized Passcode / Token
              </label>
              <input type="password" required disabled={isAuthenticating} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white font-mono tracking-[0.5em] placeholder:text-slate-800 transition-all text-center" value={passcode} onChange={(e) => setPasscode(e.target.value)} placeholder="••••••••" />
            </div>
            {authError && <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs font-medium animate-pulse"><AlertCircle size={14} /> {authError}</div>}
            <button type="submit" disabled={isAuthenticating} className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 group uppercase tracking-[0.15em] text-xs">
              {isAuthenticating ? <Cpu className="animate-spin" size={16} /> : <Fingerprint size={16} />} Authenticate
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Sidebar Navigation */}
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl z-50">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-black text-xs tracking-tighter text-white uppercase leading-none">Equity Intelligence</h1>
              <p className="text-[9px] text-blue-500 font-mono uppercase tracking-widest mt-1">Studio_Secure</p>
            </div>
          </div>
          <div className="space-y-1">
            <NavItem active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem active={view === 'add-lead'} onClick={() => setView('add-lead')} icon={<Plus size={18} />} label="Inject Lead" />
            <NavItem active={view === 'share'} onClick={() => setView('share')} icon={<QrCode size={18} />} label="Share Studio" />
            <NavItem active={view === 'research'} onClick={() => setView('research')} icon={<BarChart3 size={18} />} label="Intelligence" />
          </div>
        </div>
        <div className="absolute bottom-0 w-full p-6 space-y-4">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase text-slate-500 hover:text-red-400 transition-colors border border-slate-800 rounded-xl bg-slate-900/30">
            <LogOut size={14} /> Terminate
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-64 min-h-screen">
        <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-full">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[9px] text-emerald-500 font-black tracking-widest uppercase italic">Lead Factory Link Active</span>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {view === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-700">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard label="Leads Aggregated" value={leads.length} icon={<Database className="text-blue-400" />} change="Your Secured Pool" />
                <StatCard label="Acquisition Flow" value="Live" icon={<Smartphone className="text-emerald-400" />} change="QR Attribution On" />
                <StatCard label="Market Intel" value="Active" icon={<Zap className="text-purple-400" />} change="Pilot Benchmarks" />
                <StatCard label="Security" value="AES-256" icon={<Lock className="text-amber-400" />} change="Silo Protocol" />
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl backdrop-blur-sm">
                <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
                  <div>
                    <h3 className="font-black text-xl text-white uppercase tracking-tighter italic">Acquisition Queue</h3>
                    <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mt-1">Direct attribution enabled via QR</p>
                  </div>
                </div>
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left">
                    <thead className="bg-slate-800/20 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">
                      <tr>
                        <th className="px-8 py-6 text-white/50">Prospect</th>
                        <th className="px-8 py-6 text-white/50">Organization</th>
                        <th className="px-8 py-6 text-white/50">Source</th>
                        <th className="px-8 py-6 text-white/50">Technical Gap</th>
                        <th className="px-8 py-6 text-white/50">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-blue-600/5 transition-colors group">
                          <td className="px-8 py-6">
                            <div className="font-bold text-white">{lead.name}</div>
                            <div className="text-[9px] text-slate-500 uppercase font-mono">{lead.title}</div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="px-3 py-1 rounded-lg bg-slate-800/80 text-[10px] font-black text-slate-400 border border-slate-700 uppercase">{lead.company}</span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="text-[10px] font-black uppercase text-blue-400 flex items-center gap-1">
                              {lead.source === 'QR_SCAN' ? <QrCode size={10} /> : <Plus size={10} />}
                              {lead.source || 'MANUAL'}
                            </div>
                          </td>
                          <td className="px-8 py-6 text-slate-500 italic max-w-xs truncate">"{lead.technicalGap}"</td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-500 uppercase">
                              <CheckCircle2 size={12} /> {lead.status}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {view === 'share' && (
            <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500 text-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-bold uppercase tracking-widest italic">Attribution Engine Activated</div>
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Your Strategic Studio QR</h2>
                <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">Download your unique QR code or copy your link to start aggregating leads with direct attribution.</p>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl backdrop-blur-3xl flex flex-col items-center gap-8">
                <div className="p-6 bg-white rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.3)] group relative">
                  { user && <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(window.location.origin + window.location.pathname + '?ref=' + user?.uid)}`} 
                    alt="Studio QR" 
                    className="w-48 h-48"
                  /> }
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
                    <Smartphone className="text-blue-600 animate-bounce" size={48} />
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                    <p className="text-[10px] font-mono text-blue-500 truncate text-left flex-1 uppercase">
                      {user && `${window.location.origin}${window.location.pathname}?ref=${user.uid.substring(0,8)}...`}
                    </p>
                    <button onClick={() => {
                      if(!user) return;
                      const link = window.location.origin + window.location.pathname + '?ref=' + user.uid;
                      navigator.clipboard.writeText(link);
                    }} className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 transition-colors text-slate-300">
                      <Share2 size={16} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-blue-900/20">
                      <Download size={14} /> Download QR
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] border border-slate-700">
                      <ExternalLink size={14} /> Test Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'add-lead' && (
            <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in duration-300">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/5 border border-blue-500/20 rounded-full text-blue-400 text-[9px] font-black uppercase tracking-[0.3em] italic">Manual Intelligence Ingestion</div>
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Record Field Insight</h2>
                <p className="text-slate-500 text-sm font-medium">Record a lead acquired through offline strategic engagement.</p>
              </div>
              <form onSubmit={handleSubmitLead} className="bg-slate-900/30 border border-slate-800 p-12 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <FormInput label="Prospect Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="Name" />
                  <FormInput label="Professional Title" value={formData.title} onChange={(v) => setFormData({...formData, title: v})} placeholder="Title" />
                </div>
                <FormInput label="Organization" value={formData.company} onChange={(v) => setFormData({...formData, company: v})} placeholder="Company" />
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Technical Gap Insight</label>
                  <textarea required className="w-full bg-slate-950/50 border border-slate-800 rounded-[2rem] px-8 py-6 focus:ring-2 focus:ring-blue-600 outline-none min-h-[160px] text-sm text-slate-300 transition-all placeholder:text-slate-900" value={formData.technicalGap} onChange={(e) => setFormData({...formData, technicalGap: e.target.value})} placeholder="Strategic gap detail..." />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-[2rem] shadow-2xl uppercase tracking-[0.2em] text-xs">
                  Aggregate Intelligence
                </button>
              </form>
            </div>
          )}

          {view === 'research' && (
            <div className="space-y-8">
              <div className="bg-slate-900/40 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5"><Cpu size={300} /></div>
                <div className="relative z-10 space-y-6 max-w-xl">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Intelligence Engine</h2>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">Aggregating **QR-sourced** and **Manual** data to identify anomalies in APAC wealth architecture. Every lead contributes to the 'Knowledge Graph'.</p>
                  <div className="flex gap-4 pt-6">
                    <button className="bg-white text-slate-950 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-colors shadow-2xl">Execute Analysis</button>
                    <button className="bg-slate-800 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-700">Quantum Map</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const FormInput = ({ label, value, onChange, placeholder }: { label: string, value: string, onChange: (value: string) => void, placeholder: string }) => (
  <div className="space-y-3 px-1 text-left">
    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest font-mono">{label}</label>
    <input required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-sm text-slate-200 transition-all placeholder:text-slate-900 font-medium" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
  </div>
);

const NavItem = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[11px] font-black transition-all duration-300 group uppercase tracking-widest ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20 shadow-inner' : 'text-slate-600 hover:bg-slate-900 hover:text-slate-300 border border-transparent opacity-80'}`}>
    <span className={`${active ? 'text-blue-500' : 'text-slate-700 group-hover:text-slate-500'}`}>{icon}</span>
    {label}
  </button>
);

const StatCard = ({ label, value, icon, change }: { label: string, value: string | number, icon: React.ReactNode, change: string }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-7 rounded-[2rem] shadow-2xl hover:border-blue-500/30 transition-all group">
    <div className="flex items-center justify-between mb-6">
      <div className="p-3 rounded-2xl bg-slate-950 group-hover:bg-blue-600/20 transition-colors shadow-inner">{icon}</div>
      <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.25em]">{label}</span>
    </div>
    <div className="text-3xl font-black mb-1 tracking-tighter text-white uppercase italic">{value}</div>
    <div className="text-[9px] text-slate-600 font-mono uppercase tracking-widest">{change}</div>
  </div>
);

export default App;

    