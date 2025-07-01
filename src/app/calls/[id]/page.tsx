import { getCallById } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { getCallTranscriptSummary, type GetCallTranscriptSummaryOutput } from "@/ai/flows/get-call-transcript-summary";
import { cn } from "@/lib/utils";
import { Bot, User, Clock, Phone, Hash, Globe, Settings, FileText, TriangleAlert, Briefcase, Target, Ban, CalendarClock, Link2, Contact, Mail, PhoneForwarded, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import type { DialogueEntry } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default async function CallDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const call = await getCallById(params.id);

  if (!call) {
    notFound();
  }

  let summary: GetCallTranscriptSummaryOutput | null = null;
  let summaryError: string | null = null;

  try {
    summary = await getCallTranscriptSummary({
      transcript: call.fullTranscript,
    });
  } catch (e: any) {
    console.error(e);
    summaryError = e.message;
  }


  const outcomeVariantMap: { [key:string]: "default" | "secondary" | "destructive" | "outline" } = {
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
    inbound_info_provided: "default",
    inbound_call_transferred: "default",
    inbound_demo_scheduled: "default",
  };

  const DetailItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: React.ReactNode }) => (
    <div className="flex items-start gap-3">
        <div className="text-muted-foreground pt-1">{icon}</div>
        <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    </div>
  )
  
  const TranscriptItem = ({ entry }: { entry: DialogueEntry }) => (
    <div className={cn("flex items-start gap-3 rounded-lg p-3", entry.speaker === 'bot' ? 'bg-muted/50' : '')}>
        <div className={cn("p-2 rounded-full", entry.speaker === 'bot' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent-foreground')}>
            {entry.speaker === "bot" ? <Bot className="h-5 w-5"/> : <User className="h-5 w-5"/>}
        </div>
        <div className="flex-1 pt-1">
            <p className="text-sm">{entry.text}</p>
        </div>
    </div>
  )


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    AI Summary & Analysis
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {summary ? (
                    <>
                        <div>
                            <h3 className="font-semibold mb-1">Call Summary</h3>
                            <p className="text-sm text-muted-foreground">{summary.summary}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Key Topics</h3>
                            <p className="text-sm text-muted-foreground">{summary.keyTopics}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Objections Raised</h3>
                            <p className="text-sm text-muted-foreground">{summary.objectionsRaised}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold mb-1">Outcome & Next Steps</h3>
                            <p className="text-sm text-muted-foreground">{summary.outcome}</p>
                        </div>
                    </>
                ) : (
                  <Alert variant="destructive">
                    <TriangleAlert className="h-4 w-4" />
                    <AlertTitle>AI Feature Error</AlertTitle>
                    <AlertDescription>
                      Could not generate summary. Please ensure your GOOGLE_API_KEY is set correctly in the .env file.
                      <p className="font-mono text-xs mt-2 p-2 bg-destructive/20 rounded-md break-all">
                        {summaryError}
                      </p>
                    </AlertDescription>
                  </Alert>
                )}
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Call Transcript</CardTitle>
            <CardDescription>
              Full dialogue between the bot and the user.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {call.dialogueLog.length > 0 ? call.dialogueLog.map((entry, index) => (
                <TranscriptItem key={index} entry={entry} />
              )) : (
                <p className="text-muted-foreground text-center py-4">No dialogue recorded for this call.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Call Details</CardTitle>
            <CardDescription>
                <Badge variant={outcomeVariantMap[call.outcome] || "secondary"} className="capitalize mt-2">
                    {call.outcome.replace(/_/g, " ")}
                </Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <DetailItem 
                icon={call.direction === 'inbound' ? <ArrowDownToLine className="h-4 w-4 text-emerald-500" /> : <ArrowUpFromLine className="h-4 w-4 text-blue-500" />} 
                label="Direction" 
                value={<span className="capitalize">{call.direction}</span>} 
            />
            <DetailItem icon={<Phone className="h-4 w-4" />} label="Phone Number" value={call.phoneNumber} />
            <DetailItem icon={<Briefcase className="h-4 w-4" />} label="Industry" value={call.industryCategory} />
            <DetailItem icon={<Clock className="h-4 w-4" />} label="Start Time" value={format(new Date(call.startTime), "PPp")} />
            <DetailItem icon={<Clock className="h-4 w-4" />} label="End Time" value={format(new Date(call.endTime), "PPp")} />
            <DetailItem icon={<Hash className="h-4 w-4" />} label="Call ID" value={call.callId} />
            <DetailItem icon={<Globe className="h-4 w-4" />} label="Language" value={call.languageCode} />
            <DetailItem icon={<Settings className="h-4 w-4" />} label="Voice Model" value={call.voiceName} />
            {call.identifiedContactName && <DetailItem icon={<Contact className="h-4 w-4" />} label="Identified Contact" value={call.identifiedContactName} />}
            {call.identifiedContactEmail && <DetailItem icon={<Mail className="h-4 w-4" />} label="Identified Email" value={call.identifiedContactEmail} />}
            {call.identifiedContactPhoneNumber && <DetailItem icon={<PhoneForwarded className="h-4 w-4" />} label="Identified Phone" value={call.identifiedContactPhoneNumber} />}
            {call.transferTarget && <DetailItem icon={<Target className="h-4 w-4" />} label="Transfer Target" value={call.transferTarget} />}
            {call.rejectionReason && <DetailItem icon={<Ban className="h-4 w-4" />} label="Rejection Reason" value={call.rejectionReason} />}
            {call.scheduledDateTime && <DetailItem icon={<CalendarClock className="h-4 w-4" />} label="Appointment Time" value={format(new Date(call.scheduledDateTime), "PPp")} />}
            {call.schedulingLink && <DetailItem icon={<Link2 className="h-4 w-4" />} label="Scheduling Link" value={call.schedulingLink} />}
            {call.scheduledDemoDateTime && <DetailItem icon={<CalendarClock className="h-4 w-4" />} label="Demo Time" value={format(new Date(call.scheduledDemoDateTime), "PPp")} />}
            {call.demoSchedulingLink && <DetailItem icon={<Link2 className="h-4 w-4" />} label="Demo Link" value={call.demoSchedulingLink} />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
