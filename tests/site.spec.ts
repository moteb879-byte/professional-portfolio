import { test as baseTest, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const live = "https://moteb879-byte.github.io/interview-coach/";
const languages = ["ar", "en"] as const;
const test = baseTest.extend<{ observe: void }>({
  observe: [
    async ({ page, baseURL }, use) => {
      const failures: string[] = [];
      page.on("pageerror", (e) => failures.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") failures.push(m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400) failures.push(r.status() + " " + r.url());
      });
      page.on("request", (req) => {
        if (req.url().startsWith("http") && !req.url().startsWith(baseURL!)) failures.push(req.url());
      });
      await use();
      expect(failures).toEqual([]);
    },
    { auto: true },
  ],
});
async function load(page: Page, path: string) {
  const res = await page.goto(path);
  expect(res?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page.locator("h1")).toHaveCount(1);
}

test("default Arabic export, static files and localized fallback", async ({ page, request }) => {
  await load(page, "./");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /\/ar\/$/);
  expect((await request.get("robots.txt")).ok()).toBeTruthy();
  const missing = await request.get("unknown/");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain(prefix + "/en/");
  expect(await missing.text()).toContain(prefix + "/ar/");
  for (const path of ["ar", "en", "ar/projects", "en/projects"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.url().endsWith("/" + path + "/")).toBe(true);
  }
});

