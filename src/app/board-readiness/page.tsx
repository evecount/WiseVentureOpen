
import type { Metadata } from 'next';
import { BoardReadinessClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'The Board Readiness Path | Wise Venture Expert Cohort',
    description: "An exclusive track for senior professionals to become Board of Director (BoD) advisors by mastering the intersection of Machine Learning and Human Capital IP.",
};

export default function BoardReadinessPage() {
    return <BoardReadinessClientPage />;
}
