"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Flame } from "lucide-react";

function InviteContent() {
  const searchParams = useSearchParams();
  const displayName = searchParams.get("name")?.trim() || null;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 py-12 max-w-xl mx-auto w-full text-center space-y-10">
      <div className="space-y-4">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Flame className="w-10 h-10 text-primary animate-bounce" />
        </div>
        <h1 className="text-4xl font-bold leading-tight text-balance">
          {displayName ? (
            <>
              <span className="text-primary italic">{displayName}</span> invited you
            </>
          ) : (
            <>You&apos;re invited</>
          )}
        </h1>
        <p className="text-xl text-muted-foreground text-balance">
          Answer a few questions and get your own roast—no peeking at anyone
          else&apos;s unless they choose to share.
        </p>
      </div>

      <div className="w-full space-y-4">
        <Link href="/roast" className="block">
          <Button
            size="lg"
            className="w-full h-16 rounded-2xl text-xl font-bold bg-primary text-white hover:bg-primary/90"
          >
            Get my roast
          </Button>
        </Link>
        <p className="text-sm text-muted-foreground">
          Your roast stays on your device until you save or screenshot it.
        </p>
      </div>
    </div>
  );
}

export default InviteContent;
