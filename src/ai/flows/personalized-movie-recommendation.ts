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
  movieTitle: z.string().describe("The title of the recommended movie."),
  posterUrl: z.string().url().describe("The URL for the movie's poster image."),
  letterboxdRating: z.number().min(0).max(5).describe("The movie's rating on Letterboxd, out of 5."),
  year: z.number().int().describe("The year the movie was released."),
  director: z.string().describe("The director of the movie."),
  synopsis: z.string().describe("A brief synopsis of the movie."),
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

For the recommended movie, you must provide all of the following details: the movie title, a URL for its poster, its Letterboxd rating (out of 5), the release year, the director's name, and a brief synopsis.

Mood: {{{mood}}}
Reason: {{{reason}}}
Goal: {{{goal}}}

Provide the movie recommendation details:`,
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
