"use client";

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Ghost, Sparkles } from 'lucide-react';

export default function InvitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // In a real app, fetch from DB
    const saved = localStorage.getItem(`roast_${id}`);
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, [id]);

  if (!data) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Ghost className="w-16 h-16 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">This invite has expired or never existed.</p>
        <Link href="/" className="mt-4 text-primary font-bold underline">Start your own</Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 py-12 max-w-xl mx-auto w-full text-center space-y-12">
      <div className="space-y-4">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Flame className="w-10 h-10 text-primary animate-bounce" />
        </div>
        <h1 className="text-4xl font-bold leading-tight">
          <span className="text-primary italic">{data.name}</span> just got roasted.
        </h1>
        <p className="text-xl text-muted-foreground">
          Think you can handle yours? Get roasted to unlock their full roast.
        </p>
      </div>

      <div className="w-full relative group">
        <div className="absolute inset-0 bg-primary/10 blur-xl group-hover:bg-primary/20 transition-all rounded-3xl" />
        <Card className="border-none bg-card relative z-10 overflow-hidden">
          <CardContent className="p-8 space-y-4">
            <div className="space-y-2 blur-[10px] select-none opacity-40">
              <div className="h-4 w-1/2 bg-muted rounded mx-auto" />
              <div className="h-24 w-full bg-muted rounded" />
              <div className="h-4 w-1/3 bg-muted rounded mx-auto" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="px-4 py-2 rounded-full bg-primary text-white font-bold text-sm shadow-xl flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Roast Hidden
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="w-full space-y-4">
        <Link href="/roast">
          <Button size="lg" className="w-full h-16 rounded-2xl text-xl font-bold bg-primary text-white hover:bg-primary/90">
            Get My Roast
          </Button>
        </Link>
        <p className="text-sm text-muted-foreground">
          It's only fair. If they burned, you burn too.
        </p>
      </div>
    </div>
  );
}
