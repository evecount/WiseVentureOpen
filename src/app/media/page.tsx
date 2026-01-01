
import type { Metadata } from 'next';
import { MediaClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Media & Press | Wise Venture',
    description: "Information and resources for press and media. Wise Venture is building sustainable relationships between employers and their teams through strategic employee benefits and a strong ESG mandate.",
};

export default function MediaPage() {
    return <MediaClientPage />;
}
