
import Link from 'next/link';
import { Newspaper } from 'lucide-react';
import { LegalFooter } from '@/components/legal-footer';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"></div>
      
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-colors">
                    <Newspaper size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <span className="font-black text-xs tracking-tighter text-slate-500 uppercase group-hover:text-white transition-colors italic">Wise Venture</span>
            </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-3xl relative z-10">
        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-relaxed prose-p:text-slate-300">
            <h1 className="text-4xl md:text-5xl !leading-tight text-white mb-4">Privacy Policy</h1>
            <p className="text-slate-400 text-sm">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <p>Eve Count Pte. Ltd. ("us", "we", or "our") operates the Wise Venture website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data. This Privacy Policy is compliant with the Singapore Personal Data Protection Act (PDPA).</p>

            <h2 className='text-white'>1. Information Collection and Use</h2>
            <p>We collect several different types of information for various purposes to provide and improve our Service to you. The primary personal data we collect is your email address and any information you voluntarily provide when using our tools (such as names, company details, and financial figures).</p>

            <h2 className='text-white'>2. Use of Data</h2>
            <p>Wise Venture uses the collected data for various purposes:</p>
            <ul>
                <li>To provide and maintain the Service</li>
                <li>To notify you about changes to our Service</li>
                <li>To provide analysis or valuable information so that we can improve the Service</li>
                <li>To generate aggregated, anonymized industry benchmarks and insights</li>
                <li>To contact you with newsletters, marketing or promotional materials and other information that may be of interest to you.</li>
            </ul>

            <h2 className='text-white'>3. Data Protection and Security</h2>
            <p>We take the protection of your personal data seriously. We use appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing and against accidental loss, destruction, or damage. Data is stored in a secure cloud environment.</p>

            <h2 className='text-white'>4. Data Protection Officer (DPO)</h2>
            <p>We have appointed a Data Protection Officer to oversee our compliance with the PDPA. If you have any questions about this Privacy Policy or our data protection practices, please contact our DPO:</p>
            <p><strong>Email:</strong> <a href="mailto:gwen@evecount.com" className='text-blue-400'>gwen@evecount.com</a></p>
            
            <h2 className='text-white'>5. Your Data Protection Rights</h2>
            <p>Under the PDPA, you have rights including:</p>
            <ul>
                <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
                <li><strong>The right to correction</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
                <li><strong>The right to withdraw consent</strong> – You have the right to withdraw your consent to the collection, use, or disclosure of your personal data at any time.</li>
            </ul>
            <p>To exercise any of these rights, please contact our Data Protection Officer.</p>

             <h2 className='text-white'>6. Changes to This Privacy Policy</h2>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>

        </article>
      </main>

      <footer className="container mx-auto px-6 max-w-3xl pb-20 mt-12 relative z-10">
        <LegalFooter />
      </footer>
    </div>
  );
};

export default PrivacyPage;
