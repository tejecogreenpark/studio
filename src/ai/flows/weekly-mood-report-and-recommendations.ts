'use server';

/**
 * @fileOverview Generates a weekly mood report and movie recommendations based on user's mood patterns.
 *
 * - generateWeeklyReportAndRecommendations - A function that generates the weekly report and recommendations.
 * - WeeklyReportAndRecommendationsInput - The input type for the generateWeeklyReportAndRecommendations function.
 * - WeeklyReportAndRecommendationsOutput - The return type for the generateWeeklyReportAndRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeeklyReportAndRecommendationsInputSchema = z.object({
  weeklySurveyData: z.array(
    z.object({
      mood: z.enum(['senang/bersemangat', 'netral/tenang', 'sedih', 'cemas/stress', 'bosan']),
      reason: z.enum([
        'Karier atau Finansial (Kompetensi)',
        'Hubungan (Percintaan, Keluarga, Teman) (Keterhubungan/Relatedness)',
        'Rasa Terjebak atau Kurang Kendali (Otonomi)',
        'Tidak Ada Alasan Khusus (Neurotisisme Umum)',
      ]),
      goal: z.enum([
        'Merasa terinspirasi',
        'Merasa terhibur tanpa berpikir',
        'Menangis sepuasnya',
        'Merasa lebih baik tentang dunia',
      ]),
    })
  ).describe('An array of weekly survey data containing mood, reason, and goal.'),
});

export type WeeklyReportAndRecommendationsInput = z.infer<typeof WeeklyReportAndRecommendationsInputSchema>;

const WeeklyReportAndRecommendationsOutputSchema = z.object({
  weeklyReport: z.string().describe('A summary of the user\'s mood patterns and feelings during the week.'),
  movieRecommendations: z.array(z.string()).describe('Movie recommendations tailored for the upcoming week.'),
});

export type WeeklyReportAndRecommendationsOutput = z.infer<typeof WeeklyReportAndRecommendationsOutputSchema>;

export async function generateWeeklyReportAndRecommendations(
  input: WeeklyReportAndRecommendationsInput
): Promise<WeeklyReportAndRecommendationsOutput> {
  return weeklyReportAndRecommendationsFlow(input);
}

const weeklyReportAndRecommendationsPrompt = ai.definePrompt({
  name: 'weeklyReportAndRecommendationsPrompt',
  input: {schema: WeeklyReportAndRecommendationsInputSchema},
  output: {schema: WeeklyReportAndRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides a weekly mood report and movie recommendations based on the user's survey data.

  Analyze the following weekly survey data to identify mood patterns and recurring themes in the user's feelings:
  {{#each weeklySurveyData}}
  - Mood: {{this.mood}}, Reason: {{this.reason}}, Goal: {{this.goal}}
  {{/each}}

  Based on the analysis, generate a concise weekly report summarizing the user's mood patterns and feelings. The report should highlight any significant trends or recurring issues.

  Next, recommend a list of movies tailored to the user's identified mood and needs for the upcoming week. Consider the user's viewing goals and underlying reasons for their feelings when selecting movies. Provide the movie names only, comma seperated.

  The weeklyReport and movieRecommendations should be tailored to provide the user with both understanding of their internal state and suggestions for entertainment that will improve their internal state.
  `,
});

const weeklyReportAndRecommendationsFlow = ai.defineFlow(
  {
    name: 'weeklyReportAndRecommendationsFlow',
    inputSchema: WeeklyReportAndRecommendationsInputSchema,
    outputSchema: WeeklyReportAndRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await weeklyReportAndRecommendationsPrompt(input);
    return output!;
  }
);
