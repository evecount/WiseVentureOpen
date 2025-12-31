
import type { Metadata } from 'next';
import { BuySellClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Buy-Sell Term Sheet Generator | Wise Venture',
    description: "Define partnership terms and ensure business continuity. Our free tool helps you draft a foundational term sheet to protect your company and your partners.",
};

export default function BuySellPage() {
    return <BuySellClientPage />;
}
