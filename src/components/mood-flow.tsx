"use client";

import { useState } from 'react';
import type { SurveyData } from '@/lib/types';
import { addSurveyEntry } from '@/lib/storage';
import { getMovieRecommendationAction, getRelatableInsightsAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import MoodSurvey from './mood-survey';
import MovieRecommendation from './movie-recommendation';
import RelatableInsights from './relatable-insights';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import type { RecommendMovieOutput } from '@/ai/flows/personalized-movie-recommendation';

type FlowStep = 'survey' | 'recommendation' | 'insights';

export default function MoodFlow() {
  const [surveyData, setSurveyData] = useState<SurveyData | null>(null);
  const [recommendation, setRecommendation] = useState<RecommendMovieOutput | null>(null);
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [flowStep, setFlowStep] = useState<FlowStep>('survey');
  const { toast } = useToast();

  const handleSurveyComplete = async (data: SurveyData) => {
    setIsLoading(true);
    try {
      const result = await getMovieRecommendationAction(data);
      if (result.movieTitle) {
        setSurveyData(data);
        setRecommendation(result);
        addSurveyEntry({ ...data, timestamp: new Date().toISOString() });
        setFlowStep('recommendation');
      } else {
        toast({
          variant: 'destructive',
          title: 'Gagal Mendapatkan Rekomendasi',
          description: 'Maaf, kami tidak dapat menemukan rekomendasi untuk Anda saat ini.',
        });
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Terjadi Kesalahan',
        description: 'Tidak dapat terhubung ke server. Silakan coba lagi.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWatchedMovie = async () => {
    if (!surveyData || !recommendation) return;
    setIsLoading(true);
    try {
      const result = await getRelatableInsightsAction({
        ...surveyData,
        movieTitle: recommendation.movieTitle,
        movieSummary: recommendation.synopsis,
      });
      if (result.insights) {
        setInsights(result.insights);
        setFlowStep('insights');
      } else {
        toast({
          variant: 'destructive',
          title: 'Gagal Mendapatkan Wawasan',
          description: 'Maaf, kami tidak dapat menghasilkan wawasan untuk film ini.',
        });
        // Stay on the recommendation screen
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Terjadi Kesalahan',
        description: 'Tidak dapat terhubung ke server. Silakan coba lagi.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetFlow = () => {
    setSurveyData(null);
    setRecommendation(null);
    setInsights(null);
    setFlowStep('survey');
  }

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Mencari film yang pas untukmu...</p>
      </div>
    );
  }

  if (flowStep === 'recommendation' && recommendation) {
    return <MovieRecommendation recommendation={recommendation} onWatched={handleWatchedMovie} onRestart={resetFlow} />;
  }
  
  if (flowStep === 'insights' && insights) {
    return <RelatableInsights insights={insights} onRestart={resetFlow} movieTitle={recommendation!.movieTitle} />;
  }

  return <MoodSurvey onSurveyComplete={handleSurveyComplete} />;
}
