import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { summarizeCallAnalytics } from "@/ai/flows/summarize-call-analytics";
import { FileText, TriangleAlert } from "lucide-react";
import type { CallOutcome } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface AnalyticsSummaryProps {
  outcomes: CallOutcome[];
}

export async function AnalyticsSummary({ outcomes }: AnalyticsSummaryProps) {
  let summary: string | null = null;
  let error: string | null = null;

  try {
     if (process.env.GOOGLE_API_KEY && process.env.GOOGLE_API_KEY !== 'YOUR_API_KEY_HERE') {
        const result = await summarizeCallAnalytics({
          callOutcomes: outcomes,
        });
        summary = result.summary;
    } else {
      throw new Error("GOOGLE_API_KEY is not set. Please add it to your .env file.");
    }
  } catch (e: any) {
    console.error(e);
    error = e.message;
  }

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
        {summary && (
          <div className="prose prose-sm max-w-none dark:prose-invert text-card-foreground">
            {summary.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <TriangleAlert className="h-4 w-4" />
            <AlertTitle>AI Feature Error</AlertTitle>
            <AlertDescription>
              Could not generate summary. Please ensure your GOOGLE_API_KEY is set correctly in the .env file.
              <p className="font-mono text-xs mt-2 p-2 bg-destructive/20 rounded-md break-all">
                {error}
              </p>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
