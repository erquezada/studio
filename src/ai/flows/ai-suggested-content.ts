'use server';
/**
 * @fileOverview Provides content suggestions based on viewing and search history.
 *
 * - suggestContent - A function that suggests content.
 * - SuggestContentInput - The input type for the suggestContent function.
 * - SuggestContentOutput - The return type for the suggestContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestContentInputSchema = z.object({
  viewingHistory: z.array(z.string()).describe('List of content IDs the user has viewed.'),
  searchHistory: z.array(z.string()).describe('List of search queries the user has made.'),
  currentContentId: z.string().optional().describe('The ID of the content the user is currently viewing, if any.'),
});
export type SuggestContentInput = z.infer<typeof SuggestContentInputSchema>;

const SuggestContentOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('List of content IDs to suggest to the user.'),
  reasoning: z.string().describe('Explanation of why these suggestions were made.'),
});
export type SuggestContentOutput = z.infer<typeof SuggestContentOutputSchema>;

export async function suggestContent(input: SuggestContentInput): Promise<SuggestContentOutput> {
  return suggestContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestContentPrompt',
  input: {schema: SuggestContentInputSchema},
  output: {schema: SuggestContentOutputSchema},
  prompt: `You are a content recommendation system for a digital library.

  Based on the user's viewing history, search history, and current content, suggest content IDs that the user might be interested in.

  Viewing History: {{#if viewingHistory}}{{{viewingHistory}}}{{else}}None{{/if}}
  Search History: {{#if searchHistory}}{{{searchHistory}}}{{else}}None{{/if}}
  Current Content ID: {{#if currentContentId}}{{{currentContentId}}}{{else}}None{{/if}}

  Consider these factors when making suggestions:
  - Content similar to what the user has viewed.
  - Content related to the user's search queries.
  - Content that is popular or trending in the library.

  Reasoning: briefly explain your reasoning for recommending each piece of content.
  Suggestions: return an array of content IDs you recommend.
  `,
});

const suggestContentFlow = ai.defineFlow(
  {
    name: 'suggestContentFlow',
    inputSchema: SuggestContentInputSchema,
    outputSchema: SuggestContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
