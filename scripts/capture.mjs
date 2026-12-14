import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";

const site = "http://localhost:" + (process.env.PORT || 3000) + (process.env.NEXT_PUBLIC_BASE_PATH || "");
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
await mkdir("screenshots", { recursive: true });
try {
  for (const lang of ["ar", "en"]) {
    for (const mobile of [false, true]) {
      const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 };
      const page = await browser.newPage({
        viewport,
        reducedMotion: "reduce",
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      const device = mobile ? "mobile" : "desktop";
      const capture = async (name, fullPage) => {
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          );
        });
        await page.screenshot({
          path: `screenshots/${lang}-${device}-${name}.png`,
          fullPage,
          animations: "disabled",
          scale: "css",
        });
      };
      await page.goto(site + "/" + lang + "/", { waitUntil: "networkidle" });
      await capture("home", false);
      await capture("full", true);
      await page.goto(site + "/" + lang + "/projects/", { waitUntil: "networkidle" });
      await capture("projects", true);
      await page.locator(".project-card button").first().click();
      await page.locator("dialog[open]").waitFor();
      await page.mouse.move(1, 1);
      await capture("interview-coach", false);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
