
import type { Metadata } from 'next';
import { LegacyLiquidityClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Legacy Liquidity Visualizer | Wise Venture',
    description: "How much 'Instant Cash' do heirs need to keep the family home? This tool visualizes the liquidity required to protect legacy assets and ensure a smooth transition.",
};

export default function LegacyLiquidityPage() {
    return <LegacyLiquidityClientPage />;
}
