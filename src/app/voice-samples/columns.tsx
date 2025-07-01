
"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { VoiceSample } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format, formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal, PlayCircle, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    VALIDATED: "default",
    TRANSCRIBED: "default",
    PROCESSING: "secondary",
    UPLOADED: "outline",
    ERROR: "destructive",
};

export const columns: ColumnDef<VoiceSample>[] = [
  {
    accessorKey: "fileName",
    header: "File Name",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
            <Badge variant={statusVariantMap[status] || "secondary"} className="capitalize">
                {status}
            </Badge>
        )
    }
  },
  {
    accessorKey: "durationSeconds",
    header: ({ column }) => {
      return (
        <div className="text-right">
            <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
            Duration
            <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        </div>
      );
    },
    cell: ({ row }) => {
        const duration = parseFloat(row.getValue("durationSeconds"))
        return <div className="text-right font-medium">{duration}s</div>
    }
  },
  {
    accessorKey: "uploadTimestamp",
    header: ({ column }) => {
        return (
            <div className="text-right">
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Uploaded
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            </div>
        );
      },
    cell: ({ row }) => {
      return (
        <div className="text-right">
          {formatDistanceToNow(new Date(row.getValue("uploadTimestamp")), { addSuffix: true })}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const sample = row.original;
      return (
        <div className="text-right">
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem disabled={sample.status !== 'VALIDATED'}>
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Play Sample
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Sample
                </DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
      );
    },
  },
];
