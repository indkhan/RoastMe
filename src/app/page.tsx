import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Flame, Share2, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-3xl w-full space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20 animate-pulse">
            <Flame className="w-4 h-4" />
            <span>Over 10,000 feelings hurt this week</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            Find out what your <span className="text-primary italic">friends</span> really think of you
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto text-balance">
            Answer a few quick questions and get a savage AI roast that hits closer than it should.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/roast">
            <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-full group">
              Get Roasted
              <Flame className="ml-2 w-5 h-5 group-hover:animate-bounce" />
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">No signup required. Takes 2 mins.</p>
        </div>

        {/* Examples Preview */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-4 opacity-50 select-none pointer-events-none scale-90">
          <div className="p-6 rounded-2xl bg-card border border-border text-left space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted" />
              <div className="h-4 w-24 bg-muted rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-muted/50 rounded" />
              <div className="h-3 w-[90%] bg-muted/50 rounded" />
              <div className="h-3 w-[95%] bg-muted/50 rounded" />
            </div>
          </div>
          <div className="hidden md:block p-6 rounded-2xl bg-card border border-border text-left space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted" />
              <div className="h-4 w-32 bg-muted rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-muted/50 rounded" />
              <div className="h-3 w-[85%] bg-muted/50 rounded" />
              <div className="h-3 w-[90%] bg-muted/50 rounded" />
            </div>
          </div>
        </div>

        <div className="pt-8 flex justify-center gap-12 text-muted-foreground/60 text-sm">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Invite Friends</span>
          </div>
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span>Share Everywhere</span>
          </div>
        </div>
      </div>
    </div>
  );
}
