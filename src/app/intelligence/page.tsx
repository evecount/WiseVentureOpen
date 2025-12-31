import type { Metadata } from 'next';
import { IntelligenceHubClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'The Wise Venture Briefing | Intelligence for Modern Leaders',
    description: 'Weekly intelligence on compensation, compliance, and culture. We provide leaders with the tools and insights to build sustainable relationships with their teams and drive long-term value.',
};

export default function IntelligenceBriefHubPage() {
  return <IntelligenceHubClientPage />;
}
