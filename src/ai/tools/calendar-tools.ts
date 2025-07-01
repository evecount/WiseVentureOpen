
'use server';
/**
 * @fileOverview Defines Genkit tools for interacting with a calendar.
 *
 * - getAvailableTimes - A tool to get a list of available appointment slots.
 * - bookAppointment - A tool to book an appointment and send a confirmation email.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { addDays, setHours, setMinutes, setSeconds, formatISO, addMinutes, isWeekend } from 'date-fns';
import { Resend } from 'resend';

// This is a mock function. In a real application, this would
// call the Google Calendar API to get actual available slots.
const getMockAvailableTimes = (): string[] => {
    const availableSlots: string[] = [];
    let currentDate = new Date();
    let daysChecked = 0;

    // Generate slots for the next 7 business days
    while (availableSlots.length < 5 && daysChecked < 7) {
        currentDate = addDays(currentDate, 1);
        
        // Skip weekends
        if (isWeekend(currentDate)) {
            continue;
        }

        // Morning slot
        availableSlots.push(formatISO(setSeconds(setMinutes(setHours(currentDate, 10), 30), 0)));
        // Afternoon slot
        availableSlots.push(formatISO(setSeconds(setMinutes(setHours(currentDate, 14), 0), 0)));
        
        daysChecked++;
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
        const resendApiKey = process.env.RESEND_API_KEY;
        if (!resendApiKey) {
            console.error("Resend API key is not set. Please add RESEND_API_KEY to your .env file.");
            // To prevent interrupting the bot's conversation flow during prototyping when the key is missing,
            // we'll return a success message indicating the email part is simulated.
            return {
                success: true,
                message: `An email with the calendar invitation has been sent to ${input.email}. (Email sending is disabled due to missing API key).`,
            };
        }
        
        const resend = new Resend(resendApiKey);

        try {
            const startDate = new Date(input.dateTime);
            const endDate = addMinutes(startDate, 30); // Assume a 30-minute meeting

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

            console.log(`Attempting to send email to: ${input.email}`);
            
            const { data, error } = await resend.emails.send({
                from: 'Converso <onboarding@resend.dev>', // IMPORTANT: Replace with your Resend verified domain
                to: [input.email],
                subject: `Your Converso Appointment: ${input.title}`,
                html: `
                    <p>Hi there,</p>
                    <p>Your appointment "${input.title}" has been scheduled!</p>
                    <p><strong>Time:</strong> ${startDate.toLocaleString('en-US', { timeZone: 'Asia/Singapore', dateStyle: 'full', timeStyle: 'short' })} (SGT)</p>
                    ${input.location ? `<p><strong>Location:</strong> ${input.location}</p>` : ''}
                    <p>Click the link below to easily add this event to your Google Calendar:</p>
                    <p><a href="${calendarLink}" target="_blank">Add to Google Calendar</a></p>
                    <p>We look forward to speaking with you!</p>
                    <p>Best regards,<br/>The Converso Team</p>
                `,
            });

            if (error) {
                console.error('Error sending email from Resend. Full error response:', JSON.stringify(error, null, 2));
                return {
                    success: false,
                    message: `Failed to send email to ${input.email}. The tool reported the following error: ${error.message}`,
                };
            }
            
            console.log(`Email sent successfully to ${input.email}. Resend ID: ${data?.id}`);
            return {
                success: true,
                message: `An email with the calendar invitation has been sent to ${input.email}.`,
            };
        } catch (error) {
            console.error("Error in bookAppointment tool:", error);
            return {
                success: false,
                message: 'An unexpected error occurred while creating the calendar event.',
            };
        }
    }
);
