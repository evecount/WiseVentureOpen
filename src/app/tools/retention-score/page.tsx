
import type { Metadata } from 'next';
import { RetentionScorePage } from './client-page';

export const metadata: Metadata = {
    title: 'Retention Risk Auditor | Wise Venture',
    description: "Is your compensation competitive? Calculate the 'Flight Risk' of your key talent and learn how strategic benefits can improve loyalty and retention.",
};

export default function RetentionScore() {
    return <RetentionScorePage />;
}
