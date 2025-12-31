
import type { Metadata } from 'next';
import { HackathonClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'The Latency Sprint | A Reverse Hackathon by Wise Venture',
    description: "The region's first 'reverse-hackathon' for enterprise AI deployment. We connect real company problems with elite builders who get paid to solve them, fostering sustainable relationships between employers and talent.",
};

export default function HackathonPage() {
    return <HackathonClientPage />;
}
