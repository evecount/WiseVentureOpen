
import type { Metadata } from 'next';
import { BuySellDrafterPage } from './client-page';

export const metadata: Metadata = {
    title: 'Buy-Sell Term Sheet Generator | Wise Venture',
    description: "Define partnership liabilities and ensure business continuity. Our free tool helps you draft a basic 'Business Will' to protect your company and your partners.",
};

export default function BuySellPage() {
    return <BuySellDrafterPage />;
}
