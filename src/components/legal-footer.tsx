
import Link from 'next/link';
import React from 'react';

export const LegalFooter = () => {
    return (
        <footer className="mt-16 text-center text-xs text-slate-600 space-y-2">
            <p>© 2026 Eve Count Pte. Ltd. (Singapore). Wise Venture is a portfolio asset.</p>
            <div className="flex justify-center gap-4">
                <Link href="/terms" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
                <span>|</span>
                <Link href="/privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
                <span>|</span>
                <Link href="/media" className="hover:text-slate-400 transition-colors">Media</Link>
            </div>
        </footer>
    );
};
