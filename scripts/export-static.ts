/*
 * Builds the public website as plain files for PHP shared hosting (no Node.js on the server).
 *
 *   SITE_URL=https://yourdomain.com pnpm export:static
 *
 * No database is used: page content is in src/content, and your email and WhatsApp settings are in hosting/config.php.
 */
import "./env";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { DEFAULT_CASE_STUDIES } from "../src/content/defaults";

const root = resolve(import.meta.dirname, "..");
const stage = resolve(root, ".data/static-build");
const output = resolve(root, "hosting-upload");
const zip = resolve(root, "next-digitech-upload.zip");

const siteUrl = (process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
if (!siteUrl) throw new Error("Set SITE_URL, for example SITE_URL=https://yourdomain.com");
const isLocal = /\/\/(localhost|127\.0\.0\.1)/.test(siteUrl);

// The one public setting the pages need. Passwords and keys stay on the server and are never read here.
const config = resolve(root, "hosting/config.php");
const whatsapp = existsSync(config)
  ? execFileSync("php", ["-r", 'echo (require $argv[1])["site_whatsapp"] ?? "";', "--", config]).toString().trim()
  : "";
if (whatsapp && !/^\+\d{8,15}$/.test(whatsapp)) {
  throw new Error("site_whatsapp in hosting/config.php must be + and country code with digits only, for example +919876543210");
}

rmSync(stage, { recursive: true, force: true });
for (const item of ["src", "public", "next.config.ts", "tsconfig.json", "postcss.config.mjs", "package.json"]) {
  if (existsSync(resolve(root, item))) cpSync(resolve(root, item), resolve(stage, item), { recursive: true });
}

// These need a Node server, so they are not part of the shared-hosting build.
for (const item of ["src/app/admin", "src/app/api", "src/proxy.ts", "src/instrumentation.ts"]) {
  rmSync(resolve(stage, item), { recursive: true, force: true });
}

if (!DEFAULT_CASE_STUDIES.some((study) => !study.is_demo)) {
  rmSync(resolve(stage, "src/app/(site)/case-studies/[slug]"), { recursive: true, force: true });
}

const patch = (file: string, from: string | RegExp, to: string) => {
  const path = resolve(stage, file);
  writeFileSync(path, readFileSync(path, "utf8").replace(from, to));
};
// Pages are written once, at build time.
for (const file of ["src/app/(site)/layout.tsx", "src/app/sitemap.ts"]) {
  patch(file, /export const revalidate = \d+;/, 'export const dynamic = "force-static";');
}
patch("src/app/robots.ts", "export default", 'export const dynamic = "force-static";\n\nexport default');
patch("src/app/opengraph-image.tsx", "export const alt", 'export const dynamic = "force-static";\nexport const alt');
// The staging folder is git-ignored, so tell Tailwind to read it anyway.
patch("src/app/globals.css", /(@import "tailwindcss";)/, '$1\n@source "../";');
// Match the trailing slashes used by the files.
patch("src/app/sitemap.ts", /url: `\$\{siteUrl\}\$\{path\}`/, "url: `${siteUrl}${path}/`");
patch("src/app/sitemap.ts", "url: `${siteUrl}/blog/${post.slug}`", "url: `${siteUrl}/blog/${post.slug}/`");

execFileSync(resolve(root, "node_modules/.bin/next"), ["build", stage], {
  cwd: stage,
  stdio: "inherit",
  env: {
    ...process.env,
    NODE_ENV: "production",
    STATIC_EXPORT_ROOT: root,
    NEXT_PUBLIC_SITE_URL: siteUrl,
    DATABASE_URL: "",
    NEXT_PUBLIC_WHATSAPP_NUMBER: whatsapp,
    NEXT_PUBLIC_CONTACT_ENDPOINT: "/contact.php",
  },
});

rmSync(output, { recursive: true, force: true });
cpSync(resolve(stage, "out"), output, { recursive: true });
for (const file of ["contact.php", "whatsapp-bot.php", "lib.php", "config.sample.php"]) {
  cpSync(resolve(root, "hosting", file), resolve(output, file));
}
cpSync(resolve(root, "hosting/htaccess"), resolve(output, ".htaccess"));
// Your private settings, if you made them. The .htaccess file blocks visitors from reading it.
if (existsSync(resolve(root, "hosting/config.php"))) cpSync(resolve(root, "hosting/config.php"), resolve(output, "config.php"));
rmSync(stage, { recursive: true, force: true });

rmSync(zip, { force: true });
execFileSync("zip", ["-qr", zip, "."], { cwd: output });

console.log(`\nDone. Upload the contents of hosting-upload/ (or unzip ${zip}) into public_html.`);
if (!whatsapp) console.warn("Note: no site_whatsapp in hosting/config.php, so the chat sends people to the contact form.");
if (isLocal) console.warn(`WARNING: built for ${siteUrl}. Set SITE_URL to your real domain before uploading.`);
