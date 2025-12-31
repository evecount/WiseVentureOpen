
import type { Metadata } from 'next';
import { RemoteAuditClientPage } from './client-page';

export const metadata: Metadata = {
    title: 'Remote Team Compliance Auditor | Wise Venture',
    description: "Is your remote team actually legal? This tool audits your compliance exposure for a global workforce, helping you mitigate cross-border liability.",
};

export default function RemoteAuditPage() {
    return <RemoteAuditClientPage />;
}
