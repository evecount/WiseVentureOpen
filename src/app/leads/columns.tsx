
"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Lead } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    signed_up: "default",
    website_referred: "outline",
    founder_transferred: "outline",
    called_no_interest: "destructive",
    pending_call: "secondary",
    appointment_booked: "default",
    appointment_pending: "secondary",
    transferred_to_scheduler: "outline",
    demo_booked: "default",
    demo_pending: "secondary",
    gatekeeper_pending_followup: "secondary",
    contact_identified_for_direct_call: "default",
    info_sent_to_gatekeeper_for_followup: "outline",
};

export const columns: ColumnDef<Lead>[] = [
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
  },
  {
    accessorKey: "industryCategory",
    header: "Industry",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
            <Badge variant={statusVariantMap[status] || "secondary"} className="capitalize">
                {status.replace(/_/g, " ")}
            </Badge>
        )
    }
  },
  {
    accessorKey: "lastInteraction",
    header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Last Interaction
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    cell: ({ row }) => {
      return (
        <div className="text-left">
          {format(new Date(row.getValue("lastInteraction")), "PPp")}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const lead = row.original;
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
                <Link href={`/calls/${lead.initialCallId}`}>View initial call</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
