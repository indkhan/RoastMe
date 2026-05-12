"use client";

import { useEffect, useState, use, useRef, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { RotateCcw, Image as ImageIcon, Copy, Check, Users, Flame, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { toast } = useToast();
  const [data, setData] = useState<{
    id: string;
    name: string;
    roast: string;
    personalityType: string;
    timestamp?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(`roast_${id}`);
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, [id]);

  const handleCopyLink = () => {
    if (!data) return;
    const url = `${window.location.origin}/invite?name=${encodeURIComponent(data.name)}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast({
      title: "Link copied",
      description:
        "They'll only see who invited them—not your roast. Share your card separately if you want.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveCard = useCallback(async () => {
    const node = cardRef.current;
    if (!node || !data) return;
    setSavingCard(true);
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#2a2422",
        // Cross-origin stylesheets (e.g. Google Fonts) block cssRules; skipping
        // font embed avoids that path. Card still uses your theme via cloned styles.
        skipFonts: true,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `roast-${data.name.replace(/\s+/g, "-").slice(0, 40)}.png`;
      a.click();
      toast({
        title: "Saved",
        description: "Roast card downloaded—share it wherever you like.",
      });
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Couldn't save image",
        description: "Try a screenshot instead.",
      });
    } finally {
      setSavingCard(false);
    }
  }, [data, toast]);

  if (!data) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <p className="text-muted-foreground">Roast not found or expired.</p>
        <Link href="/" className="mt-4 text-primary font-bold underline">
          Go home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 py-12 space-y-8 max-w-2xl mx-auto w-full">
      <motion.div
        ref={cardRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="w-full rounded-xl"
      >
        <Card className="relative overflow-hidden border-none bg-gradient-to-br from-card to-primary/5 fire-glow">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Flame className="w-24 h-24 text-primary" />
          </div>
          <CardContent className="p-8 space-y-6 relative z-10">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                The Roast of
              </span>
              <h2 className="text-4xl font-bold italic">{data.name}</h2>
            </div>

            <div className="space-y-4">
              <p className="text-xl leading-relaxed font-medium italic text-foreground/90">
                &ldquo;{data.roast}&rdquo;
              </p>
            </div>

            <div className="pt-6 border-t border-border/50 flex flex-col items-center text-center">
              <span className="text-xs uppercase font-bold text-muted-foreground mb-2">
                Personality Type
              </span>
              <div className="px-4 py-2 rounded-full bg-accent text-accent-foreground font-black text-sm uppercase tracking-tighter">
                {data.personalityType}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={handleCopyLink}
            className="h-14 rounded-2xl font-bold bg-white text-black hover:bg-white/90 group"
          >
            {copied ? <Check className="mr-2 w-5 h-5" /> : <Users className="mr-2 w-5 h-5" />}
            {copied ? "Link copied!" : "Invite a friend"}
          </Button>
          <Button
            variant="outline"
            className="h-14 rounded-2xl font-bold border-2 border-primary/20 hover:bg-primary/5 group"
            onClick={handleSaveCard}
            disabled={savingCard}
          >
            {savingCard ? (
              <Loader2 className="mr-2 w-5 h-5 animate-spin" />
            ) : (
              <ImageIcon className="mr-2 w-5 h-5" />
            )}
            Save roast card
          </Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Link href="/roast" className="w-full">
            <Button
              variant="ghost"
              className="w-full h-12 rounded-xl text-muted-foreground hover:text-primary"
            >
              <RotateCcw className="mr-2 w-4 h-4" />
              Try again
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground/60 text-center max-w-md">
            Invite links only include your name so friends know who sent them. Your roast stays here
            unless you save the card or share it yourself.
          </p>
        </div>
      </div>
    </div>
  );
}
