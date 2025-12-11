'use server';

/**
 * @fileOverview A personalized movie recommendation AI agent.
 *
 * - recommendMovie - A function that handles the movie recommendation process.
 * - RecommendMovieInput - The input type for the recommendMovie function.
 * - RecommendMovieOutput - The return type for the recommendMovie function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendMovieInputSchema = z.object({
  mood: z.enum([
    'senang/bersemangat',
    'netral/tenang',
    'sedih',
    'cemas/stress',
    'bosan',
  ]).describe('The user\'s current mood.'),
  reason: z.enum([
    'Karier atau Finansial',
    'Hubungan (Percintaan, Keluarga, Teman)',
    'Rasa Terjebak atau Kurang Kendali',
    'Tidak Ada Alasan Khusus',
  ]).describe('The underlying reason for the user\'s mood.'),
  goal: z.enum([
    'Merasa terinspirasi',
    'Merasa terhibur tanpa berpikir',
    'Menangis sepuasnya',
    'Merasa lebih baik tentang dunia',
  ]).describe('The user\'s viewing goal.'),
});
export type RecommendMovieInput = z.infer<typeof RecommendMovieInputSchema>;

const RecommendMovieOutputSchema = z.object({
  movieRecommendation: z.string().describe('A personalized movie recommendation based on the user\'s mood, reason, and goal.'),
});
export type RecommendMovieOutput = z.infer<typeof RecommendMovieOutputSchema>;

export async function recommendMovie(input: RecommendMovieInput): Promise<RecommendMovieOutput> {
  return recommendMovieFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendMoviePrompt',
  input: {schema: RecommendMovieInputSchema},
  output: {schema: RecommendMovieOutputSchema},
  prompt: `You are a movie recommendation expert. Based on the user's mood, the underlying reasons for their mood, and their viewing goals, you will recommend a movie that aligns with their current emotional state and provides the experience they're seeking.

Mood: {{{mood}}}
Reason: {{{reason}}}
Goal: {{{goal}}}

Movie Recommendation:`,  
});

const recommendMovieFlow = ai.defineFlow(
  {
    name: 'recommendMovieFlow',
    inputSchema: RecommendMovieInputSchema,
    outputSchema: RecommendMovieOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
