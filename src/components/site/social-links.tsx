import type { SiteSettings } from "@/content/types";

// Lucide no longer ships brand marks, so these are small hand-drawn glyphs.
const NETWORKS = [
  { key: "instagram_url", label: "Instagram", path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 1.8A2.2 2.2 0 0 0 4.8 7v10A2.2 2.2 0 0 0 7 19.2h10a2.2 2.2 0 0 0 2.2-2.2V7A2.2 2.2 0 0 0 17 4.8H7Zm5 3a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Zm0 1.8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Zm4.6-3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" },
  { key: "facebook_url", label: "Facebook", path: "M13.6 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.7V13h2.7v8h3.2Z" },
  { key: "linkedin_url", label: "LinkedIn", path: "M6.5 8.8V20H3V8.8h3.500ZM4.75 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM9 8.8h3.3v1.5c.5-.9 1.7-1.8 3.5-1.8 3.5 0 4.2 2.3 4.2 5.3V20h-3.5v-5.500c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20H9V8.8Z" },
  { key: "x_url", label: "X", path: "M17.6 3.5h3.1l-6.8 7.8 8 10.5h-6.2l-4.9-6.4-5.6 6.4H2.1l7.3-8.3L1.7 3.5h6.4l4.4 5.8 5.1-5.8Zm-1.1 16.5h1.7L7.2 5.2H5.4L16.5 20Z" },
  { key: "youtube_url", label: "YouTube", path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.200 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.2 3L10 15Z" },
] as const;

export function SocialLinks({ settings, className = "" }: { settings: SiteSettings; className?: string }) {
  const links = NETWORKS.filter((network) => settings[network.key]);
  if (!links.length) return null;
  return (
    <ul className={`flex gap-2 ${className}`}>
      {links.map((network) => (
        <li key={network.key}>
          <a
            href={settings[network.key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`NEXT DIGITECH on ${network.label}`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-slate-400 transition hover:border-white/30 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor" aria-hidden>
              <path d={network.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
