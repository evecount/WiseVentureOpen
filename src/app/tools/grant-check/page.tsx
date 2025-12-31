
import type { Metadata } from 'next';
import { GrantCheckClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'SME Grant Eligibility Checker | Wise Venture',
    description: "Are you maximizing your available government funding? Our free tool helps SMEs identify relevant grants to fuel growth and improve productivity.",
};

export default function GrantCheckPage() {
    return <GrantCheckClientPage />;
}
