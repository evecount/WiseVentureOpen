
import type { Metadata } from 'next';
import { BuySellClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Buy-Sell Term Sheet Generator | Wise Venture',
    description: "Draft a simple 'Business Will' for partners. This tool helps you create a foundational Buy-Sell term sheet to ensure business continuity.",
};

export default function BuySellPage() {
    return <BuySellClientPage />;
}
