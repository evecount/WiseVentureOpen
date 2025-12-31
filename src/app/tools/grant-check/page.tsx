
import type { Metadata } from 'next';
import { GrantCheckerPage } from './client-page';

export const metadata: Metadata = {
    title: 'SME Grant Eligibility Checker | Wise Venture',
    description: "Are you leaving government funding on the table? Our free tool helps SMEs identify relevant grants to fuel growth and improve productivity, reinforcing your financial stability.",
};

export default function GrantCheckPage() {
    return <GrantCheckerPage />;
}
