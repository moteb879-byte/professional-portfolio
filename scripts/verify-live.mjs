// Read-only checks for a GitHub Pages deployment or a local static rehearsal.
import { strict as assert } from "node:assert";
import { chromium } from "@playwright/test";

const root = new URL(process.env.PAGES_URL);
assert(
  root.protocol === "https:" || ["localhost", "127.0.0.1"].includes(root.hostname),
  "Use the HTTPS Pages URL or a local rehearsal server",
);
if (!root.pathname.endsWith("/")) root.pathname += "/";
const url = (path) => new URL(path, root).href;
const interview = "https://moteb879-byte.github.io/interview-coach/";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

async function assets(page) {
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map(async (img) => {
        img.loading = "eager";
        await img.decode();
        if (!img.naturalWidth) throw new Error("Invalid image " + img.currentSrc);
      }),
    );
    if (document.documentElement.scrollWidth > innerWidth) throw new Error("Horizontal overflow");
    return [...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family);
  });
  assert(fonts.length > 0, "Web fonts did not load");
}

async function verify(width, height) {
  const mobile = width < 600;
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: "reduce",
  });
  const failures = [];
  const fontFiles = new Set();
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(message.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400) failures.push(res.status() + " " + res.url());
    if (res.ok() && res.request().resourceType() === "font") fontFiles.add(res.url());
  });
  const visit = async (path) => {
    const res = await page.goto(url(path), { waitUntil: "networkidle" });
    assert.equal(res?.status(), 200, path);
    assert.equal(new URL(page.url()).pathname, new URL(url(path)).pathname);
  };
  await visit("");
  assert.equal(await page.locator("html").getAttribute("lang"), "ar");
  for (const lang of ["ar", "en"]) {
    await visit(lang + "/");
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    assert.equal(await page.locator("html").getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
    await assets(page);
    if (mobile) await page.locator(".menu-button").click();
    await page.locator('nav a[href="#projects"]').click();
    await page.waitForURL(url(lang + "/#projects"));
    const other = lang === "ar" ? "en" : "ar";
    await page.locator("header .language-link").click();
    await page.waitForURL(url(other + "/#projects"), { waitUntil: "networkidle" });
    await page.locator(".projects .text-link").click();
    await page.waitForURL(url(other + "/projects/"), { waitUntil: "networkidle" });
    await page.reload({ waitUntil: "networkidle" });
    await assets(page);
    assert.equal(await page.locator(".project-card").count(), 7);
    assert.deepEqual(
      await page.locator(".project-card .live-link").evaluateAll((links) => links.map((link) => link.href)),
      [interview],
    );
    await page.locator("select").selectOption("published");
    await page.locator(".project-card button").click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor();
    assert.equal(await dialog.locator(".live-link").getAttribute("href"), interview);
    await dialog.locator("button").click();
    await dialog.waitFor({ state: "detached" });
    console.log(width, lang, "home, navigation, language switch,", other, "catalog and project link OK");
  }
  assert(
    [...fontFiles].some((s) => /plex.*arabic/i.test(s)),
    "Missing IBM Plex Sans Arabic",
  );
  assert(
    [...fontFiles].some((s) => /inter/i.test(s)),
    "Missing Inter",
  );
  assert.deepEqual(failures, []);
  console.log(width, "images decoded, no overflow or browser errors,", fontFiles.size, "font files loaded");
  await page.close();
}

try {
  console.log("Testing", root.href);
  await verify(1440, 900);
  await verify(390, 844);
  const response = await fetch(interview, { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<title>[^<]*Interview Coach/i);
  console.log("Interview Coach returned HTTP 200 and the expected title");
} finally {
  await browser.close();
}
