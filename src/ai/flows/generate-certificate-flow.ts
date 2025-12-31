
'use server';
/**
 * @fileOverview A flow for generating a personalized certificate of contribution.
 *
 * - generateCertificate - A function that handles the certificate generation.
 * - GenerateCertificateInput - The input type for the generateCertificate function.
 * - GenerateCertificateOutput - The return type for the generateCertificate function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCertificateInputSchema = z.object({
  name: z.string().describe('The name of the contributor to feature on the certificate.'),
});
export type GenerateCertificateInput = z.infer<typeof GenerateCertificateInputSchema>;

const GenerateCertificateOutputSchema = z.object({
  certificateDataUri: z.string().describe('The generated certificate image as a data URI.'),
});
export type GenerateCertificateOutput = z.infer<typeof GenerateCertificateOutputSchema>;


export async function generateCertificate(input: GenerateCertificateInput): Promise<GenerateCertificateOutput> {
  return generateCertificateFlow(input);
}


const generateCertificateFlow = ai.defineFlow(
  {
    name: 'generateCertificateFlow',
    inputSchema: GenerateCertificateInputSchema,
    outputSchema: GenerateCertificateOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `A hyper-realistic, professional certificate of contribution, designed with the aesthetic of a high-tech intelligence agency. It should look prestigious and exclusive.
        
        Key elements to include:
        - Title: "Certificate of Contribution" in a grand, calligraphic font.
        - Body Text: "This certifies that"
        - Recipient Name: "${input.name}" in a prominent, elegant serif font.
        - Recognition statement: "Has been recognized as a Founding Contributor to the APAC Equity Intelligence Project."
        - Organization: "WISE VENTURE INTELLIGENCE" in a modern, strong, capitalized font at the bottom.
        - Style: Dark, textured paper background (like black slate or charcoal) with subtle, glowing blue circuitry patterns. All text should be in a metallic, shimmering gold foil. The border should be sophisticated and minimalist, with geometric patterns that evoke a sense of advanced technology. No illustrations of people or objects. Extremely high-definition and photorealistic. Cinematic lighting.`,
        config: {
            aspectRatio: '16:9',
        }
    });

    if (!media.url) {
        throw new Error('Image generation failed to produce a result.');
    }

    return { certificateDataUri: media.url };
  }
);
