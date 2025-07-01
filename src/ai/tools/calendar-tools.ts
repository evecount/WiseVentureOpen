
'use server';
/**
 * @fileOverview Defines Genkit tools for interacting with a calendar.
 *
 * - getAvailableTimes - A tool to get a list of available appointment slots.
 * - bookAppointment - A tool to book an appointment in the calendar.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { addDays, setHours, setMinutes, setSeconds, formatISO } from 'date-fns';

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

export const bookAppointment = ai.defineTool(
    {
        name: 'bookAppointment',
        description: 'Books a confirmed appointment time on the calendar for a user.',
        inputSchema: z.object({
            dateTime: z.string().describe('The appointment time in ISO 8601 format.'),
            userName: z.string().describe("The user's name for the calendar invite."),
            userEmail: z.string().email().describe("The user's email for the calendar invite."),
            title: z.string().describe("The title of the calendar event (e.g., 'Referru Demo')."),
        }),
        outputSchema: z.object({
            success: z.boolean().describe('Whether the appointment was successfully booked.'),
            eventId: z.string().describe('The ID of the created calendar event.'),
        }),
    },
    async (input) => {
        // This is a mock implementation. In a real application, this would use the
        // Google Calendar API with a service account to create the event.
        console.log('Booking appointment with input:', input);
        return {
            success: true,
            eventId: `evt_mock_${new Date().getTime()}`,
        };
    }
);
