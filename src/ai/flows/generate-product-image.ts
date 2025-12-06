'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a product image based on its name and brand.
 *
 * - `generateProductImage`: An asynchronous function that triggers the image generation flow.
 * - `GenerateProductImageInput`: The input type for the `generateProductImage` function.
 * - `GenerateProductImageOutput`: The output type for the `generateProductImage` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductImageInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  brand: z.string().describe('The brand of the product.'),
});
export type GenerateProductImageInput = z.infer<
  typeof GenerateProductImageInputSchema
>;

const GenerateProductImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateProductImageOutput = z.infer<
  typeof GenerateProductImageOutputSchema
>;

export async function generateProductImage(
  input: GenerateProductImageInput
): Promise<GenerateProductImageOutput> {
  return generateProductImageFlow(input);
}

const generateProductImagePrompt = ai.definePrompt({
  name: 'generateProductImagePrompt',
  input: { schema: GenerateProductImageInputSchema },
  prompt: `A high-quality, professional product photograph of a '{{productName}}' from the brand '{{brand}}', displayed on a clean, white background. The image should be well-lit and clear.`,
});


const generateProductImageFlow = ai.defineFlow(
  {
    name: 'generateProductImageFlow',
    inputSchema: GenerateProductImageInputSchema,
    outputSchema: GenerateProductImageOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: (await generateProductImagePrompt(input)).prompt,
    });

    if (!media.url) {
      throw new Error('Image generation failed to return a URL.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
