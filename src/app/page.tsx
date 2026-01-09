
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged,
  signOut,
  type Auth,
  type User
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  onSnapshot, 
  query, 
  addDoc, 
  serverTimestamp,
  type Firestore
} from 'firebase/firestore';
import { 
  Shield, 
  Cpu, 
  LayoutDashboard, 
  LogOut,
  ArrowRight,
  Newspaper,
  FileText,
  CheckCircle2,
  Info,
  Users,
  Share2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LegalFooter } from '@/components/legal-footer';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

// --- Firebase Configuration & Strategic Identity ---
const firebaseConfig = {
  "projectId": "referru-outreach-ai",
  "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
  "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
  "authDomain": "referru-outreach-ai.firebaseapp.com",
  "measurementId": "G-4J92V42JDE",
  "messagingSenderId": "331509652148"
};
const appId = 'wise-venture';

interface FirebaseInstances {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}

interface AppUser extends User {
  role?: 'agent' | 'client';
}

const RotatingHeadlines = () => {
  const headlines = [
    "Join the APAC Equity Intelligence Project.",
    "You’ve solved problems most founders haven't even encountered yet.",
    "Your legal precedents can define the next generation of startups.",
    "Your balance sheet strategies can build empires.",
    "Your code can secure the future of decentralized finance.",
    "You see the invisible risks that sink companies.",
    "Turn your decade of experience into an industry standard.",
    "You architect the systems that others take for granted.",
    "Your advisory isn't just a service; it's an asset class."
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % headlines.length);
        setIsFading(false);
      }, 500); // fade out duration
    }, 3000);

    return () => clearInterval(interval);
  }, [headlines.length]);

  return (
    <h1 
      className={`text-5xl font-black text-white tracking-tighter uppercase italic leading-[1.1] transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}
      style={{ minHeight: '132px' }} // Adjust height based on max headline lines
    >
      {headlines[currentIndex]}
    </h1>
  );
};


const App = () => {
  // Strategic State Management
  const [user, setUser] = useState<AppUser | null>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [view, setView] = useState('landing'); // 'landing', 'dashboard'
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({ 
    zoneOfGenius: '',
    invisibleRisk: '',
    email: '',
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

  // Auth Lifecycle Management
  useEffect(() => {
    if (!auth) return;
  
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        const userWithRole: AppUser = { ...u, role: u.isAnonymous ? 'agent' : 'client' };
        setUser(userWithRole);
        setView('dashboard');
      } else {
        setView('landing');
      }
      setLoading(false);
    });
  
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        setUser(null);
        setView('landing');
        if (typeof window !== 'undefined') {
          window.history.pushState({}, '', '/');
        }
      });
    }
  };

  // Intelligence Aggregation (Dashboard Data)
  useEffect(() => {
    if (!db || !user ) return; 

    const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
    const q = query(publicLeadsRef);
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLeads(leadsData.sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds));
    }, (err) => {
      if (err.code === 'permission-denied') {
        console.error(`Firestore permission denied when trying to read from ${publicLeadsRef.path}. Ensure your security rules allow authenticated users to read this collection.`);
      } else {
        console.error("Error fetching leads:", err);
      }
    });

    return () => unsubscribe();
  }, [user, db]);
  
  const handleResearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;

    setIsSubmitting(true);

    try {
      const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
      const params = new URLSearchParams(window.location.search);
      const referralId = params.get('ref');

      const dataToSubmit = {
        ...formData,
        ownerId: referralId || 'direct',
        createdAt: serverTimestamp(),
        status: 'Intelligence Analysis',
        source: 'LANDING_PAGE_V2',
      };
      await addDoc(publicLeadsRef, dataToSubmit);
      setSubmitted(true);
    } catch (err: any) {
      console.error("Error during submission:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && user) {
        const referralLink = `${window.location.origin}/?ref=${user.uid}`;
        if (navigator.share) {
            navigator.share({
                title: 'Join the Wise Venture Advisor Network',
                text: 'I just joined the Wise Venture advisor network to help shape the future of equity intelligence. You should apply to join the expert cohort.',
                url: referralLink,
            }).catch((error) => console.log('Error sharing', error));
        } else {
            navigator.clipboard.writeText(referralLink).then(() => {
                toast({
                    title: 'Referral Link Copied',
                    description: 'The unique referral link has been copied to your clipboard.',
                });
            });
        }
    }
  };


  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-slate-400 gap-4">
      <Cpu className="animate-spin text-blue-500" size={48} />
      <p className="text-xs font-mono uppercase tracking-[0.4em] opacity-50">Secure_Handshake_Initiated</p>
    </div>
  );

  // --- VIEW: LANDING PAGE ---
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
        <div className="container mx-auto px-6 py-12 relative z-10">
          <header className="flex justify-between items-center mb-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
                <Shield size={18} className="text-white" />
              </div>
              <h1 className="font-black text-sm tracking-tighter text-white uppercase italic">Wise Venture</h1>
            </div>
            <Button variant="ghost" size="sm" asChild>
                <Link href="/team">Team Login</Link>
            </Button>
          </header>

          <main className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <RotatingHeadlines />
              <p className="text-slate-300 text-lg max-w-lg leading-relaxed">
                As a premier CPA, attorney, or consultant, your insights are invaluable. We are aggregating expert perspectives to build a proprietary benchmark of executive equity and compensation strategies across the APAC region. Wise Venture is building the definitive "Risk Architecture" ecosystem for Singapore’s founders. We don't need generalists. We need specialists who have engineered solutions in the trenches.
              </p>
               <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-start gap-4">
                  <Info size={20} className="text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-400">
                    Share your methodology. Build your authority. Join a network of 800+ architects and advisors building the 2026 standard.
                  </p>
              </div>
            </div>
            
            <div>
            {submitted ? (
              <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2.5rem] text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="flex flex-col items-center gap-6">
                      <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                          <CheckCircle2 size={32} className="text-emerald-500" />
                      </div>
                      <div className="text-center">
                          <h3 className="text-xl font-bold text-white">Application Acknowledged</h3>
                          <p className="text-slate-400 text-sm max-w-sm mx-auto">Thank you for sharing your expertise. We will review your application and be in touch within 24-48 hours with the next steps.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 w-full">
                          <Button asChild className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                              <Link href="/intelligence">
                                  Explore The Intelligence Briefing <ArrowRight size={16} className="ml-2"/>
                              </Link>
                          </Button>
                          <Button onClick={handleShare} variant="outline" className="flex-1 font-bold">
                              <Share2 size={16} className="mr-2"/>
                              Share
                          </Button>
                      </div>
                  </div>
              </div>
            ) : (
              <form onSubmit={handleResearchSubmit} className="bg-slate-900/40 border border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl space-y-8">
                 <div className="space-y-8">
                    <div className="space-y-4">
                      <Label className="text-base font-bold text-slate-100">1. Which risk architecture do you specialize in?</Label>
                      <RadioGroup value={formData.zoneOfGenius} onValueChange={(value) => setFormData({...formData, zoneOfGenius: value})} className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="Legal Engineering" id="legal" />
                          <Label htmlFor="legal" className="font-normal text-slate-300">Legal Engineering: <span className="text-slate-500">(I fix corporate structures)</span></Label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="Capital Efficiency" id="capital" />
                          <Label htmlFor="capital" className="font-normal text-slate-300">Capital Efficiency: <span className="text-slate-500">(I fix balance sheets)</span></Label>
                        </div>
                         <div className="flex items-center space-x-3">
                          <RadioGroupItem value="Talent & Benefits" id="talent" />
                          <Label htmlFor="talent" className="font-normal text-slate-300">Talent & Benefits: <span className="text-slate-500">(I fix retention & wellness)</span></Label>
                        </div>
                         <div className="flex items-center space-x-3">
                          <RadioGroupItem value="Deep Tech" id="tech" />
                          <Label htmlFor="tech" className="font-normal text-slate-300">Deep Tech: <span className="text-slate-500">(I fix security & data)</span></Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-4">
                       <Label htmlFor="litmus-test" className="text-base font-bold text-slate-100">2. The Litmus Test:</Label>
                       <Textarea
                          id="litmus-test"
                          value={formData.invisibleRisk}
                          onChange={(e) => setFormData({...formData, invisibleRisk: e.target.value})}
                          required
                          className="bg-slate-950/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                          placeholder="In one sentence, what is the most dangerous 'invisible risk' in your industry right now?" 
                        />
                    </div>
                     <div className="space-y-4">
                       <Label htmlFor="email" className="text-base font-bold text-slate-100">3. Where should we send the "Advisor Protocol"?</Label>
                        <Input
                          id="email"
                          type="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                          className="bg-slate-950/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                          placeholder="Your email address" 
                        />
                    </div>
                </div>
                
                <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-base py-4 rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest disabled:opacity-50">
                   {isSubmitting ? <Cpu size={18} className="animate-spin" /> : <ArrowRight size={18}/>}
                   Apply for Access
                </button>
              </form>
            )}
            </div>
          </main>
        </div>

        <div className="my-8 w-full container">
          <Separator className="bg-slate-800/40" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <section className="py-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Explore the Ecosystem</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mt-2 text-lg">
                The Wise Venture ecosystem is more than a single initiative. Discover our other resources designed for modern workforce architects.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Link href="/intelligence" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
                <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center">
                        <Newspaper size={20} className="text-blue-500" />
                    </div>
                    <div className="text-left flex-1">
                        <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">The Intelligence Briefing</h3>
                        <p className="text-slate-400 text-sm mt-1">Weekly insights on compensation, compliance, and culture for leaders building the future of work. Subscribe for free.</p>
                        <div className="font-bold text-sm text-blue-500 mt-4 flex items-center gap-2">
                          Read & Subscribe <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
              </Link>
              <Link href="/tools/referru" className="block p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group hover:border-blue-500/50 transition-colors hover:-translate-y-1">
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

          <section className="mt-8">
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
                    <Users className="w-4 h-4" />
                    Expert Cohort
                  </div>
                  <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">The Board Readiness Path</h2>
                  <p className="text-slate-400 mx-auto mt-2 text-base">
                      For senior professionals seeking to transition from operational leadership to Board of Director (BoD) advisory roles.
                  </p>
                  <Button asChild size="lg" className="mt-6 bg-transparent border-2 border-blue-500 text-blue-400 font-bold shadow-lg shadow-blue-900/30 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all">
                      <Link href="/board-readiness">
                          View Curriculum <ArrowRight size={16} className="ml-2"/>
                      </Link>
                  </Button>
              </div>
              <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest mb-4">
                    <Cpu className="w-4 h-4" />
                    Reverse Hackathon
                  </div>
                  <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">The Latency Sprint</h2>
                  <p className="text-slate-400 max-w-2xl mx-auto mt-2 text-base">
                      We connect companies with real operational gaps to elite developers who can build real, paid solutions.
                  </p>
                  <Button asChild size="lg" className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                      <Link href="/hackathon">
                          Learn More <ArrowRight size={16} className="ml-2"/>
                      </Link>
                  </Button>
              </div>
            </div>
          </section>

          <footer className="container mx-auto px-6 max-w-3xl pb-16 pt-8 relative z-10">
            <LegalFooter />
          </footer>

        </div>
      </div>
    );
  }

  // --- VIEW: AGENT COMMAND CENTER ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl z-50">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-black text-sm tracking-tighter text-white uppercase leading-none">Wise Venture</h1>
              <p className="text-[10px] text-blue-500 font-mono uppercase tracking-widest mt-1">Command_Center</p>
            </div>
          </div>
          <div className="space-y-1">
            <NavItem active={true} onClick={() => {}} icon={<LayoutDashboard size={18} />} label="Dashboard" />
          </div>
        </div>
        <div className="absolute bottom-0 w-full p-6 space-y-4">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 text-xs font-black uppercase text-slate-500 hover:text-red-400 transition-colors border border-slate-800 rounded-xl bg-slate-900/30">
            <LogOut size={14} /> Terminate
          </button>
        </div>
      </nav>

      <main className="pl-64 min-h-screen">
        <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-full">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-emerald-500 font-black tracking-widest uppercase italic">Lead Factory Link Active</span>
            </div>
        </header>

        <div className="p-8 max-w-8xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-slate-900/40 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl backdrop-blur-sm">
                  <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
                    <div>
                      <h3 className="font-black text-xl text-white uppercase tracking-tighter italic">Acquisition Queue</h3>
                      <p className="text-xs text-slate-500 uppercase font-mono tracking-widest mt-1">Direct attribution enabled</p>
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
                         {leads.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center py-12 px-8 text-slate-500 italic">
                                    Queue is empty. Share your link to acquire leads.
                                </td>
                            </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] shadow-2xl backdrop-blur-sm">
                   <div className="space-y-2 mb-6">
                      <h3 className="font-black text-xl text-white uppercase tracking-tighter italic">Attribution Engine</h3>
                      <p className="text-xs text-slate-500 uppercase font-mono tracking-widest mt-1">Your Unique Lead Capture Link</p>
                    </div>
                    <div className="p-4 bg-white rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.2)] group relative mb-6">
                      { user && <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent((typeof window !== 'undefined' ? window.location.origin : '') + '/?ref=' + user?.uid)}`} 
                        alt="Studio QR" 
                        className="w-full h-auto"
                      /> }
                    </div>
                    <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-4">
                      <p className="text-xs font-mono text-blue-500 truncate text-left flex-1 uppercase">
                        {user && typeof window !== 'undefined' && `${window.location.origin}/?ref=${user.uid.substring(0,12)}...`}
                      </p>
                      <button onClick={() => {
                        if(!user || typeof window === 'undefined') return;
                        const link = window.location.origin + '/?ref=' + user.uid;
                        navigator.clipboard.writeText(link);
                      }} className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      </button>
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-6">
                    <StatCard label="Leads" value={leads.length} />
                    <StatCard label="Security" value="Active" />
                </div>
              </div>
            </div>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black transition-all duration-300 group uppercase tracking-widest ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20 shadow-inner' : 'text-slate-600 hover:bg-slate-900 hover:text-slate-300 border border-transparent opacity-80'}`}>
    <span className={`${active ? 'text-blue-500' : 'text-slate-700 group-hover:text-slate-500'}`}>{icon}</span>
    {label}
  </button>
);

const StatCard = ({ label, value }: { label: string, value: string | number }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-7 rounded-[2rem] shadow-2xl">
    <div className="text-4xl font-black mb-1 tracking-tighter text-white uppercase italic">{value}</div>
    <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{label}</div>
  </div>
);

export default App;
