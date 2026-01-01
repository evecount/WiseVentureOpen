
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Newspaper, ArrowRight, CheckCircle, Code, Building, Clock, Ticket, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { LegalFooter } from '@/components/legal-footer';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { initializeApp }from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';


// --- Firebase Configuration & Strategic Identity ---
const firebaseConfig = {
  "projectId": "referru-outreach-ai",
  "appId": "1:331509652148:web:9b6ab544cd8158db66d5e1",
  "apiKey": "AIzaSyB50cxj5wdcItdmHUparMjfHDP-0cj2uVI",
  "authDomain": "referru-outreach-ai.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "331509652148"
};
const appId = 'wise-venture';


const Countdown = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date('2026-02-27T19:00:00+08:00') - +new Date();
        let timeLeft: { [key: string]: number } = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        // Run this effect only on the client
        if (typeof window !== 'undefined') {
            setTimeLeft(calculateTimeLeft());

            const timer = setInterval(() => {
                setTimeLeft(calculateTimeLeft());
            }, 1000);

            return () => clearInterval(timer);
        }
    }, []);

    const timerComponents: JSX.Element[] = [];

    Object.keys(timeLeft).forEach((interval) => {
        timerComponents.push(
            <div key={interval} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-white tracking-tighter tabular-nums">
                    {String(timeLeft[interval as keyof typeof timeLeft] || 0).padStart(2, '0')}
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">
                    {interval}
                </div>
            </div>
        );
    });
    
    return (
        <div className="grid grid-cols-4 gap-4 max-w-sm mx-auto my-12">
            {timerComponents.length ? timerComponents : <span></span>}
        </div>
    );
};

