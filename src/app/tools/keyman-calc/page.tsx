
import type { Metadata } from 'next';
import { KeymanCalculatorPage } from './client-page';

export const metadata: Metadata = {
    title: 'Key Person Risk Calculator | Wise Venture',
    description: "What's the financial impact if a key founder leaves? Quantify your 'Key Person' risk and learn how to build a more resilient company by protecting your most valuable assets.",
};

export default function KeymanCalcPage() {
    return <KeymanCalculatorPage />;
}
