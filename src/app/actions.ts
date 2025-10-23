'use server';

import { 
  comparePricesAndRecommend, 
  PriceComparisonInput,
  PriceComparisonOutput
} from '@/ai/flows/price-comparison-recommendation';
import { 
  getPersonalizedGameRecommendations, 
  PersonalizedGameRecommendationsInput,
  PersonalizedGameRecommendationsOutput
} from '@/ai/flows/personalized-game-recommendations';
import { z } from 'zod';

const comparePricesSchema = z.object({
  gameName: z.string(),
});

export async function comparePrices(
  input: PriceComparisonInput
): Promise<PriceComparisonOutput | { error: string }> {
  const parsed = comparePricesSchema.safeParse(input);
  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }

  try {
    const result = await comparePricesAndRecommend(parsed.data);
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to compare prices. Please try again later.' };
  }
}

const getRecommendationsSchema = z.object({
  downloadHistory: z.array(z.string()),
  genrePreferences: z.array(z.string()),
});

export async function getRecommendations(
  input: PersonalizedGameRecommendationsInput
): Promise<PersonalizedGameRecommendationsOutput | { error: string }> {
  const parsed = getRecommendationsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }

  try {
    const result = await getPersonalizedGameRecommendations(parsed.data);
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get recommendations. Please try again later.' };
  }
}
