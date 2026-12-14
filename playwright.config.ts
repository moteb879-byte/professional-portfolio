import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const port = Number(process.env.TEST_PORT || 4173);
const baseURL = `http://127.0.0.1:${port}${base}/`;
const systemChromium =
  process.env.CHROMIUM_PATH || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  fullyParallel: true,
  use: {
    actionTimeout: 8000,
    baseURL,
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  timeout: 45000,
  reporter: "list",
  webServer: { command: "node scripts/preview.mjs", env: { PORT: String(port) }, url: baseURL },
  projects: [
    { name: "chromium", use: { browserName: "chromium", launchOptions: { executablePath: systemChromium } } },
    ...(process.env.ALL_BROWSERS === "1"
      ? [
          {
            name: "firefox",
            grepInvert: /automated accessibility/,
            use: { browserName: "firefox" as const },
          },
          { name: "webkit", grepInvert: /automated accessibility/, use: { browserName: "webkit" as const } },
        ]
      : []),
  ],
});
