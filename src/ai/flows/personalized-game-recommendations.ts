'use server';

/**
 * @fileOverview Provides personalized game recommendations based on user download history and genre preferences.
 *
 * - getPersonalizedGameRecommendations - A function that returns personalized game recommendations.
 * - PersonalizedGameRecommendationsInput - The input type for the getPersonalizedGameRecommendations function.
 * - PersonalizedGameRecommendationsOutput - The return type for the getPersonalizedGameRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGameRecommendationsInputSchema = z.object({
  downloadHistory: z
    .array(z.string())
    .describe('An array of game names the user has previously downloaded.'),
  genrePreferences: z
    .array(z.string())
    .describe('An array of the user’s preferred game genres.'),
});
export type PersonalizedGameRecommendationsInput = z.infer<typeof PersonalizedGameRecommendationsInputSchema>;

const PersonalizedGameRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of game names recommended for the user.'),
});
export type PersonalizedGameRecommendationsOutput = z.infer<typeof PersonalizedGameRecommendationsOutputSchema>;

export async function getPersonalizedGameRecommendations(
  input: PersonalizedGameRecommendationsInput
): Promise<PersonalizedGameRecommendationsOutput> {
  return personalizedGameRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGameRecommendationsPrompt',
  input: {schema: PersonalizedGameRecommendationsInputSchema},
  output: {schema: PersonalizedGameRecommendationsOutputSchema},
  prompt: `You are a game recommendation expert.

Based on the user's past download history and genre preferences, recommend games that the user might enjoy.

Download History: {{#if downloadHistory}}{{#each downloadHistory}}- {{{this}}}\n{{/each}}{{else}}No download history provided.{{/if}}
Genre Preferences: {{#if genrePreferences}}{{#each genrePreferences}}- {{{this}}}\n{{/each}}{{else}}No genre preferences provided.{{/if}}

Recommend games that are similar to the user's download history and match their genre preferences. Do not recommend games the user has already downloaded. Return only the names of the games.

{{#if downloadHistory}}
  Consider games similar to these:
  {{#each downloadHistory}}
   - {{{this}}}
  {{/each}}
{{/if}}
{{#if genrePreferences}}
  Consider these genres:
  {{#each genrePreferences}}
    - {{{this}}}
  {{/each}}
{{/if}}


Here are some game recommendations:
`, // No need to specify the format in the prompt, as zod descriptions should handle this.
});

const personalizedGameRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedGameRecommendationsFlow',
    inputSchema: PersonalizedGameRecommendationsInputSchema,
    outputSchema: PersonalizedGameRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
