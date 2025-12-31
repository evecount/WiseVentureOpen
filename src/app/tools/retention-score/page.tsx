
import type { Metadata } from 'next';
import { RetentionScoreClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Retention Risk Auditor | Wise Venture',
    description: "What is the 'Flight Risk' of your compensation package? This tool audits your salary and benefits against market standards to improve talent retention.",
};

export default function RetentionScorePage() {
    return <RetentionScoreClientPage />;
}
