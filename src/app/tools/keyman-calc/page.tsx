
import type { Metadata } from 'next';
import { KeymanCalculatorPage } from './client-page';

export const metadata: Metadata = {
    title: 'Key Person Risk Calculator | Wise Venture',
    description: "What happens if a key founder gets hit by a bus? This tool calculates the financial impact of an unexpected exit, quantifying your 'Key Person' risk.",
};

export default function KeymanCalcPage() {
    return <KeymanCalculatorPage />;
}
