'use server';
/**
 * @fileOverview Generates relatable insights after a user watches a movie, connecting the movie's themes to the user's life based on their survey responses.
 *
 * - generateRelatableInsights - A function that generates relatable insights based on user survey responses and the movie they watched.
 * - RelatableInsightsInput - The input type for the generateRelatableInsights function.
 * - RelatableInsightsOutput - The return type for the generateRelatableInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RelatableInsightsInputSchema = z.object({
  mood: z.enum(['senang/bersemangat', 'netral/tenang', 'sedih', 'cemas/stress', 'bosan']).describe('The user\'s mood (senang/bersemangat, netral/tenang, sedih, cemas/stress, bosan).'),
  reason: z.enum(['Karier atau Finansial', 'Hubungan (Percintaan, Keluarga, Teman)', 'Rasa Terjebak atau Kurang Kendali', 'Tidak Ada Alasan Khusus']).describe('The reason for the user\'s mood (Karier atau Finansial, Hubungan (Percintaan, Keluarga, Teman), Rasa Terjebak atau Kurang Kendali, Tidak Ada Alasan Khusus).'),
  goal: z.enum(['Merasa terinspirasi', 'Merasa terhibur tanpa berpikir', 'Menangis sepuasnya', 'Merasa lebih baik tentang dunia']).describe('The user\'s viewing goal (Merasa terinspirasi, Merasa terhibur tanpa berpikir, Menangis sepuasnya, Merasa lebih baik tentang dunia).'),
  movieTitle: z.string().describe('The title of the movie the user watched.'),
  movieSummary: z.string().describe('A summary of the movie the user watched.'),
});
export type RelatableInsightsInput = z.infer<typeof RelatableInsightsInputSchema>;

const RelatableInsightsOutputSchema = z.object({
  insights: z.string().describe('Relatable insights connecting the movie to the user\'s life.'),
});
export type RelatableInsightsOutput = z.infer<typeof RelatableInsightsOutputSchema>;

export async function generateRelatableInsights(input: RelatableInsightsInput): Promise<RelatableInsightsOutput> {
  return relatableInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'relatableInsightsPrompt',
  input: {schema: RelatableInsightsInputSchema},
  output: {schema: RelatableInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide relatable insights after a user watches a movie. Use the user's survey responses and the movie's summary to generate insights that connect the movie's themes or plot points to the user's life.

User's Mood: {{{mood}}}
Reason for Mood: {{{reason}}}
Viewing Goal: {{{goal}}}
Movie Title: {{{movieTitle}}}
Movie Summary: {{{movieSummary}}}

Generate relatable insights:`,
});

const relatableInsightsFlow = ai.defineFlow(
  {
    name: 'relatableInsightsFlow',
    inputSchema: RelatableInsightsInputSchema,
    outputSchema: RelatableInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
