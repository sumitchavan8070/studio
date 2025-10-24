'use server';

import { 
  comparePricesAndRecommend, 
  PriceComparisonInput,
  PriceComparisonOutput
} from '@/ai/flows/price-comparison-recommendation';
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
