
import type { Metadata } from 'next';
import { LegacyLiquidityClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Legacy Liquidity Visualizer | Wise Venture',
    description: "Protect your family's assets. Our visualizer shows the immediate cash required to cover taxes and fees on your estate, helping you plan for a secure legacy.",
};

export default function LegacyLiquidityPage() {
    return <LegacyLiquidityClientPage />;
}
