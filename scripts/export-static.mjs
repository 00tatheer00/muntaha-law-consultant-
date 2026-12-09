#!/usr/bin/env node
/**
 * Builds a copy of the site that runs on plain file hosting (Hostinger shared hosting, cPanel, any Apache host):
 * unzip it into public_html and it works, no Node.js needed.
 *
 *   npm run export:static            (site URL defaults to https://www.muntahalc.com)
 *   SITE_URL=https://example.com npm run export:static
 *
 * Output: hostinger/  (folder)  and  muntaha-website-hostinger.zip
 *
 * How: a normal production build with STATIC_SITE=1 (WhatsApp contact form, unoptimised images) is started
 * locally, every page and file it serves is saved, and an .htaccess gives clean URLs on Apache.
 */
import { spawn, execFileSync } from "node:child_process";
import { cp, mkdir, rm, writeFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const outDir = join(root, "hostinger");
const zipPath = join(root, "muntaha-website-hostinger.zip");
const siteUrl = (process.env.SITE_URL ?? "https://www.muntahalc.com").replace(/\/$/, "");
const port = Number(process.env.EXPORT_PORT ?? 3917);
const base = `http://127.0.0.1:${port}`;
const env = { ...process.env, STATIC_SITE: "1", NEXT_PUBLIC_SITE_URL: siteUrl, NEXT_TELEMETRY_DISABLED: "1" };
const nextBin = join(root, "node_modules/next/dist/bin/next");

const run = (args) =>
  new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [nextBin, ...args], { env, stdio: "inherit" });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`next ${args.join(" ")} exited with ${code}`))));
  });

console.log(`\n▶ Building static site for ${siteUrl}\n`);
await run(["build"]);

console.log("\n▶ Starting the build locally to capture it");
const server = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], { env, stdio: "ignore" });
const stop = () => server.kill("SIGTERM");
process.on("exit", stop);

for (let i = 0; ; i++) {
  try {
    if ((await fetch(base + "/robots.txt")).ok) break;
  } catch {}
  if (i > 60) throw new Error("Server did not start");
  await new Promise((r) => setTimeout(r, 500));
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const save = async (relPath, data) => {
  const file = join(outDir, relPath);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
};

const pageFile = (path) => (path === "/" ? "index.html" : `${path.replace(/^\//, "").replace(/\/$/, "")}.html`);
const assetFile = (path) => decodeURIComponent(path.split("?")[0].replace(/^\//, ""));

const pages = new Set(["/"]);
const queue = ["/"];
const assets = new Set(["/robots.txt", "/sitemap.xml"]);
const failures = [];

const toLocalPath = (ref) => {
  let u = ref.replace(/&amp;/g, "&");
  if (u.startsWith(siteUrl)) u = u.slice(siteUrl.length) || "/";
  if (!u.startsWith("/") || u.startsWith("//")) return null;
  return u.split("#")[0];
};

// Pages listed in the sitemap.
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = toLocalPath(loc);
  if (p && !pages.has(p)) {
    pages.add(p);
    queue.push(p);
  }
}

while (queue.length) {
  const path = queue.shift();
  const res = await fetch(base + path, { redirect: "manual" });
  if (!res.ok) {
    failures.push(`${res.status} ${path}`);
    continue;
  }
  const html = await res.text();
  await save(pageFile(path), html);
  process.stdout.write(`  page  ${path}\n`);

  const refs = [
    ...[...html.matchAll(/(?:href|src|content)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/srcSet="([^"]+)"|srcset="([^"]+)"/gi)].flatMap((m) => (m[1] ?? m[2]).split(",").map((s) => s.trim().split(/\s+/)[0])),
  ];
  for (const ref of refs) {
    const p = toLocalPath(ref);
    if (!p) continue;
    const clean = p.split("?")[0];
    const isPage = !/\.[a-z0-9]+$/i.test(clean) && !clean.startsWith("/_next/") && !clean.endsWith("opengraph-image");
    if (isPage) {
      if (!pages.has(clean)) {
        pages.add(clean);
        queue.push(clean);
      }
    } else if (!clean.startsWith("/_next/static/")) {
      assets.add(p);
    }
  }
}

for (const a of assets) {
  const res = await fetch(base + a);
  if (!res.ok) {
    failures.push(`${res.status} ${a}`);
    continue;
  }
  await save(assetFile(a), Buffer.from(await res.arrayBuffer()));
  process.stdout.write(`  file  ${a.split("?")[0]}\n`);
}

// Error page.
const notFound = await fetch(base + "/this-page-does-not-exist-404");
await save("404.html", await notFound.text());

// Build output (JS, CSS, fonts) and everything in /public.
await cp(join(root, ".next/static"), join(outDir, "_next/static"), { recursive: true });
await cp(join(root, "public"), outDir, { recursive: true });

await save(
  ".htaccess",
  `# Muntaha Law Consultants — static site on Apache (Hostinger shared hosting)
Options -MultiViews -Indexes
DirectorySlash Off
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Old site addresses
  RewriteRule ^practice/(.+?)/?$ /practice-areas/$1 [R=301,L]

  # Drop trailing slashes: /about/ -> /about
  RewriteCond %{REQUEST_URI} !^/$
  RewriteRule ^(.+)/$ /$1 [R=301,L]

  # Clean URLs: /about -> about.html
  RewriteCond %{DOCUMENT_ROOT}/$1.html -f
  RewriteRule ^(.+?)$ /$1.html [L]
</IfModule>

# Link-preview images (WhatsApp, Facebook) have no file extension
<FilesMatch "^opengraph-image$">
  ForceType image/jpeg
</FilesMatch>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript image/svg+xml application/xml text/plain
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2?|png|jpe?g|svg|webp|ico)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
`,
);

stop();

if (failures.length) {
  console.error("\n✖ Some URLs failed:\n  " + failures.join("\n  "));
  process.exit(1);
}

await rm(zipPath, { force: true });
const entries = await readdir(outDir);
execFileSync("zip", ["-qr", zipPath, ...entries], { cwd: outDir });
console.log(`\n✔ ${pages.size} pages exported to hostinger/ and ${zipPath.replace(root + "/", "")}\n`);
if (!existsSync(zipPath)) process.exit(1);
