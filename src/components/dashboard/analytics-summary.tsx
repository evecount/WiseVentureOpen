import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { summarizeCallAnalytics } from "@/ai/flows/summarize-call-analytics";
import { FileText } from "lucide-react";
import type { CallOutcome } from "@/lib/types";

interface AnalyticsSummaryProps {
  outcomes: CallOutcome[];
}

export async function AnalyticsSummary({ outcomes }: AnalyticsSummaryProps) {
  const { summary } = await summarizeCallAnalytics({
    callOutcomes: outcomes,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          AI-Powered Analytics Summary
        </CardTitle>
        <CardDescription>
          An AI-generated summary of all call outcomes to help improve strategy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none dark:prose-invert text-card-foreground">
          {summary.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
