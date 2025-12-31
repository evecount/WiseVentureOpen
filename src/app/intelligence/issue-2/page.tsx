import type { Metadata } from 'next';
import { IntelligenceBriefClientPage2 } from './client-page';

export const metadata: Metadata = {
    title: 'Wise Venture Briefing Issue #2: The "Commission-Only" Contract Trap',
    description: 'High-velocity sales hiring often leads to compliance chaos. Learn how to standardize your commission-only contracts to protect your company and your team.',
};

export default function IntelligenceBriefPage2() {
    return <IntelligenceBriefClientPage2 />;
}
