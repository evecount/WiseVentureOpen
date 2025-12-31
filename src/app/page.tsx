'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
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
  ArrowRight,
  ChevronDown,
  Newspaper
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

const techGaps = [
    { value: 'Concentrated Stock Risk', label: 'Concentrated Stock Risk: Over-exposure without hedging or diversification logic.' },
    { value: 'Intelligence Latency', label: 'Intelligence Latency: Delayed reaction to market volatility.' },
    { value: 'Cross-Border Complexity', label: 'Cross-Border Complexity: Tax and transfer inefficiencies.' },
    { value: 'Legacy Preservation', label: 'Legacy Preservation: Lack of automated, high-stability structures.' }
];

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
    name: '',
    email: '',
    teamSize: '1-50',
    equityModel: 'RSUs',
    leadershipPriority: 'Wealth Preservation',
    technicalGap: 'Concentrated Stock Risk',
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
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        setReferralId(ref);
        setView('public-capture');
      } else {
        setView('landing');
      }
    }
  }, []);

  useEffect(() => {
    if (view === 'login' || view === 'public-capture' || view === 'landing') return;

    if (!user) {
      // This state is now handled by the explicit 'login' view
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
      if (u) {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            if (!params.get('ref')) { // Don't redirect if it's a QR scan
              if(view !== 'landing' && view !== 'public-capture' && view !== 'login') {
                setView('dashboard');
              }
            }
        }
      }
    });
    return () => unsubscribe();
  }, [auth, view]);

  // Secure Passcode / Token Verification
  const handlePasscodeLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!auth) return;
      setIsAuthenticating(true);
      setAuthError(null);

      try {
          if (passcode === "GFTN-2025") {
              await signInAnonymously(auth);
          } else {
              await signInWithCustomToken(auth, passcode);
          }
          setView('dashboard');
      } catch (err: any) {
          console.error("Authentication error:", err);
          if (err.code === 'auth/invalid-custom-token') {
              setAuthError("Unauthorized Token. Access Denied.");
          } else if (passcode === "GFTN-2025" && err.code !== 'auth/invalid-custom-token') {
              setAuthError("Anonymous sign-in failed. Please try again.");
          } else {
              setAuthError("An authentication error occurred.");
          }
      } finally {
          setIsAuthenticating(false);
      }
  };

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        setView('landing');
        setStep(1);
        setSubmitted(false);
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
  
  const handleResearchSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        if (!auth || !db) return;
        const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
        await addDoc(publicLeadsRef, {
            ...formData,
            ownerId: referralId || auth?.currentUser?.uid || 'direct', // Direct attribution
            createdAt: serverTimestamp(),
            status: 'Intelligence Analysis',
            source: referralId ? 'QR_SCAN' : 'LANDING_PAGE',
        });
        setSubmitted(true);
      } catch (err) { console.error("Injection Error:", err); }
    };


  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-slate-400 gap-4">
      <Cpu className="animate-spin text-blue-500" size={48} />
      <p className="text-xs font-mono uppercase tracking-[0.4em] opacity-50">Secure_Handshake_Initiated</p>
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest">
                Confidential Research Initiative
              </div>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-[1.1]">Join the APAC Equity Intelligence Project</h1>
              <p className="text-slate-300 text-lg max-w-lg leading-relaxed">
                As a trusted Center of Influence—a premier CPA, attorney, or consultant—your insights are invaluable. We are aggregating expert perspectives to build a proprietary benchmark of executive equity and compensation strategies across the APAC region.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4 text-center">
                  <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase">Technical Rigor</h3>
                  </div>
                   <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase">Confidentiality</h3>
                  </div>
                   <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase">Direct Impact</h3>
                  </div>
              </div>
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
                        <p className="text-slate-400 text-sm">Thank you for contributing to the Equity Intelligence Pilot.</p>
                    </div>
                </div>
                <div className="text-slate-300 text-sm space-y-4 leading-relaxed prose prose-sm prose-invert prose-p:my-0 prose-headings:my-0">
                    <p>By sharing your perspective, you have helped us move one step closer to bridging the "Intelligence Latency" that currently plagues the APAC wealth landscape.</p>
                    <h4 className="font-bold text-white !mt-6">What Happens Next?</h4>
                    <p>As a Founding Member of this research cycle, your data is now being processed by our proprietary Machine Learning engine. You can expect:</p>
                    <ul className="list-disc list-outside pl-4 space-y-2 mt-2">
                      <li><span className="font-bold text-slate-300">The Alpha Briefing:</span> A preliminary summary of our aggregate findings.</li>
                      <li><span className="font-bold text-slate-300">Technical Alignment:</span> A 10-minute briefing call to discuss "Horizontal Solution Strategies".</li>
                      <li><span className="font-bold text-slate-300">Strategic Access:</span> Monthly "Studio Notes" with data-backed institutional insights.</li>
                    </ul>
                </div>
              </div>
            ) : (
              <form onSubmit={step === 1 ? (e) => {e.preventDefault(); setStep(2)} : (e) => handleResearchSubmit(e)} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
                 <div className="space-y-2 text-center">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Confidential Research Brief</span>
                  <h3 className="text-center font-bold text-white text-2xl uppercase tracking-widest">{step === 1 ? 'Enroll in the Project' : 'Join the Advisory Board'}</h3>
                </div>

                {step === 1 ? (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <SelectInput label="Total Human Capital Managed" value={formData.teamSize} onChange={(v) => setFormData({...formData, teamSize: v})} options={['1-50', '51-200', '201-1000', '1000+']} />
                        <SelectInput label="Current Equity Distribution Model" value={formData.equityModel} onChange={(v) => setFormData({...formData, equityModel: v})} options={['RSUs', 'Stock Options', 'Deferred Cash', 'Complex Portfolio']} />
                        <SelectInput label="Primary Strategic Objective" value={formData.leadershipPriority} onChange={(v) => setFormData({...formData, leadershipPriority: v})} options={['Wealth Preservation', 'Talent Retention', 'Liquidity Optimization']} />
                        <SelectInput 
                            label="Key Friction Point" 
                            value={formData.technicalGap} 
                            onChange={(v) => setFormData({...formData, technicalGap: v})} 
                            options={techGaps} 
                        />
                    </div>
                ) : (
                    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                         <FormInput label="Your Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="e.g. Jane Doe" />
                         <FormInput label="Your Email" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} placeholder="For briefing access" />
                    </div>
                )}
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-base py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
                   {step === 1 ? 'Begin Assessment' : 'Authenticate & Join Pilot'} <ArrowRight size={18}/>
                </button>
              </form>
            )}
            </div>
          </main>

          <section className="mt-32 pt-16 border-t border-slate-800/40">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Explore the Ecosystem</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mt-2 text-lg">
                The Equity Intelligence project is more than a single initiative. Discover our other resources designed for modern workforce architects.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Link href="/intelligence-brief" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center">
                        <Newspaper size={20} className="text-blue-500" />
                    </div>
                    <div className="text-left flex-1">
                        <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">The Intelligence Brief</h3>
                        <p className="text-slate-400 text-sm mt-1">Weekly insights on compensation, compliance, and culture for leaders building the future of work. Subscribe for free.</p>
                        <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2">
                          Read & Subscribe <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
              </Link>
              <Link href="/tools/commission-generator" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center">
                        <FileText size={20} className="text-blue-500" />
                    </div>
                    <div className="text-left flex-1">
                        <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">Commission Contract Generator</h3>
                        <p className="text-slate-400 text-sm mt-1">Need to hire sales staff fast? Instantly generate a secure, compliant commission-only agreement for free.</p>
                         <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2">
                          Launch Tool <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
              </Link>
            </div>
          </section>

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
                        <p className="text-slate-400 text-sm">Hello, thank you for contributing.</p>
                    </div>
                </div>
                <div className="text-slate-300 text-sm space-y-4 leading-relaxed prose prose-sm prose-invert prose-p:my-0 prose-headings:my-0">
                    <p>By sharing your perspective, you have helped us move one step closer to bridging the "Intelligence Latency" that currently plagues the APAC wealth landscape.</p>
                    <h4 className="font-bold text-white !mt-4">What Happens Next?</h4>
                    <p>As a Founding Member of this research cycle, your data is now being processed by our proprietary Machine Learning engine.</p>
                    <p>You can expect:</p>
                    <ul className="list-disc list-outside pl-4 space-y-1">
                      <li><span className="font-bold text-slate-300">The Alpha Briefing:</span> A preliminary summary of our aggregate findings.</li>
                      <li><span className="font-bold text-slate-300">Technical Alignment:</span> A 10-minute briefing call to discuss "Horizontal Solution Strategies".</li>
                      <li><span className="font-bold text-slate-300">Strategic Access:</span> Monthly "Studio Notes" with data-backed institutional insights.</li>
                    </ul>
                </div>
              </div>
          ) : (
            <form onSubmit={handleResearchSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
              <FormInput label="Your Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="Full Name" />
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">What is the #1 Gap in your current Equity/Benefits strategy?</label>
                <textarea required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none min-h-[140px] text-sm text-slate-300 placeholder:text-slate-700 transition-all" value={formData.technicalGap} onChange={(e) => setFormData({...formData, technicalGap: e.target.value})} placeholder="Describe your technical or wealth generation challenge..." />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                Submit Voice of Customer
              </button>
            </form>
          )}
          <p className="text-center text-[10px] text-slate-700 font-mono uppercase tracking-[0.2em]">© 2025 Equity Intelligence Studio • Confidential Research Protocol</p>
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
          <p className="text-slate-500 text-xs font-mono uppercase tracking-[0.25em]">Secure Terminal • GFTN Framework</p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] backdrop-blur-3xl shadow-2xl">
          <form onSubmit={handlePasscodeLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                <KeyRound size={12} className="text-blue-500" /> Authorized Passcode / Token
              </label>
              <input type="password" required disabled={isAuthenticating} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white font-mono tracking-[0.5em] placeholder:text-slate-800 transition-all text-center" value={passcode} onChange={(e) => setPasscode(e.target.value)} placeholder="••••••••" />
            </div>
            {authError && <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs font-medium animate-pulse"><AlertCircle size={14} /> {authError}</div>}
            <button type="submit" disabled={isAuthenticating} className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 group uppercase tracking-[0.15em] text-sm">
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
              <h1 className="font-black text-sm tracking-tighter text-white uppercase leading-none">Equity Intelligence</h1>
              <p className="text-[10px] text-blue-500 font-mono uppercase tracking-widest mt-1">Studio_Secure</p>
            </div>
          </div>
          <div className="space-y-1">
            <NavItem active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem active={view === 'share'} onClick={() => setView('share')} icon={<QrCode size={18} />} label="Share Studio" />
            <NavItem active={view === 'research'} onClick={() => setView('research')} icon={<BarChart3 size={18} />} label="Intelligence" />
          </div>
        </div>
        <div className="absolute bottom-0 w-full p-6 space-y-4">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 text-xs font-black uppercase text-slate-500 hover:text-red-400 transition-colors border border-slate-800 rounded-xl bg-slate-900/30">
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
              <span className="text-[10px] text-emerald-500 font-black tracking-widest uppercase italic">Lead Factory Link Active</span>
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
                    <p className="text-xs text-slate-500 uppercase font-mono tracking-widest mt-1">Direct attribution enabled via QR</p>
                  </div>
                </div>
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left">
                    <thead className="bg-slate-800/20 text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">
                      <tr>
                        <th className="px-8 py-6 text-white/50">Prospect</th>
                        <th className="px-8 py-6 text-white/50">Details</th>
                        <th className="px-8 py-6 text-white/50">Objective</th>
                        <th className="px-8 py-6 text-white/50">Friction Point</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-blue-600/5 transition-colors group">
                          <td className="px-8 py-6">
                            <div className="font-bold text-white">{lead.name || 'Anonymous'}</div>
                            <div className="text-[10px] text-slate-500 uppercase font-mono">{lead.email || 'Not Provided'}</div>
                          </td>
                           <td className="px-8 py-6">
                            <div className="font-bold text-slate-300 text-sm">{lead.teamSize} Team</div>
                            <div className="text-[10px] text-slate-500 uppercase font-mono">{lead.equityModel}</div>
                          </td>
                          <td className="px-8 py-6 text-slate-400 font-medium text-sm">{lead.leadershipPriority}</td>
                          <td className="px-8 py-6 text-slate-500 italic max-w-xs truncate text-sm">"{lead.technicalGap}"</td>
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
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest italic">Attribution Engine Activated</div>
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Your Strategic Studio QR</h2>
                <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">Download your unique QR code or copy your link to start aggregating leads with direct attribution.</p>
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
                    <p className="text-xs font-mono text-blue-500 truncate text-left flex-1 uppercase">
                      {user && typeof window !== 'undefined' && `${window.location.origin}${window.location.pathname}?ref=${user.uid.substring(0,8)}...`}
                    </p>
                    <button onClick={() => {
                      if(!user || typeof window === 'undefined') return;
                      const link = window.location.origin + window.location.pathname + '?ref=' + user.uid;
                      navigator.clipboard.writeText(link);
                    }} className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 transition-colors text-slate-300">
                      <Share2 size={16} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg shadow-blue-900/20">
                      <Download size={14} /> Download QR
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold uppercase tracking-widest text-sm border border-slate-700">
                      <ExternalLink size={14} /> Test Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {view === 'research' && (
            <div className="space-y-8">
              <div className="bg-slate-900/40 border border-slate-800 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5"><Cpu size={300} /></div>
                <div className="relative z-10 space-y-6 max-w-xl">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Intelligence Engine</h2>
                  <p className="text-slate-300 text-base leading-relaxed font-medium">Aggregating **QR-sourced** and **Manual** data to identify anomalies in APAC wealth architecture. Every lead contributes to the 'Knowledge Graph'.</p>
                  <div className="flex gap-4 pt-6">
                    <button className="bg-white text-slate-950 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-50 transition-colors shadow-2xl">Execute Analysis</button>
                    <button className="bg-slate-800 text-white px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest border border-slate-700">Quantum Map</button>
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

const FormInput = ({ label, value, onChange, placeholder, type = "text" }: { label: string, value: string, onChange: (value: string) => void, placeholder: string, type?: string }) => (
  <div className="space-y-3 px-1 text-left">
    <label className="text-sm font-bold text-slate-300 uppercase tracking-widest font-mono">{label}</label>
    <input type={type} required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-base text-slate-200 transition-all placeholder:text-slate-700 font-medium" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
  </div>
);

const SelectInput = ({ label, value, onChange, options }: { label: string, value: string, onChange: (value: string) => void, options: (string | { value: string; label: string })[] }) => (
    <div className="space-y-3 px-1 text-left">
        <label className="text-sm font-bold text-slate-300 uppercase tracking-widest font-mono">{label}</label>
        <div className="relative flex items-center">
            <select required className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none text-base text-slate-200 transition-all appearance-none font-medium" value={value} onChange={(e) => onChange(e.target.value)}>
                {options.map(o => {
                    if (typeof o === 'string') {
                        return <option key={o} value={o}>{o}</option>
                    }
                    return <option key={o.value} value={o.value}>{o.label}</option>
                })}
            </select>
            <ChevronDown className="absolute right-6 h-6 w-6 text-slate-400 pointer-events-none" />
        </div>
    </div>
);


const NavItem = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black transition-all duration-300 group uppercase tracking-widest ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20 shadow-inner' : 'text-slate-600 hover:bg-slate-900 hover:text-slate-300 border border-transparent opacity-80'}`}>
    <span className={`${active ? 'text-blue-500' : 'text-slate-700 group-hover:text-slate-500'}`}>{icon}</span>
    {label}
  </button>
);

const StatCard = ({ label, value, icon, change }: { label: string, value: string | number, icon: React.ReactNode, change: string }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-7 rounded-[2rem] shadow-2xl hover:border-blue-500/30 transition-all group">
    <div className="flex items-center justify-between mb-6">
      <div className="p-3 rounded-2xl bg-slate-950 group-hover:bg-blue-600/20 transition-colors shadow-inner">{icon}</div>
      <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em]">{label}</span>
    </div>
    <div className="text-3xl font-black mb-1 tracking-tighter text-white uppercase italic">{value}</div>
    <div className="text-[10px] text-slate-600 font-mono uppercase tracking-widest">{change}</div>
  </div>
);

export default App;
