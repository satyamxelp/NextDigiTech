import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: "base-uri 'self'; form-action 'self' https://www.facebook.com; frame-ancestors 'none'; object-src 'none'",
  },
];

// Set by scripts/export-static.ts, which builds plain files for PHP shared hosting.
const staticExport = process.env.STATIC_EXPORT_ROOT;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Without this, Next walks up the tree and may pick another project's lockfile as the root.
  turbopack: { root: staticExport || import.meta.dirname },
  ...(staticExport
    ? // Headers come from hosting/htaccess instead.
      { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {
        // The website page already exists under its fuller name; two copies would compete in search.
        async redirects() {
          return [{ source: "/website-development", destination: "/website-development-company", permanent: true }];
        },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
