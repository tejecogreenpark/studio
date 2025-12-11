'use server';

import { z } from 'zod';
import { recommendMovie } from '@/ai/flows/personalized-movie-recommendation';
import { generateRelatableInsights } from '@/ai/flows/relatable-insights-post-viewing';
import { generateWeeklyReportAndRecommendations } from '@/ai/flows/weekly-mood-report-and-recommendations';
import type { SurveyData, Reason, SurveyEntry } from './types';

const mapReasonToPersonalizedRec = (reason?: Reason) => {
    if (reason === 'Hubungan') return 'Hubungan (Percintaan, Keluarga, Teman)';
    if (!reason) return 'Tidak Ada Alasan Khusus';
    return reason;
};

const mapReasonToWeeklyReport = (reason: Reason) => {
    switch (reason) {
        case 'Karier atau Finansial': return 'Karier atau Finansial (Kompetensi)';
        case 'Hubungan': return 'Hubungan (Percintaan, Keluarga, Teman) (Keterhubungan/Relatedness)';
        case 'Rasa Terjebak atau Kurang Kendali': return 'Rasa Terjebak atau Kurang Kendali (Otonomi)';
        case 'Tidak Ada Alasan Khusus': return 'Tidak Ada Alasan Khusus (Neurotisisme Umum)';
        default: return reason;
    }
};

const SurveyDataSchema = z.object({
  mood: z.enum(['senang/bersemangat', 'netral/tenang', 'sedih', 'cemas/stress', 'bosan']),
  reason: z.enum(['Karier atau Finansial', 'Hubungan', 'Rasa Terjebak atau Kurang Kendali', 'Tidak Ada Alasan Khusus']).optional(),
  goal: z.enum(['Merasa terinspirasi', 'Merasa terhibur tanpa berpikir', 'Menangis sepuasnya', 'Merasa lebih baik tentang dunia']),
});

export async function getMovieRecommendationAction(data: SurveyData) {
  const validatedData = SurveyDataSchema.parse(data);
  const mappedData = {
      ...validatedData,
      reason: mapReasonToPersonalizedRec(validatedData.reason),
  };
  return await recommendMovie(mappedData as any);
}

const RelatableInsightsInputSchema = SurveyDataSchema.extend({
  movieTitle: z.string(),
  movieSummary: z.string(),
}).partial({
    reason: true
});

export async function getRelatableInsightsAction(data: z.infer<typeof RelatableInsightsInputSchema>) {
    const validatedData = RelatableInsightsInputSchema.parse(data);
    const mappedData = {
        ...validatedData,
        reason: mapReasonToPersonalizedRec(validatedData.reason as Reason),
    };
    return await generateRelatableInsights(mappedData as any);
}


const WeeklyReportInputSchema = z.object({
  weeklySurveyData: z.array(SurveyDataSchema.extend({ timestamp: z.string() }))
});

export async function getWeeklyReportAction(data: { weeklySurveyData: SurveyEntry[] }) {
    const validatedData = WeeklyReportInputSchema.parse(data);
    const mappedEntries = validatedData.weeklySurveyData.map(entry => ({
        mood: entry.mood,
        reason: mapReasonToWeeklyReport(entry.reason!),
        goal: entry.goal,
    }));
    return await generateWeeklyReportAndRecommendations({ weeklySurveyData: mappedEntries as any });
}
