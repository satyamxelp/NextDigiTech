"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import type { NAV_LINKS } from "@/content/site";
import { Logo } from "./logo";

export function Header({ links }: { links: readonly (typeof NAV_LINKS)[number][] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Remember which page the menu was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setMenuPath(null);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-white/[0.08] bg-ink-950/85 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-2 text-sm whitespace-nowrap transition xl:px-3.5 ${active ? "bg-white/[0.07] text-white" : "text-slate-400 hover:text-white"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" variant="ghost" size="sm" className="max-sm:hidden lg:max-xl:hidden">
            Contact
          </ButtonLink>
          <ButtonLink href="/contact?intent=consultation" size="sm" className="whitespace-nowrap max-sm:hidden">
            Book a Strategy Call
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
            onClick={() => setMenuPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/[0.08] bg-ink-950 px-5 pt-4 pb-10 lg:hidden"
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuPath(null)} className="block border-b border-white/[0.07] py-4 text-lg text-white">
                {link.label}
              </Link>
            ))}
            <div className="mt-6 grid gap-3">
              <ButtonLink href="/contact?intent=consultation" size="lg" onClick={() => setMenuPath(null)}>
                Book a Free Strategy Call
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg" onClick={() => setMenuPath(null)}>
                Contact us
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
