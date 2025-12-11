import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Film, PartyPopper, RefreshCw } from "lucide-react";

interface MovieRecommendationProps {
  movieTitle: string;
  onWatched: () => void;
  onRestart: () => void;
}

export default function MovieRecommendation({ movieTitle, onWatched, onRestart }: MovieRecommendationProps) {
  return (
    <Card className="max-w-2xl mx-auto text-center shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 inline-block">
            <PartyPopper className="w-10 h-10 text-primary" />
        </div>
        <CardDescription>Berdasarkan perasaan Anda...</CardDescription>
        <CardTitle className="text-3xl font-headline">Rekomendasi Film Untuk Anda</CardTitle>
      </CardHeader>
      <CardContent className="px-6 md:px-8">
        <div className="bg-accent/20 border-2 border-dashed border-accent p-8 rounded-lg">
          <p className="text-4xl font-bold text-accent-foreground font-headline">{movieTitle}</p>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-4 sm:flex-row justify-center p-6">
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
