import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-brand-300">404</p>
      <h1 className="mt-4 text-4xl font-semibold">We could not find that page</h1>
      <p className="mt-3 text-slate-400">It may have moved, or the address has a typo.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
      </div>
    </main>
  );
}
