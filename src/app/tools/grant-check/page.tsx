
import type { Metadata } from 'next';
import { GrantCheckClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'SME Grant Eligibility Checker | Wise Venture',
    description: "Don't leave money on the table. This tool helps you quickly identify which government grants your business may be eligible for, ensuring you maximize available funding.",
};

export default function GrantCheckPage() {
    return <GrantCheckClientPage />;
}
