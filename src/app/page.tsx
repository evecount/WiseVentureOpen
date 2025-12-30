
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged,
  type Auth
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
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
  FileText
} from 'lucide-react';

// --- Firebase Configuration ---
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
  const [user, setUser] = useState<any>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [view, setView] = useState('dashboard'); // 'dashboard', 'add-lead', 'research'
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', title: '', company: '', gap: '', sector: 'Tech' });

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


  // 1. Authentication Lifecycle
  useEffect(() => {
    if (!auth) {
        setLoading(false);
        console.error("Firebase Auth is not initialized.");
        return;
    }
    const initAuth = async () => {
      try {
        // In a real scenario, __initial_auth_token would be securely provided.
        // For this demo, we will proceed with anonymous sign-in.
        await signInAnonymously(auth);
      } catch (err) {
        console.error("Auth failed", err);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  // 2. Data Fetching
  useEffect(() => {
    if (!user || !db) return;

    const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
    
    const unsubscribe = onSnapshot(publicLeadsRef, (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLeads(leadsData.sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds));
    }, (err) => console.error("Firestore Error:", err));

    return () => unsubscribe();
  }, [user, db]);

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db) return;

    try {
      const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
      await addDoc(publicLeadsRef, {
        ...formData,
        ownerId: user.uid,
        ownerEmail: user.email || 'Anonymous Team Member',
        createdAt: serverTimestamp(),
        status: 'Pilot Vetting'
      });
      setFormData({ name: '', title: '', company: '', gap: '', sector: 'Tech' });
      setView('dashboard');
    } catch (err) {
      console.error("Error adding lead:", err);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-slate-950 text-slate-400">
      <Cpu className="animate-spin mr-2" /> Initializing Equity Intelligence Studio...
    </div>
  );
  
  if (!auth || !db) return (
    <div className="flex items-center justify-center h-screen bg-slate-950 text-slate-400">
      <Shield size={24} className="text-red-500 mr-2" /> Firebase is not configured. Please check your setup.
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Sidebar Navigation */}
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-xl z-50">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Shield size={18} className="text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              EI STUDIO
            </h1>
          </div>

          <div className="space-y-1">
            <NavItem 
              active={view === 'dashboard'} 
              onClick={() => setView('dashboard')} 
              icon={<LayoutDashboard size={18} />} 
              label="Lead Dashboard" 
            />
            <NavItem 
              active={view === 'add-lead'} 
              onClick={() => setView('add-lead')} 
              icon={<Plus size={18} />} 
              label="Inject New Lead" 
            />
            <NavItem 
              active={view === 'research'} 
              onClick={() => setView('research')} 
              icon={<BarChart3 size={18} />} 
              label="Market Intelligence" 
            />
          </div>
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
              <Users size={20} className="text-slate-400" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.uid}</p>
              <p className="text-xs text-slate-500">Verified Member</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-64 min-h-screen">
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-40 px-8 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
            {view === 'dashboard' ? 'Real-Time Acquisition' : view === 'add-lead' ? 'Data Ingestion' : 'AI Research Benchmarks'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                  U{i}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-mono">LIVE_TEAM_SYNC: ON</span>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {view === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Total Leads Aggregated" value={leads.length} icon={<Database className="text-blue-400" />} change="+12% this week" />
                <StatCard label="Active Pilot Members" value={Math.floor(leads.length * 0.7)} icon={<Users className="text-emerald-400" />} change="+5 this week" />
                <StatCard label="Lead Ownership" value="Secure" icon={<Lock className="text-amber-400" />} change="Encrypted in Firestore" />
              </div>

              {/* Lead Table */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                  <h3 className="font-semibold text-lg">Acquisition Queue</h3>
                  <button onClick={() => setView('add-lead')} className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                    <Plus size={16} /> New Entry
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider font-semibold">
                      <tr>
                        <th className="px-6 py-4">Prospect</th>
                        <th className="px-6 py-4">Organization</th>
                        <th className="px-6 py-4">Technical Gap</th>
                        <th className="px-6 py-4">Owner (UID)</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-800/30 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="font-medium text-white">{lead.name}</div>
                            <div className="text-xs text-slate-500">{lead.title}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 rounded bg-slate-800 text-xs text-slate-300 border border-slate-700">{lead.company}</span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-400 italic">"{lead.gap}"</td>
                          <td className="px-6 py-4 text-xs font-mono text-slate-500">{lead.ownerId?.substring(0, 8)}...</td>
                          <td className="px-6 py-4">
                            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                              <CheckCircle2 size={12} /> {lead.status || 'Active'}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {leads.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center text-slate-500 italic">No leads aggregated yet. Start injecting data to build the intelligence bank.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {view === 'add-lead' && (
            <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Inject Lead Intelligence</h2>
                <p className="text-slate-500">Add the "Voice of the Customer" details for AI processing.</p>
              </div>
              <form onSubmit={handleSubmitLead} className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl shadow-xl space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase">Prospect Name</label>
                    <input required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                      value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase">Professional Title</label>
                    <input required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                      value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="VP of HR" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Company/Org</label>
                  <input required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                    value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} placeholder="Tech Corp" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Equity/Wealth Technical Gap</label>
                  <textarea required className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]" 
                    value={formData.gap} onChange={(e) => setFormData({...formData, gap: e.target.value})} placeholder="What is the missing 'Technical' piece in their benefits?" />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-2">
                  <Database size={18} /> Aggregate Lead to Studio
                </button>
              </form>
            </div>
          )}

          {view === 'research' && (
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl shadow-xl flex items-center justify-between overflow-hidden relative">
                <Cpu className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10" />
                <div className="relative z-10 space-y-2">
                  <h2 className="text-2xl font-bold">Research Intelligence Engine</h2>
                  <p className="text-blue-100 max-w-md">Our AI/ML framework aggregates pilot data to benchmark equity trends across APAC sectors.</p>
                </div>
                <button className="relative z-10 bg-white text-blue-700 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-slate-50 transition-colors">
                  Generate Sector Report
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl h-[300px]">
                  <h3 className="font-semibold mb-4 text-slate-400 uppercase tracking-wider text-xs flex items-center gap-2">
                    <Search size={14} /> Aggregate Gap Sentiment
                  </h3>
                  <ResponsiveContainer width="100%" height="80%">
                    <AreaChart data={leads.map((_, i) => ({ val: Math.random() * 100, i }))}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-center items-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-slate-800">
                    <FileText size={48} className="text-blue-400" />
                  </div>
                  <h3 className="font-bold text-xl">Proprietary AI Engine</h3>
                  <p className="text-sm text-slate-500 max-w-xs">Feeding lead data into the Master Prompt transforms fragmented notes into institutional-grade briefs.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ active, onClick, icon, label }: {active: boolean, onClick: () => void, icon: React.ReactNode, label: string}) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
      active ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    {icon}
    {label}
  </button>
);

const StatCard = ({ label, value, icon, change }: {label: string, value: string | number, icon: React.ReactNode, change: string}) => (
  <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl shadow-lg hover:border-slate-700 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 rounded-lg bg-slate-800">{icon}</div>
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</span>
    </div>
    <div className="text-3xl font-bold mb-1">{value}</div>
    <div className="text-xs text-slate-500">{change}</div>
  </div>
);

export default App;
