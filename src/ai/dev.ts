import 'dotenv/config';

const googleApiKey = process.env.GOOGLE_API_KEY;

if (!googleApiKey || googleApiKey === 'YOUR_API_KEY_HERE') {
  throw new Error(
    'GOOGLE_API_KEY is not set or is still the placeholder value. Please get a valid API key from Google AI Studio (https://aistudio.google.com/app/apikey) and add it to your .env file. You will need to restart the server after making this change.'
  );
}

import '@/ai/flows/summarize-call-analytics.ts';
import '@/ai/flows/get-call-transcript-summary.ts';