for (const lang of languages) {
  const home = lang + "/";
  const catalog = home + "projects/";
  const other = lang === "ar" ? "en" : "ar";
  test(lang + " localization, SEO, navigation and contact privacy", async ({ page }) => {
    await load(page, home);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("html")).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    await expect(page).toHaveTitle(lang === "ar" ? /الكيمياء الصناعية/ : /Industrial Chemistry/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
    await expect(page.locator("head link[rel=alternate]")).toHaveCount(3);
    await expect(page.locator("head link[rel=canonical]")).toHaveAttribute("href", /^https?:\/\//);
    expect(
      new URL(await page.locator("link[rel=canonical]").evaluate((n) => (n as HTMLLinkElement).href))
        .pathname,
    ).toBe(prefix + "/" + home);
    await expect(page.locator("#skills li")).toHaveCount(6);
    await expect(page.locator("#experience li")).toHaveCount(2);
    await expect(page.locator("#contact p")).toBeVisible();
    await expect(
      page.locator('#contact a, form, a[href="#"], a[href^="mailto:"], a[href^="tel:"]'),
    ).toHaveCount(0);
    await expect(page.locator(".project-card")).toHaveCount(4);
    for (const section of ["about", "skills", "experience", "contact", "home", "projects"]) {
      const link = page.locator(`nav a[href="#${section}"]`);
      await link.click();
      await expect(page.locator("#" + section)).toBeInViewport();
      await expect(link).toHaveAttribute("aria-current", "location");
    }
    await page.locator("header .language-link").click();
    await expect(page).toHaveURL(new RegExp("/" + other + "/#projects$"));
    await expect(page.locator("#projects")).toBeInViewport();
    await page.locator("header .language-link").click();
    await expect(page).toHaveURL(new RegExp("/" + lang + "/#projects$"));
    await page.locator(".projects .text-link").click();
    await expect(page).toHaveURL(new RegExp("/" + catalog + "$"));
    await expect(page.locator(".project-card")).toHaveCount(7);
    await page.locator("nav a").nth(2).click();
    await expect(page).toHaveURL(new RegExp("/" + home + "#skills$"));
  });

  test(lang + " card details, status and only the verified live URL", async ({ page }) => {
    await load(page, catalog);
    await expect(page.locator(".badge.published")).toHaveCount(1);
    await expect(page.locator(".badge.prototype")).toHaveCount(2);
    await expect(page.locator(".badge.unverified")).toHaveCount(4);
    await expect(page.locator(".art-caption")).toHaveCount(7);
    const links = page.locator('a[href^="https:"]');
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("href", live);
    await expect(links).toHaveAttribute("rel", "noopener noreferrer");
    for (const card of await page.locator(".project-card").all()) {
      const button = card.locator("button");
      const title = await card.locator(".project-title").innerText();
      await button.focus();
      await page.keyboard.press("Enter");
      const modal = page.getByRole("dialog");
      await expect(modal).toBeVisible();
      await expect(modal.locator("h2")).toHaveText(title);
      await expect(modal.locator("button")).toBeFocused();
      const external = modal.locator('a[href^="https:"]');
      if (title === "Interview Coach") await expect(external).toHaveAttribute("href", live);
      else await expect(external).toHaveCount(0);
      await page.keyboard.press("Escape");
      await expect(modal).toHaveCount(0);
      await expect(button).toBeFocused();
    }
  });

  test(lang + " filters, empty results, refresh and language persistence", async ({ page }) => {
    await load(page, catalog);
    const statuses = page.locator("select");
    const cards = page.locator(".project-card");
    const filters = page.locator(".filters button");
    for (const [index, count] of [7, 3, 2, 1, 1].entries()) {
      await filters.nth(index).click();
      await expect(cards).toHaveCount(count);
    }
    await filters.first().click();
    for (const [value, count] of Object.entries({
      published: 1,
      completed: 0,
      development: 0,
      prototype: 2,
      unverified: 4,
    })) {
      await statuses.selectOption(value);
      await expect(cards).toHaveCount(count);
      if (!count) await expect(page.locator(".empty")).toBeVisible();
    }
    await filters.nth(3).click();
    await page.locator(".empty button").click();
    await expect(cards).toHaveCount(7);
    await filters.nth(2).click();
    await statuses.selectOption("prototype");
    await expect(cards).toHaveCount(1);
    await cards.locator("button").click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.reload();
    await expect(page.locator("dialog h2")).toContainText("SAWTI");
    await page.locator("dialog .language-link").click();
    await expect(page.locator("html")).toHaveAttribute("lang", other);
    await expect(page.locator("dialog h2")).toContainText("SAWTI");
    await page.locator("dialog button").click();
    await expect(statuses).toHaveValue("prototype");
    await expect(filters.nth(2)).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(1);
    await page.locator("header .language-link").click();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(cards).toHaveCount(1);
    await expect(statuses).toHaveValue("prototype");
  });

  test(lang + " mobile navigation, keyboard, focus and reduced motion", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await load(page, home);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const toggle = page.locator(".menu-button");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(page.locator("nav a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(page.locator("nav")).toBeHidden();
    await toggle.click();
    await page.locator("nav a").nth(3).click();
    await expect(page.locator("nav")).toBeHidden();
    await expect(page.locator("#projects")).toBeInViewport();
    await page.locator(".project-card button").first().click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator("dialog .language-link")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).toHaveCount(0);
    await toggle.click();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  for (const path of [home, catalog]) {
    test(path + " responsive reflow, resources and column counts", async ({ page }) => {
      await load(page, path);
      for (const width of [320, 360, 390, 640, 768, 960, 1024, 1200, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        const layout = await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          );
          const grid = document.querySelector(".projects .grid")!;
          return {
            width: document.documentElement.scrollWidth,
            columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
            clipped: [
              ...document.querySelectorAll(
                ".card-body, .panel, header, h1, h2, .filters, .hero-intro, .hero-actions",
              ),
            ]
              .filter((n) => n.scrollWidth > n.clientWidth + 1)
              .map((n) => n.className),
            images: [...document.images].every(
              (img) => img.complete && img.naturalWidth > 0 && img.hasAttribute("alt"),
            ),
          };
        });
        const columns = width < 640 ? 1 : width < 960 ? 2 : path === catalog && width < 1200 ? 3 : 4;
        expect(layout, path + " at " + width).toEqual({ width, columns, clipped: [], images: true });
      }
    });
  }

  test(lang + " automated accessibility on home, catalog and modal", async ({ page }) => {
    const audit = async () => {
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect
        .soft(violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]))
        .toEqual([]);
    };
    await load(page, home);
    await audit();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator(".menu-button").click();
    await audit();
    await load(page, catalog);
    await audit();
    await page.locator(".project-card button").first().click();
    await expect(page.locator("dialog")).toBeVisible();
    await audit();
  });
}

test("hero links, invalid queries, repeated opening and working external action", async ({ page }) => {
  await load(page, "./");
  await page.locator(".hero-actions .secondary").click();
  await expect(page.locator("#about")).toBeInViewport();
  await page.locator("footer a[href='#top']").click();
  await page.locator(".hero-actions .primary").click();
  await expect(page.locator("#projects")).toBeInViewport();
  await page.locator(".projects .text-link").click();
  await load(page, "en/projects/?type=unknown&status=invalid&project=nothing");
  await expect(page.locator(".project-card")).toHaveCount(7);
  await expect(page.locator("dialog")).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await page.locator(".project-card button").first().click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.locator("dialog button").click();
  }
  // Assert that the link is clickable without asking a third party for visitor data.
  const liveLink = page.locator(".project-card .live-link");
  await liveLink.click({ trial: true });
  await expect(liveLink).toHaveAttribute("href", live);
  await expect(liveLink).toHaveAttribute("target", "_blank");
  expect(
    await page.evaluate(() => {
      const images = [...document.images].filter((img) => img.complete);
      return images.every((img) => img.naturalWidth > 0);
    }),
  ).toBe(true);
});
