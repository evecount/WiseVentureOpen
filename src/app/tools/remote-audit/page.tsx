
import type { Metadata } from 'next';
import { RemoteAuditClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Remote Team Compliance Auditor | Wise Venture',
    description: "Is your global team legally compliant? Audit your exposure to foreign labor laws and mitigate liability risks associated with a distributed workforce.",
};

export default function RemoteAuditPage() {
    return <RemoteAuditClientPage />;
}
