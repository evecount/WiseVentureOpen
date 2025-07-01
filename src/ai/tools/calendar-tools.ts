
'use server';
/**
 * @fileOverview Defines Genkit tools for interacting with a calendar.
 *
 * - getAvailableTimes - A tool to get a list of available appointment slots.
 * - bookAppointment - A tool to book an appointment in the calendar.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { addDays, setHours, setMinutes, setSeconds, formatISO, addMinutes } from 'date-fns';

// This is a mock function. In a real application, this would
// call the Google Calendar API to get actual available slots.
const getMockAvailableTimes = (): string[] => {
    const today = new Date();
    const availableSlots: string[] = [];
    
    // Generate a few slots for the next 7 days
    for (let i = 1; i < 7; i++) {
        const day = addDays(today, i);
        // Morning slot
        availableSlots.push(formatISO(setSeconds(setMinutes(setHours(day, 10), 30), 0)));
        // Afternoon slot
        availableSlots.push(formatISO(setSeconds(setMinutes(setHours(day, 14), 0), 0)));
    }

    return availableSlots;
}

export const getAvailableTimes = ai.defineTool(
    {
        name: 'getAvailableTimes',
        description: 'Gets a list of available appointment slots for the next 7 days. Use this to proactively suggest specific times to the user.',
        inputSchema: z.object({}),
        outputSchema: z.array(z.string().describe('An available time slot in ISO 8601 format.')),
    },
    async () => {
        // In a real implementation, you would make an API call to Google Calendar here.
        // For this prototype, we'll return a hardcoded list of times.
        return getMockAvailableTimes();
    }
);

// Helper function to format dates for Google Calendar URL
// e.g., '2024-07-01T10:00:00.000Z' -> '20240701T100000Z'
function formatGoogleCalendarDate(date: Date): string {
    return date.toISOString().replace(/-|:|\.\d{3}/g, '');
}

export const bookAppointment = ai.defineTool(
    {
        name: 'bookAppointment',
        description: 'Generates a Google Calendar "Add to Calendar" link for a confirmed appointment. This link can then be sent to the user (e.g., via SMS). It does not directly book on a calendar, but creates a pre-filled event for the user to add themselves.',
        inputSchema: z.object({
            dateTime: z.string().describe('The appointment start time in ISO 8601 format.'),
            title: z.string().describe("The title of the calendar event (e.g., 'Demo: Converso AI')."),
            description: z.string().optional().describe("A brief description for the calendar event."),
            location: z.string().optional().describe("The location for the event, can be a physical address or a virtual meeting link.")
        }),
        outputSchema: z.object({
            success: z.boolean().describe('Whether the link was successfully generated.'),
            calendarLink: z.string().url().describe('The generated Google Calendar link.'),
        }),
    },
    async (input) => {
        try {
            const startDate = new Date(input.dateTime);
            // Assume a 30-minute meeting
            const endDate = addMinutes(startDate, 30); 

            const startTimeFormatted = formatGoogleCalendarDate(startDate);
            const endTimeFormatted = formatGoogleCalendarDate(endDate);

            const params = new URLSearchParams({
                action: 'TEMPLATE',
                text: input.title,
                dates: `${startTimeFormatted}/${endTimeFormatted}`,
                sf: 'true',
                output: 'xml'
            });

            if (input.description) {
                params.append('details', input.description);
            }
            if (input.location) {
                params.append('location', input.location);
            }
            
            const calendarLink = `https://calendar.google.com/calendar/render?${params.toString()}`;

            console.log('Generated calendar link:', calendarLink);
            
            return {
                success: true,
                calendarLink: calendarLink,
            };
        } catch (error) {
            console.error("Error generating calendar link:", error);
            // In a real app, you might want more robust error handling
            return {
                success: false,
                calendarLink: '',
            };
        }
    }
);
