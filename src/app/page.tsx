import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { RecentCalls } from "@/components/dashboard/recent-calls";
import { AnalyticsSummary } from "@/components/dashboard/analytics-summary";
import { getCalls } from "@/lib/data";
import { CallOutcomesChart } from "@/components/dashboard/call-outcomes-chart";
import { HandCoins, Phone, PhoneForwarded, PieChart } from "lucide-react";
import type { CallOutcome } from "@/lib/types";

export default async function Dashboard() {
  const calls = await getCalls();

  const totalCalls = calls.length;
  const humanTransfers = calls.filter(
    (c) => c.outcome === "founder_transfer_accepted"
  ).length;
  const websiteReferrals = calls.filter(
    (c) => c.outcome === "founder_transfer_declined_website_accepted"
  ).length;
  const successfulOutcomes = humanTransfers + websiteReferrals;
  const successRate = totalCalls > 0 ? (successfulOutcomes / totalCalls) * 100 : 0;

  const outcomes: CallOutcome[] = calls.map((call) => call.outcome);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Calls"
          value={totalCalls}
          icon={<Phone />}
        />
        <StatCard
          title="Successful Outcomes"
          value={successfulOutcomes}
          icon={<HandCoins />}
          description="Founder transfers & website referrals"
        />
        <StatCard
          title="Founder Transfers"
          value={humanTransfers}
          icon={<PhoneForwarded />}
        />
        <StatCard
          title="Success Rate"
          value={`${successRate.toFixed(1)}%`}
          icon={<PieChart />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Call Activity</CardTitle>
            <CardDescription>
              An overview of the most recent calls made by the bot.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentCalls calls={calls.slice(0, 5)} />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Call Outcome Distribution</CardTitle>
            <CardDescription>
              A breakdown of all call outcomes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CallOutcomesChart outcomes={outcomes} />
          </CardContent>
        </Card>
      </div>

      <AnalyticsSummary calls={calls} />
    </div>
  );
}
