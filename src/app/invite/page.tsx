import { Suspense } from "react";
import InviteContent from "./invite-client";

export default function InvitePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center p-6 text-muted-foreground">
          Loading…
        </div>
      }
    >
      <InviteContent />
    </Suspense>
  );
}
