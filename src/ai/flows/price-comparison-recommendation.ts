'use server';

/**
 * @fileOverview Compares prices from multiple sources for a given game and suggests the most cost-effective download link.
 *
 * - comparePricesAndRecommend - A function that takes a game name and compares prices from multiple sources, then recommends the most cost-effective option.
 * - PriceComparisonInput - The input type for the comparePricesAndRecommend function.
 * - PriceComparisonOutput - The return type for the comparePricesAndRecommend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PriceComparisonInputSchema = z.object({
  gameName: z.string().describe('The name of the game to compare prices for.'),
});
export type PriceComparisonInput = z.infer<typeof PriceComparisonInputSchema>;

const PriceComparisonOutputSchema = z.object({
  recommendation: z.string().describe('The most cost-effective download link for the game, along with the price and source.'),
  sourcesCompared: z.array(z.string()).describe('List of sources where the game prices were compared'),
});
export type PriceComparisonOutput = z.infer<typeof PriceComparisonOutputSchema>;

export async function comparePricesAndRecommend(input: PriceComparisonInput): Promise<PriceComparisonOutput> {
  return priceComparisonFlow(input);
}

const priceComparisonPrompt = ai.definePrompt({
  name: 'priceComparisonPrompt',
  input: {schema: PriceComparisonInputSchema},
  output: {schema: PriceComparisonOutputSchema},
  prompt: `You are a helpful assistant that compares prices for video games.
For the game "{{gameName}}", find the most cost-effective download link.

Your response should include the best price, the name of the store, and a list of all the sources you checked.`,
});

const priceComparisonFlow = ai.defineFlow(
  {
    name: 'priceComparisonFlow',
    inputSchema: PriceComparisonInputSchema,
    outputSchema: PriceComparisonOutputSchema,
  },
  async input => {
    const {output} = await priceComparisonPrompt(input);
    return output!;
  }
);
