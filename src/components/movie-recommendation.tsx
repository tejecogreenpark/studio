import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Film, PartyPopper, RefreshCw, Star, Calendar, Clapperboard } from "lucide-react";
import type { RecommendMovieOutput } from "@/ai/flows/personalized-movie-recommendation";

interface MovieRecommendationProps {
  recommendation: RecommendMovieOutput;
  onWatched: () => void;
  onRestart: () => void;
}

export default function MovieRecommendation({ recommendation, onWatched, onRestart }: MovieRecommendationProps) {
  return (
    <Card className="max-w-4xl mx-auto shadow-lg animate-in fade-in-0 zoom-in-95 duration-500 overflow-hidden">
      <CardHeader className="text-center p-6">
        <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 inline-block">
          <PartyPopper className="w-10 h-10 text-primary" />
        </div>
        <CardDescription>Berdasarkan perasaan Anda, inilah rekomendasi film untuk Anda:</CardDescription>
        <CardTitle className="text-4xl font-headline">{recommendation.movieTitle}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 md:px-8 pb-8">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-start">
          <div className="md:col-span-1 mx-auto">
            <Image
              src={recommendation.posterUrl}
              alt={`Poster film ${recommendation.movieTitle}`}
              width={300}
              height={450}
              className="rounded-lg shadow-xl border-4 border-card"
            />
          </div>
          <div className="md:col-span-2 space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold text-lg mb-2 font-headline">Sinopsis</h3>
              <p className="text-muted-foreground">{recommendation.synopsis}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-muted p-3 rounded-lg flex items-center gap-3">
                    <Star className="w-5 h-5 text-accent" />
                    <div>
                        <p className="font-bold text-lg">{recommendation.letterboxdRating.toFixed(1)} / 5.0</p>
                        <p className="text-xs text-muted-foreground">Letterboxd</p>
                    </div>
                </div>
                <div className="bg-muted p-3 rounded-lg flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-accent" />
                     <div>
                        <p className="font-bold text-lg">{recommendation.year}</p>
                        <p className="text-xs text-muted-foreground">Tahun Rilis</p>
                    </div>
                </div>
            </div>
             <div className="bg-muted p-3 rounded-lg flex items-center gap-3">
                <Clapperboard className="w-5 h-5 text-accent" />
                <div>
                    <p className="font-bold">{recommendation.director}</p>
                    <p className="text-xs text-muted-foreground">Sutradara</p>
                </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-4 sm:flex-row justify-center p-6 bg-muted/50">
        <Button onClick={onWatched} size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Film className="mr-2" />
          Saya sudah menonton
        </Button>
        <Button onClick={onRestart} size="lg" variant="outline">
          <RefreshCw className="mr-2" />
          Coba Lagi
        </Button>
      </CardFooter>
    </Card>
  );
}
