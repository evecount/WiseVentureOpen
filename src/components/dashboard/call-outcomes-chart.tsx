
"use client";

import { Pie, PieChart, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { CallOutcome } from "@/lib/types";

const chartConfig = {
  founder_transfer_accepted: {
    label: "Founder Transfer",
    color: "hsl(var(--chart-1))",
  },
  founder_transfer_declined_website_accepted: {
    label: "Website Referral",
    color: "hsl(var(--chart-2))",
  },
   appointment_booked_bot: {
    label: "Appt. Booked (Bot)",
    color: "hsl(var(--chart-1))",
  },
  appointment_booked_human: {
    label: "Appt. Booked (Human)",
    color: "hsl(var(--chart-2))",
  },
  demo_booked_bot: {
    label: "Demo Booked (Bot)",
    color: "hsl(var(--chart-1))",
  },
  demo_booked_human: {
    label: "Demo Booked (Human)",
    color: "hsl(var(--chart-2))",
  },
  scheduling_link_sent: {
    label: "Scheduling Link Sent",
    color: "hsl(var(--chart-4))",
  },
  demo_link_sent: {
    label: "Demo Link Sent",
    color: "hsl(var(--chart-4))",
  },
  info_requested_website_referred: {
    label: "Website Referred",
    color: "hsl(var(--chart-2))",
  },
  not_interested: {
    label: "Not Interested",
    color: "hsl(var(--chart-3))",
  },
  voicemail: {
    label: "Voicemail",
    color: "hsl(var(--chart-4))",
  },
  no_answer: { label: "No Answer", color: "hsl(var(--chart-5))" },
  busy: { label: "Busy", color: "hsl(var(--muted))" },
  unknown: { label: "Unknown", color: "hsl(var(--muted-foreground))" },
  gatekeeper_contact_obtained: {
    label: "Contact Obtained",
    color: "hsl(var(--chart-2))",
  },
  gatekeeper_info_sent: {
    label: "Info Sent",
    color: "hsl(var(--chart-4))",
  },
  gatekeeper_no_info_obtained: {
    label: "No Info Obtained",
    color: "hsl(var(--chart-5))",
  },
  gatekeeper_rejected_call: {
    label: "Gatekeeper Reject",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

interface CallOutcomesChartProps {
  outcomes: CallOutcome[];
}

export function CallOutcomesChart({ outcomes }: CallOutcomesChartProps) {
  const data = Object.entries(
    outcomes.reduce((acc, outcome) => {
      acc[outcome] = (acc[outcome] || 0) + 1;
      return acc;
    }, {} as Record<CallOutcome, number>)
  ).map(([outcome, count]) => ({
    name: outcome as CallOutcome,
    value: count,
    fill: chartConfig[outcome as CallOutcome]?.color || "hsl(var(--muted))",
  }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel nameKey="name" />}
        />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={60}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend
          content={<ChartLegendContent nameKey="name" />}
          className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  );
}
