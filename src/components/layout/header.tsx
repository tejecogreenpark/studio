import Link from 'next/link';
import { Film, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="py-4 px-6 md:px-10 bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary p-2 rounded-lg group-hover:scale-110 transition-transform">
            <Film className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold font-headline text-foreground">
            MoodFlix
          </h1>
        </Link>
        <nav>
          <Button asChild variant="ghost">
            <Link href="/report" className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              <span className="hidden sm:inline">Weekly Report</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
