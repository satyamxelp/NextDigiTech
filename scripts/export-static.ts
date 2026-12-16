/*
 * Builds the public website as plain files for PHP shared hosting (no Node.js on the server).
 *
 *   SITE_URL=https://yourdomain.com pnpm export:static
 *
 * Content is read from your local database while building, so edit in the local admin, then export and upload again.
 */
import "./env";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const stage = resolve(root, ".data/static-build");
const output = resolve(root, "hosting-upload");
const zip = resolve(root, "next-digitech-upload.zip");

const siteUrl = (process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
if (!siteUrl) throw new Error("Set SITE_URL, for example SITE_URL=https://yourdomain.com");
const isLocal = /\/\/(localhost|127\.0\.0\.1)/.test(siteUrl);

rmSync(stage, { recursive: true, force: true });
for (const item of ["src", "public", "next.config.ts", "tsconfig.json", "postcss.config.mjs", "package.json"]) {
  if (existsSync(resolve(root, item))) cpSync(resolve(root, item), resolve(stage, item), { recursive: true });
}

// These need a Node server, so they are not part of the shared-hosting build.
for (const item of ["src/app/admin", "src/app/api", "src/proxy.ts"]) {
  rmSync(resolve(stage, item), { recursive: true, force: true });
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
if (isLocal) console.warn(`WARNING: built for ${siteUrl}. Set SITE_URL to your real domain before uploading.`);
