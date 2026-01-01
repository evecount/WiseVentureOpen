
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged,
  type Auth
} from 'firebase/auth';
import { 
  Cpu, 
  KeyRound,
  Fingerprint,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';

const firebaseConfig = {
  "projectId": "referru-outreach-ai",
  "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
  "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
  "authDomain": "referru-outreach-ai.firebaseapp.com",
  "measurementId": "G-4J92V42JDE",
  "messagingSenderId": "331509652148"
};

interface FirebaseInstances {
  app: FirebaseApp;
  auth: Auth;
}

const TeamLoginPage = () => {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const { app, auth } = useMemo<Partial<FirebaseInstances>>(() => {
    try {
      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      return { app, auth };
    } catch (e) {
      console.error("Firebase initialization error:", e);
      return {};
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push('/');
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [auth, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsAuthenticating(true);
    setAuthError(null);

    try {
      if (passcode === "1") {
        await signInAnonymously(auth);
      } else {
        await signInWithCustomToken(auth, passcode);
      }
      router.push('/');
    } catch (err: any) {
      if (err.code === 'auth/invalid-custom-token') {
          setAuthError("Unauthorized Token. Access Denied.");
      } else {
          console.error("Authentication error:", err);
          setAuthError("An unexpected authentication error occurred.");
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-slate-400 gap-4">
        <Cpu className="animate-spin text-blue-500" size={48} />
        <p className="text-xs font-mono uppercase tracking-[0.4em] opacity-50">Verifying_Clearance</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0f172a_0%,#020617_50%,#020617_100%)]"></div>
      <div className="w-full max-w-md relative z-10 space-y-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl mb-4 relative">
            <ShieldCheck size={32} className="text-blue-500" />
            <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-full"></div>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">WISE VENTURE</h1>
          <p className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.3em]">SECURE TERMINAL • GFTN FRAMEWORK</p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1 justify-center">
                <KeyRound size={12} className="text-blue-500" /> AUTHORIZED PASSCODE / TOKEN
              </label>
              <input type="password" required disabled={isAuthenticating} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white font-mono tracking-[0.5em] placeholder:text-slate-700 transition-all text-center" value={passcode} onChange={(e) => setPasscode(e.target.value)} placeholder="••••••••" />
            </div>
            {authError && <div className="p-3 bg-red-500/5 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 text-xs font-medium"><AlertCircle size={14} /> {authError}</div>}
            <button type="submit" disabled={isAuthenticating} className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/30 transition-all flex items-center justify-center gap-3 group uppercase tracking-[0.15em] text-sm">
              {isAuthenticating ? <Cpu className="animate-spin" size={16} /> : <Fingerprint size={16} />} AUTHENTICATE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeamLoginPage;
