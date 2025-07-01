
import { getCalls } from "@/lib/data";
import type { Call } from "@/lib/types";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarClock, Phone, Video } from "lucide-react";

interface CalendarEvent {
  date: Date;
  type: "appointment" | "demo";
  call: Call;
}

const EventItem = ({ event }: { event: CalendarEvent }) => (
  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center">
        <div className="font-semibold text-primary">
          {format(event.date, "h:mm")}
        </div>
        <div className="text-xs text-muted-foreground">
          {format(event.date, "a")}
        </div>
      </div>
      <div className="h-10 w-[2px] bg-border rounded-full" />
      <div>
        <div className="font-semibold flex items-center gap-2">
           {event.type === 'appointment' ? <CalendarClock className="h-4 w-4 text-muted-foreground" /> : <Video className="h-4 w-4 text-muted-foreground" />}
          <span className="capitalize">{event.type} Scheduled</span>
        </div>
        <div className="text-sm text-muted-foreground flex items-center gap-2">
            <Phone className="h-3 w-3" />
            {event.call.phoneNumber}
        </div>
      </div>
    </div>
    <Button asChild variant="ghost" size="icon">
        <Link href={`/calls/${event.call.callId}`}>
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">View Call</span>
        </Link>
    </Button>
  </div>
);

export default async function CalendarPage() {
  const calls = await getCalls();
  const events: CalendarEvent[] = [];

  calls.forEach((call) => {
    if (call.scheduledDateTime) {
      events.push({
        date: new Date(call.scheduledDateTime),
        type: "appointment",
        call,
      });
    }
    if (call.scheduledDemoDateTime) {
      events.push({
        date: new Date(call.scheduledDemoDateTime),
        type: "demo",
        call,
      });
    }
  });

  // Sort events chronologically
  events.sort((a, b) => a.date.getTime() - b.date.getTime());

  // Filter for upcoming events only
  const upcomingEvents = events.filter(event => event.date >= new Date());

  // Group events by day
  const eventsByDay = upcomingEvents.reduce((acc, event) => {
    const day = format(event.date, "yyyy-MM-dd");
    if (!acc[day]) {
      acc[day] = [];
    }
    acc[day].push(event);
    return acc;
  }, {} as Record<string, CalendarEvent[]>);

  const sortedDays = Object.keys(eventsByDay).sort();

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Schedule</CardTitle>
          <CardDescription>
            A list of all upcoming appointments and demos scheduled by your Converso bots.
          </CardDescription>
        </CardHeader>
      </Card>

      {sortedDays.length > 0 ? (
        <div className="space-y-6">
          {sortedDays.map((day) => (
            <Card key={day}>
              <CardHeader>
                <CardTitle className="text-lg">
                  {format(new Date(day), "EEEE, MMMM d, yyyy")}
                </CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                {eventsByDay[day].map((event) => (
                  <EventItem key={event.call.callId + event.type} event={event} />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
            <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                    <CalendarClock className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold">No Upcoming Events</h3>
                    <p className="text-sm">Your bots haven't scheduled any new appointments or demos yet.</p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
