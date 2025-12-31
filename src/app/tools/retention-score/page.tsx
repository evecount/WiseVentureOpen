
import type { Metadata } from 'next';
import { RetentionScoreClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Retention Risk Auditor | Wise Venture',
    description: "Is your compensation competitive? Audit your packages against market standards and learn how strategic benefits can improve loyalty and retention.",
};

export default function RetentionScorePage() {
    return <RetentionScoreClientPage />;
}
