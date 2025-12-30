
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// This will be read by the googleAI plugin constructor.
// If it's undefined or invalid, the plugin will throw a runtime error when an AI call is made.
const googleApiKey = process.env.GOOGLE_API_KEY;

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: googleApiKey,
    }),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
