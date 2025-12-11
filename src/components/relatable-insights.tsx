import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, RefreshCw, Film } from "lucide-react";

interface RelatableInsightsProps {
  insights: string;
  onRestart: () => void;
  movieTitle: string;
}

export default function RelatableInsights({ insights, onRestart, movieTitle }: RelatableInsightsProps) {
  return (
    <Card className="max-w-2xl mx-auto shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 inline-block">
            <Lightbulb className="w-10 h-10 text-primary" />
        </div>
        <CardTitle className="text-3xl font-headline">Wawasan Untuk Anda</CardTitle>
        <CardDescription>Menghubungkan <span className="font-semibold italic">{movieTitle}</span> dengan hidup Anda.</CardDescription>
      </CardHeader>
      <CardContent className="px-6 md:px-8">
        <p className="text-lg leading-relaxed text-center whitespace-pre-wrap bg-muted p-6 rounded-lg">{insights}</p>
      </CardContent>
      <CardFooter className="justify-center p-6">
        <Button onClick={onRestart} size="lg" variant="outline">
          <RefreshCw className="mr-2" />
          Mulai Lagi
        </Button>
      </CardFooter>
    </Card>
  );
}
