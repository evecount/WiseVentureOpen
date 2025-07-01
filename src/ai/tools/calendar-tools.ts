
'use server';
/**
 * @fileOverview Defines Genkit tools for interacting with a calendar.
 *
 * - getAvailableTimes - A tool to get a list of available appointment slots.
 * - bookAppointment - A tool to book an appointment and send a confirmation email.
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
        description: 'Books an appointment by generating an "Add to Calendar" link and sending it to the user via email. This tool should be used once a specific date and time have been confirmed with the user. You must have the user\'s email address to use this tool.',
        inputSchema: z.object({
            dateTime: z.string().describe('The appointment start time in ISO 8601 format.'),
            title: z.string().describe("The title of the calendar event (e.g., 'Demo: Converso AI')."),
            email: z.string().email().describe("The user's email address to send the calendar invitation to."),
            description: z.string().optional().describe("A brief description for the calendar event."),
            location: z.string().optional().describe("The location for the event, can be a physical address or a virtual meeting link.")
        }),
        outputSchema: z.object({
            success: z.boolean().describe('Whether the email was successfully sent.'),
            message: z.string().describe('A confirmation message indicating that the email has been sent.'),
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

            // In a real app, this is where you would call Resend or SendGrid
            // For this prototype, we'll just log to the console.
            console.log(`SIMULATING EMAIL: Sending calendar invite to ${input.email}`);
            console.log(`Email Body would contain this link: ${calendarLink}`);
            
            return {
                success: true,
                message: `An email with the calendar invitation has been sent to ${input.email}.`,
            };
        } catch (error) {
            console.error("Error generating calendar link/sending email:", error);
            // In a real app, you might want more robust error handling
            return {
                success: false,
                message: 'Failed to create the calendar link and send the confirmation email.',
            };
        }
    }
);
