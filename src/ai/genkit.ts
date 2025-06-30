import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// This will be read by the googleAI plugin constructor.
// If it's undefined or invalid, the plugin will throw a runtime error when an AI call is made,
// which will be caught and displayed in the UI.
const googleApiKey = process.env.GOOGLE_API_KEY;

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: googleApiKey,
    }),
  ],
  model: 'googleai/gemini-2.0-flash',
});
