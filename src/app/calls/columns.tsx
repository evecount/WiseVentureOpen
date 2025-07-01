

"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Call } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format, formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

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
    inbound_info_provided: "default",
    inbound_call_transferred: "default",
    inbound_demo_scheduled: "default"
};


export const columns: ColumnDef<Call>[] = [
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
    cell: ({ row }) => {
        const call = row.original;
        const direction = call.direction;
        return (
            <div className="flex items-center gap-2">
                 {direction === 'inbound' ? <ArrowDownToLine className="h-4 w-4 text-emerald-500" /> : <ArrowUpFromLine className="h-4 w-4 text-blue-500" />}
                <span>{call.phoneNumber}</span>
            </div>
        )
    }
  },
   {
    accessorKey: "industryCategory",
    header: "Industry",
  },
  {
    accessorKey: "outcome",
    header: "Outcome",
    cell: ({ row }) => {
        const outcome = row.getValue("outcome") as string;
        return (
            <Badge variant={outcomeVariantMap[outcome] || "secondary"} className="capitalize">
                {outcome.replace(/_/g, " ")}
            </Badge>
        )
    }
  },
  {
    accessorKey: "duration",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Duration
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
        const duration = parseFloat(row.getValue("duration"))
        return <div className="text-center">{duration}s</div>
    }
  },
  {
    accessorKey: "startTime",
    header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    cell: ({ row }) => {
      return (
        <div className="text-left">
          {format(new Date(row.getValue("startTime")), "PPp")}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const call = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem asChild>
                <Link href={`/calls/${call.callId}`}>View call details</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
