
import type { Metadata } from 'next';
import { CommissionGeneratorPage } from './client-page';

export const metadata: Metadata = {
    title: 'Commission Agreement Generator | Wise Venture',
    description: 'Instantly generate a secure, compliant commission-only agreement for free. A key tool for building a sustainable and protected sales force.',
};

export default function ReferruPage() {
    return <CommissionGeneratorPage />;
}
