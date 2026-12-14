import { writeFile } from "node:fs/promises";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = process.env.SITE_ORIGIN?.replace(/\/$/, "");
if (origin && (new URL(origin).origin !== origin || !origin.startsWith("https://"))) {
  throw new Error("SITE_ORIGIN must be an HTTPS origin with no repository path");
}
await writeFile("out/.nojekyll", "");
await writeFile(
  "out/robots.txt",
  "User-agent: *\nAllow: /\n" + (origin ? `Sitemap: ${origin}${base}/sitemap.xml\n` : ""),
);
if (origin) {
  const urls = ["ar/", "en/", "ar/projects/", "en/projects/"];
  await writeFile(
    "out/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${origin}${base}/${path}</loc></url>`).join("\n")}
</urlset>\n`,
  );
}
const missing = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>الصفحة غير موجودة | Page not found</title>
<style>body{background:#0b1220;color:#f1f5f9;display:grid;place-content:center;min-height:95vh;text-align:center;font:1.2rem/1.7 system-ui}a{color:#54e7d5;padding:.8em}a:focus-visible{outline:solid #f59e0b}h1{color:#14b8a6;font-size:4rem;margin:0}</style></head>
<body><main><img src="${base}/mark.svg" width="65" alt=""><h1>404</h1><p>الصفحة غير موجودة<br><span lang="en">Page not found</span></p>
<a href="${base}/ar/">الرئيسية</a><a lang="en" href="${base}/en/">Home</a></main></body></html>`;
await writeFile("out/404.html", missing);
