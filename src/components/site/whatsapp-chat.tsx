"use client";

import { ArrowRight, Send, X } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/format";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/lib/validation/options";

// The PHP WhatsApp bot (hosting/whatsapp-bot.php) recognises this line.
const SOURCE_LINE = "(Sent from the website chat)";

function Bubble({ children, mine }: { children: React.ReactNode; mine?: boolean }) {
  return (
    <p className={`w-fit max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${mine ? "ml-auto rounded-br-md bg-brand-600 text-white" : "rounded-bl-md bg-white/[0.07] text-slate-200"}`}>
      {children}
    </p>
  );
}

function Choices({ options, onPick }: { options: readonly string[]; onPick: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button key={option} type="button" onClick={() => onPick(option)} className="rounded-full border border-brand-400/40 px-3 py-1.5 text-left text-[0.8125rem] text-brand-300 transition hover:bg-brand-400/15">
          {option}
        </button>
      ))}
    </div>
  );
}

/**
 * A short guided chat. It asks three questions, then hands the visitor to WhatsApp with the answers filled in.
 * Nothing leaves the browser until they press send inside WhatsApp.
 */
export function WhatsAppChat({ number }: { number: string }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  // Keep the newest question in view.
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [open, service, budget, name]);

  const submitName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("name") ?? "").trim();
    if (value.length >= 2) setName(value);
  };

  const restart = () => {
    setService("");
    setBudget("");
    setName("");
  };

  const summary = [`Hi Next Digitech, I'm ${name}.`, `Service: ${service}`, `Monthly budget: ${budget}`, SOURCE_LINE].join("\n");
  const action = "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110";

  // Never sit on top of something the visitor may want to press.
  const [covering, setCovering] = useState(false);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const button = toggle.current;
      if (!button) return;
      const size = button.offsetWidth;
      const margin = 20; // right-5 and bottom-5
      const box = { left: window.innerWidth - margin - size, top: window.innerHeight - margin - size, right: window.innerWidth - margin, bottom: window.innerHeight - margin };
      const targets = document.querySelectorAll("main a, main button, main input, main select, main textarea, main summary, footer");
      setCovering(
        Array.from(targets).some((target) => {
          const r = target.getBoundingClientRect();
          return r.width > 0 && r.right > box.left && r.left < box.right && r.bottom > box.top && r.top < box.bottom;
        }),
      );
    };
    const queue = () => (frame ||= requestAnimationFrame(check));
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  });

  return (
    <>
      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-label="Chat with Next Digitech"
          tabIndex={-1}
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="animate-rise fixed right-5 bottom-22 z-50 flex max-h-[min(34rem,calc(100dvh-8rem))] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-white/12 bg-ink-900 shadow-2xl shadow-black/60 outline-none"
        >
          <div className="flex items-center gap-3 border-b border-white/10 bg-ink-800 px-4 py-3">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#1f9d55] text-white">
              <WhatsAppLogo className="size-4.5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-white">Next Digitech assistant</span>
              <span className="block text-xs text-slate-400">Automated · 3 quick questions</span>
            </span>
            <button type="button" onClick={close} aria-label="Close chat" className="ml-auto inline-flex size-11 items-center justify-center rounded-full text-slate-400 hover:text-white">
              <X className="size-4.5" aria-hidden />
            </button>
          </div>

          <div ref={log} aria-live="polite" className="space-y-3 overflow-y-auto p-4">
            <Bubble>Hi! What would you like help with?</Bubble>
            {!service && <Choices options={SERVICE_OPTIONS} onPick={setService} />}
            {service && (
              <>
                <Bubble mine>{service}</Bubble>
                <Bubble>What is your monthly marketing budget?</Bubble>
                {!budget && <Choices options={BUDGET_OPTIONS} onPick={setBudget} />}
              </>
            )}
            {budget && (
              <>
                <Bubble mine>{budget}</Bubble>
                <Bubble>And your name?</Bubble>
              </>
            )}
            {budget && !name && (
              <form onSubmit={submitName} className="flex gap-2">
                <label htmlFor="chat-name" className="sr-only">Your name</label>
                <input id="chat-name" name="name" required minLength={2} maxLength={80} autoComplete="name" autoFocus placeholder="Type your name" className="field !rounded-full" />
                <button type="submit" aria-label="Send" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Send className="size-4" aria-hidden />
                </button>
              </form>
            )}
            {name && (
              <>
                <Bubble mine>{name}</Bubble>
                {number ? (
                  <>
                    <Bubble>Thanks, {name}. Press the button, then send the message in WhatsApp.</Bubble>
                    <a href={whatsappLink(number, summary)} target="_blank" rel="noopener noreferrer" className={action}>
                      Continue on WhatsApp <ArrowRight className="size-4" aria-hidden />
                    </a>
                  </>
                ) : (
                  <>
                    <Bubble>Thanks, {name}. WhatsApp is not available yet, so please send your details through our form.</Bubble>
                    <Link href={`/contact?service=${encodeURIComponent(service)}`} onClick={close} className={action}>
                      Open the contact form <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </>
                )}
                <button type="button" onClick={restart} className="w-full text-center text-xs text-slate-500 hover:text-white">
                  Start again
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Chat with us on WhatsApp"}
        data-covering={covering && !open}
        className="data-[covering=true]:pointer-events-none data-[covering=true]:opacity-0 data-[covering=true]:focus-visible:opacity-100 fixed right-5 bottom-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-lg shadow-black/40 transition hover:scale-105"
      >
        {open ? <X className="size-6" aria-hidden /> : <WhatsAppLogo className="size-6" />}
      </button>
    </>
  );
}
