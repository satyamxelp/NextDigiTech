"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-slate-400">Please try again. If it keeps happening, come back in a few minutes.</p>
      <Button className="mt-8" onClick={reset}>Try again</Button>
    </main>
  );
}