const FAQSection = () => {
    const companyFaqs = [
        {
            question: "How do we submit a challenge?",
            answer: "Interested companies can contact us directly to discuss their operational bottleneck. We will work with you to refine the problem statement into a clear, concise challenge brief for the builder teams. Challenges are anonymized to protect confidentiality."
        },
        {
            question: "What exactly constitutes a 'Challenge'?",
            answer: "We are looking for Operational Bottlenecks, not 'App Ideas.' A good challenge is a task that currently costs your team significant manual labor hours. For example, 'A system that parses 500 PDF invoices and matches them to bank records' is a strong challenge."
        },
        {
            question: "Does the problem have to be highly complex?",
            answer: "Not at all. The value is in solving a real, tangible problem. A simple, repetitive task that consumes significant man-hours is often a better challenge than a theoretical moonshot. We value measurable ROI, and automating a daily report from three different data sources can be a perfect challenge."
        },
        {
            question: "Can non-profits or social enterprises submit a challenge?",
            answer: "Absolutely. We welcome any organization with a significant operational bottleneck. The key criterion is a clearly defined problem and the intent to use the solution. If your challenge is compelling, our builders will be motivated by the mission as much as by the bounty. We find that companies who value their employee welfare make excellent partners."
        },
        {
            question: "What is our role during the 48-hour sprint? Do we need to be present?",
            answer: "Yes, and your participation is crucial. We require a designated 'Challenge Owner' from your company to be available to the squads for the duration of the sprint. This person acts as the Human-In-The-Loop (HITL) and must be the internal champion for the project—a Director, Lead, or equivalent with deep context and decision-making authority. They are not just a sponsor; they are a critical part of the build process, sharing ideas, time, and pizza. They act as the 'customer' to provide context and the guardrails to ensure the final solution meets your exact needs. Appointing a junior liaison is not acceptable. The sprint is a marathon; we expect your representative to manage their energy and work in shifts, just like the builders."
        },
        {
            question: "What are the benefits of sponsoring a bounty?",
            answer: "Sponsoring a bounty is an excellent way to get your technology or API in front of 100+ elite engineers in a practical, hands-on environment. It's a powerful way to drive adoption, gather feedback, and identify potential talent."
        },
        {
            question: "How do we handle sensitive data?",
            answer: "Do not upload live customer PII. We recommend providing an anonymized 'Golden Dataset' or a synthetic schema that mirrors your real environment. Teams will build and be judged against this test data."
        },
        {
            question: "Do we own the Intellectual Property (IP)?",
            answer: "The resulting IP is co-owned by the sponsoring company and the build squad. The prize agreement will stipulate a perpetual, royalty-free license for your company to use and modify the code, while the builders retain rights to showcase the work in their portfolios."
        },
        {
            question: "Can we hire the builders afterwards?",
            answer: "We strongly encourage it. The Latency Sprint is effectively the world's most demanding technical interview. If a squad solves your problem in 48 hours, you should probably put them on retainer."
        }
    ];

    const builderFaqs = [
        {
            question: "Is this a 48-hour non-stop event?",
            answer: "No. This is a professional sprint, not a death march. We don't enforce a \"lights out\" policy, but we expect teams to manage their energy like the strategic asset it is. Work in shifts, ensure your squad gets a net number of sleep hours, and use the provided rest areas. We are called Wise Venture for a reason. Burnout is not a badge of honor here; quality output from rested minds is."
        },
        {
            question: "What is the allowed Tech Stack?",
            answer: "Anything that deploys. Next.js, Python, Go, Rust—we are agnostic. The only requirement is that the final solution must be accessible and functional via a live URL."
        },
        {
            question: "Do I need to build Authentication / Login?",
            answer: "NO. Do not waste time on authentication flows unless it is a core requirement of the challenge. You can hardcode user states or mock permissions. We are judging the solution's logic, not your ability to build a sign-up form."
        },
        {
            question: "Are Pitch Decks or Slide Presentations required?",
            answer: "Absolutely not. We judge live, working code only. If it doesn't function on the screen during the demo, it doesn't count. Any use of presentation software is grounds for disqualification."
        },
        {
            question: "Does the solution need to be Mobile Responsive?",
            answer: "Yes. The judges (often CEOs) will likely test your solution on their phones. If your interface breaks on a mobile screen, it will reflect poorly. A responsive web app is the standard; a native mobile app is not required."
        },
        {
            question: "Can we use Figma or other design prototypes?",
            answer: "No. We want to see functional code that executes a task. An unstyled but functional backend that processes data is infinitely more valuable in this context than a beautiful mockup that does nothing."
        },
        {
            question: "Is a 'Business Model' or 'Go-To-Market' strategy needed?",
            answer: "No. You are not a startup seeking VC funding. You are a contractor solving a specific, predefined problem for a client. The business model is simple: the company pays you to fix their issue."
        },
        {
            question: "What about Unit Tests or Clean Code standards?",
            answer: "These are optional. This is a 48-hour sprint focused on output. If you need to write less-than-perfect code to make the logic work, do so. The sponsor is acquiring the working solution, not your linter settings. Refactoring can happen after you've won the contract."
        },
        {
            question: "Who owns the code I write?",
            answer: "The resulting IP is co-owned by the sponsoring company and your squad. If you win the Bounty, the prize agreement formalizes a perpetual, royalty-free license for the company to use and modify the code. You and your squad retain full ownership rights to showcase the work in their portfolios."
        },
        {
            question: "Can I participate solo?",
            answer: "Yes, but you will be competing against 4-person 'Venture Squads.' We recommend joining the #team-formation channel in the designated community group to find teammates with complementary skills."
        }
    ];

    return (
        <section className="mb-20">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">Frequently Asked Questions</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto">
                <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight leading-tight mb-6 text-center md:text-left">For Companies (The Sponsors)</h3>
                    <Accordion type="single" collapsible className="w-full">
                        {companyFaqs.map((faq, i) => (
                             <AccordionItem value={`item-c-${i}`} key={i}>
                                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-left">{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight leading-tight mb-6 text-center md:text-left">For Builders (The Squads)</h3>
                    <Accordion type="single" collapsible className="w-full">
                        {builderFaqs.map((faq, i) => (
                             <AccordionItem value={`item-b-${i}`} key={i}>
                                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-left">{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}

const CheckboxField = ({ id, label, checked, onCheckedChange }: { id: string, label: string, checked: boolean, onCheckedChange: (checked: boolean) => void }) => (
    <div className="flex items-center space-x-3">
        <Checkbox id={id} checked={checked} onCheckedChange={onCheckedChange} />
        <Label htmlFor={id} className="text-sm font-medium text-slate-300 cursor-pointer">{label}</Label>
    </div>
);


export const HackathonClientPage = () => {
  const [formType, setFormType] = useState<'company' | 'developer' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    role: formType,
    name: '',
    companyName: '',
    problemDescription: '',
    problemAreas: {
        data: false,
        automation: false,
        copilot: false,
    },
    portfolioUrl: '',
    skills: {
        frontend: false,
        backend: false,
        ai: false,
        shipping: false,
    },
    contributions: {
        volunteer: false,
        venue: false,
        food: false,
    }
  });

  useEffect(() => {
    setFormData(current => ({ ...current, role: formType }));
  }, [formType]);


  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.role) {
      setIsSubmitting(true);
      try {
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        const publicLeadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
        
        const params = new URLSearchParams(window.location.search);
        const referralId = params.get('ref');
        
        let dataToSubmit: any = {
            email: formData.email,
            role: formData.role,
            source: 'Hackathon Waitlist',
            ownerId: referralId || 'direct',
            createdAt: serverTimestamp(),
            status: 'Lead Captured',
            contributions: formData.contributions,
        };

        if(formData.role === 'developer') {
            dataToSubmit = {...dataToSubmit, name: formData.name, portfolio: formData.portfolioUrl, skills: formData.skills };
        }

        if(formData.role === 'company') {
            dataToSubmit = {...dataToSubmit, name: formData.name, companyName: formData.companyName, problemDescription: formData.problemDescription, problemAreas: formData.problemAreas};
        }

        await addDoc(publicLeadsRef, dataToSubmit);
        
        setSubmitted(true);
      } catch(err) {
          console.error("Error submitting to Firestore: ", err);
          // Optional: show an error to the user
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const renderForm = () => {
    if (submitted) {
      return (
        <div className="text-center space-y-4 py-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
             <CheckCircle size={32} className="text-emerald-500" />
         </div>
         <h3 className="text-2xl font-bold text-white">Initialization Confirmed.</h3>
         <p className="text-slate-400">You have been added to the waitlist. We will be in touch with the next steps for The Latency Sprint.</p>
       </div>
      );
    }

    if (!formType) return null;

    return (
        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-[2rem] backdrop-blur-xl animate-in fade-in duration-500">
            <h3 className="text-2xl font-black text-white tracking-tighter text-center">
                JOIN THE LATENCY SPRINT
            </h3>
            <p className="text-slate-400 mt-2 mb-6 text-center">
                The Grid opens Q1 2026. Register your interest.
            </p>
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-6 max-w-lg mx-auto">
                <Input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                    placeholder="Your email address..." />

                {formType === 'developer' && (
                    <>
                        <Input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                            className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                            placeholder="Your Name..." />
                        <Input 
                            type="url" 
                            value={formData.portfolioUrl}
                            onChange={(e) => setFormData({...formData, portfolioUrl: e.target.value})}
                            className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                            placeholder="Portfolio URL (GitHub, LinkedIn, etc.)..." />
                        <div className="space-y-3 p-2 rounded-xl border border-slate-800 bg-slate-900/30">
                            <Label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Primary Skills</Label>
                            <CheckboxField id="frontend" label="Frontend" checked={formData.skills.frontend} onCheckedChange={checked => setFormData(f => ({...f, skills: {...f.skills, frontend: checked}}))} />
                            <CheckboxField id="backend" label="Backend" checked={formData.skills.backend} onCheckedChange={checked => setFormData(f => ({...f, skills: {...f.skills, backend: checked}}))} />
                            <CheckboxField id="ai" label="AI / ML" checked={formData.skills.ai} onCheckedChange={checked => setFormData(f => ({...f, skills: {...f.skills, ai: checked}}))} />
                            <CheckboxField id="shipping" label="I have shipped a production application before" checked={formData.skills.shipping} onCheckedChange={checked => setFormData(f => ({...f, skills: {...f.skills, shipping: checked}}))} />
                        </div>
                        <div className="space-y-3 p-2 rounded-xl border border-slate-800 bg-slate-900/30">
                            <Label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Contributions</Label>
                            <CheckboxField id="volunteer" label="I can volunteer to help organize" checked={formData.contributions.volunteer} onCheckedChange={checked => setFormData(f => ({...f, contributions: {...f.contributions, volunteer: checked}}))} />
                        </div>
                    </>
                )}
                 {formType === 'company' && (
                    <>
                        <Input 
                            type="text" 
                            value={formData.companyName}
                            onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                            required
                            className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                            placeholder="Company Name..." />
                         <Input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                            className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                            placeholder="Contact Person Name..." />
                         <Textarea
                            value={formData.problemDescription}
                            onChange={(e) => setFormData({...formData, problemDescription: e.target.value})}
                            className="bg-slate-900/50 border-slate-800 rounded-2xl px-6 py-4 h-auto focus:ring-2 focus:ring-blue-500 outline-none text-base text-slate-200 transition-all placeholder:text-slate-600 font-medium" 
                            placeholder="Briefly describe your operational bottleneck..." />
                         <div className="space-y-3 p-2 rounded-xl border border-slate-800 bg-slate-900/30">
                            <Label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Common Problem Areas</Label>
                            <CheckboxField id="data" label="Data Parsing & Automation" checked={formData.problemAreas.data} onCheckedChange={checked => setFormData(f => ({...f, problemAreas: {...f.problemAreas, data: checked}}))} />
                            <CheckboxField id="automation" label="Process Automation / RPA" checked={formData.problemAreas.automation} onCheckedChange={checked => setFormData(f => ({...f, problemAreas: {...f.problemAreas, automation: checked}}))} />
                            <CheckboxField id="copilot" label="Internal Copilot / Agent" checked={formData.problemAreas.copilot} onCheckedChange={checked => setFormData(f => ({...f, problemAreas: {...f.problemAreas, copilot: checked}}))} />
                        </div>
                        <div className="space-y-3 p-2 rounded-xl border border-slate-800 bg-slate-900/30">
                            <Label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Contributions</Label>
                            <CheckboxField id="venue" label="We can donate venue space" checked={formData.contributions.venue} onCheckedChange={checked => setFormData(f => ({...f, contributions: {...f.contributions, venue: checked}}))} />
                            <CheckboxField id="food" label="We can donate food & beverage" checked={formData.contributions.food} onCheckedChange={checked => setFormData(f => ({...f, contributions: {...f.contributions, food: checked}}))} />
                        </div>
                    </>
                )}
                
                <Button type="submit" size="lg" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/30 transition-all px-6">
                    {isSubmitting ? 'Initializing...' : 'Register Interest'}
                </Button>
            </form>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
       <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5" style={{backgroundSize: '30px 30px'}}></div>
      
       <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                    <Newspaper size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <span className="font-black text-sm tracking-tighter text-white uppercase group-hover:text-white transition-colors italic">Wise Venture</span>
            </Link>
            <Button variant="ghost" size="sm" asChild>
                <Link href="/team">Team Login</Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-5xl relative z-10">
        <section className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter !leading-tight uppercase italic">The Latency Sprint.</h1>
            <p className="text-2xl font-bold text-slate-400 tracking-widest uppercase mt-2">Singapore 2026</p>
            <p className="text-xl text-blue-400 mt-4 max-w-3xl mx-auto font-medium">The Region's First Reverse-Hackathon for Enterprise AI Deployment.</p>
            <Countdown />
            <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
                Most hackathons build projects with potential that never get off the ground. We build assets. We don’t ask coders to "invent" ideas. We invite forward-thinking companies to submit their actual operational bottlenecks. Then, we unleash the region’s best builders to fix them in 48 hours.
            </p>
             <div className="flex justify-center gap-4 mt-8">
                <Button onClick={() => setFormType('company')} size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-900/30">
                    I Have a Challenge
                </Button>
                <Button onClick={() => setFormType('developer')} size="lg" variant="outline" className="font-bold">
                    I Want to Build
                </Button>
            </div>
        </section>

        <section className="py-12">
            {renderForm()}
        </section>
        
        <Separator className="my-20 bg-slate-800/50" />

        <section className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 items-center">
            {/* For Companies */}
            <div className="space-y-4">
                <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-slate-900 border border-slate-800 rounded-lg">
                        <Building size={20} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">FOR COMPANIES:</h2>
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight leading-tight">From Bottleneck to Breakthrough.</h3>
                <p className="text-slate-400">We invite forward-thinking companies to submit their actual operational bottlenecks. Instead of paying consultants to simply describe the problem, you can have a team of elite builders prototype the solution. You leave with IP, not just a PDF.</p>
                <p className="text-xs text-slate-500">Challenges are anonymized until the NDA is signed.</p>
            </div>

            {/* For Developers */}
            <div className="space-y-4">
                 <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-slate-900 border border-slate-800 rounded-lg">
                        <Code size={20} className="text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tighter">FOR BUILDERS:</h2>
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight leading-tight">Stop Building Projects That Die on Sunday.</h3>
                <p className="text-slate-400">You are tired of "hackathons" where the prize is a gift card and the project dies on Sunday. The Sprint lets you work on live specs from solvent companies. The output is a portfolio piece that proves you can solve enterprise-grade pain. The prize is direct access to the hiring managers who submitted the challenge.</p>
            </div>
        </section>

        <Separator className="my-20 bg-slate-800/50" />
        
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">The Blueprint</h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-2">Most events discuss the "Future of Work." We are building it. This is not a seminar. It is a Live Deployment Sprint.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-8 md:p-12 rounded-[2rem] backdrop-blur-xl">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h3 className="font-bold text-xl text-white">The Concept</h3>
                  <p className="text-slate-400">We bring the Problems (Corporate Bounties from forward-thinking companies). You bring the Architecture (Next-Gen AI, Copilots, Agents). Together, we close the "Intelligence Latency."</p>

                  <h3 className="font-bold text-xl text-white pt-4">The Agenda</h3>
                    <div className="space-y-6 text-slate-400">
                        <div>
                            <h4 className="font-bold text-blue-400 uppercase tracking-widest text-sm">FEB 27</h4>
                            <ul className="mt-2 space-y-4 border-l border-slate-800 pl-6">
                                <li className="relative">
                                    <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                                    <strong className="text-slate-200">19:00 - The Briefing:</strong>
                                    <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-400 text-sm">
                                        <li>Keynote: "The Intelligence Latency" by Gwendalynn Lim.</li>
                                        <li>Live Problem Statements: CEOs from participating companies pitch their operational bottlenecks directly to the room.</li>
                                    </ul>
                                </li>
                                <li className="relative">
                                    <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                                    <strong className="text-slate-200">21:00 - The Sprint Begins:</strong>
                                     <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-400 text-sm">
                                        <li>Teams form.</li>
                                        <li>Access to proprietary datasets and APIs provided by sponsors.</li>
                                        <li>Building commences. Stay awake or take shifts; we encourage a healthy, balanced approach to the build.</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-blue-400 uppercase tracking-widest text-sm">MAR 01</h4>
                            <ul className="mt-2 space-y-4 border-l border-slate-800 pl-6">
                                <li className="relative">
                                     <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                                    <strong className="text-slate-200">19:00 - The Deployment:</strong>
                                    <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-400 text-sm">
                                        <li>Live Demos. No slides allowed. Show the working code.</li>
                                        <li>Instant Contracts: Winning teams sign Pilot Agreements on the spot.</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-2xl">
                      <div className="flex items-center gap-4 mb-3">
                        <Ticket size={20} className="text-blue-500 shrink-0" />
                        <h4 className="font-bold text-lg text-white">Admission: The "Commitment Bond"</h4>
                      </div>
                      <p className="text-sm text-slate-400">Tickets are free (by invitation), but require a **$50 SGD Refundable Deposit**. Show up, get it back. No-show, it funds the pizza. This ensures a room of committed participants only.</p>
                    </div>
                     <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-2xl">
                      <div className="flex items-center gap-4 mb-3">
                        <Award size={20} className="text-blue-500 shrink-0" />
                        <h4 className="font-bold text-lg text-white">Why Participate?</h4>
                      </div>
                      <ul className="text-sm text-slate-400 space-y-2">
                        <li><strong className="text-slate-300">Builders:</strong> Solve a $50k problem, don't just learn about a tool.</li>
                        <li><strong className="text-slate-300">Sponsors:</strong> Get your API used by 100+ Senior ML Engineers.</li>
                        <li><strong className="text-slate-300">Leaders:</strong> Scout talent in real-time. Watch them build.</li>
                      </ul>
                    </div>
                </div>
              </div>
          </div>
          <div className="mt-12 bg-blue-600/10 from-blue-900/20 to-slate-900/10 border border-blue-500/20 p-8 rounded-[2rem] backdrop-blur-xl text-center">
              <div className="flex justify-center mb-4">
                <Users size={24} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-black text-white tracking-tighter">Sponsorship & Bounties</h3>
              <p className="text-slate-300 max-w-xl mx-auto mt-2 mb-6">We are accepting "Problem Statements" from select corporate partners. Got a bottleneck? Submit it. Got a tool? Sponsor a bounty.</p>
              <Button variant="outline" className="font-bold bg-slate-950/50 border-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600">
                  Contact Us
              </Button>
          </div>
        </section>

        <Separator className="my-20 bg-slate-800/50" />

        <FAQSection />
      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <Separator className="my-12 bg-slate-800" />
        <LegalFooter />
      </footer>

    </div>
  );
}

    