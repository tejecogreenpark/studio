"use client";

import { useState, useEffect } from "react";
import { getSurveyHistory } from "@/lib/storage";
import { getWeeklyReportAction } from "@/lib/actions";
import { Loader2, ServerCrash, Film } from "lucide-react";
import { Separator } from "./ui/separator";

interface ReportData {
  weeklyReport: string;
  movieRecommendations: string[];
}

export default function WeeklyReport() {
  const [report, setReport] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const generateReport = async () => {
      setIsLoading(true);
      setError(null);
      
      const history = getSurveyHistory();
      
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

      const recentHistory = history.filter(
        (entry) => new Date(entry.timestamp) >= oneWeekAgo
      );

      if (recentHistory.length < 3) {
        setError("Belum ada data yang cukup untuk membuat laporan. Silakan isi survei beberapa kali lagi minggu ini.");
        setIsLoading(false);
        return;
      }

      try {
        const result = await getWeeklyReportAction({ weeklySurveyData: recentHistory });
        if (result && result.weeklyReport && result.movieRecommendations) {
          setReport(result);
        } else {
          setError("Gagal membuat laporan. Hasil yang diterima tidak valid.");
        }
      } catch (e) {
        console.error(e);
        setError("Terjadi kesalahan saat berkomunikasi dengan server.");
      } finally {
        setIsLoading(false);
      }
    };

    generateReport();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[200px] text-center gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Menganalisis mood Anda selama seminggu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[200px] text-center gap-4 bg-destructive/10 p-6 rounded-lg">
        <ServerCrash className="w-12 h-12 text-destructive" />
        <p className="text-destructive font-medium max-w-md">{error}</p>
      </div>
    );
  }
  
  if (report) {
    return (
      <div className="space-y-8 animate-in fade-in-0 duration-500">
        <div>
            <h3 className="text-xl font-semibold font-headline mb-2">Ringkasan Mood Anda</h3>
            <p className="whitespace-pre-wrap leading-relaxed bg-muted p-4 rounded-lg">{report.weeklyReport}</p>
        </div>
        <Separator />
        <div>
            <h3 className="text-xl font-semibold font-headline mb-4">Rekomendasi Film untuk Minggu Depan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {report.movieRecommendations.map((movie, index) => (
                    <div key={index} className="bg-muted p-4 rounded-lg flex items-center gap-3 transition-colors hover:bg-primary/10">
                        <Film className="w-5 h-5 text-primary shrink-0" />
                        <span className="font-medium">{movie}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    );
  }

  return null;
}
