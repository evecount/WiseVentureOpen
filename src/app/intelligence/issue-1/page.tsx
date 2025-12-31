import type { Metadata } from 'next';
import { IntelligenceBriefClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Wise Venture Briefing Issue #1: The "Dirty Data" in Your Cap Table',
    description: "Your company's legal templates are an input layer. Learn how outdated employment contracts create hidden liabilities and how to build a resilient workforce architecture.",
};

export default function IntelligenceBriefPage() {
    return <IntelligenceBriefClientPage />;
}
