
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Call } from "@/lib/types";
import { format, formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface RecentCallsProps {
  calls: Call[];
}

const outcomeVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    founder_transfer_accepted: "default",
    founder_transfer_declined_website_accepted: "default",
    appointment_booked_bot: "default",
    appointment_booked_human: "default",
    demo_booked_bot: "default",
    demo_booked_human: "default",
    scheduling_link_sent: "outline",
    demo_link_sent: "outline",
    info_requested_website_referred: "outline",
    not_interested: "destructive",
    voicemail: "outline",
    no_answer: "secondary",
    busy: "secondary",
    unknown: "secondary",
    gatekeeper_contact_obtained: "default",
    gatekeeper_info_sent: "outline",
    gatekeeper_no_info_obtained: "secondary",
    gatekeeper_rejected_call: "destructive",
};

export function RecentCalls({ calls }: RecentCallsProps) {
  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Phone Number</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Outcome</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {calls.map((call) => (
            <TableRow key={call.callId}>
              <TableCell>
                <div className="font-medium">{call.phoneNumber}</div>
                <div className="text-sm text-muted-foreground">{call.callId}</div>
              </TableCell>
              <TableCell>
                {formatDistanceToNow(new Date(call.startTime), {
                  addSuffix: true,
                })}
              </TableCell>
              <TableCell>
                <Badge variant={outcomeVariantMap[call.outcome] || "secondary"} className="capitalize">
                    {call.outcome.replace(/_/g, " ")}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button asChild variant="ghost" size="icon">
                  <Link href={`/calls/${call.callId}`}>
                    <ArrowRight className="h-4 w-4" />
                    <span className="sr-only">View Call</span>
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
