# الملف المهني | Professional portfolio

A static Arabic and English portfolio for an Industrial Chemistry student. The site opens in Arabic. Both language versions include a profile, learning and training experience, featured projects, the full project catalog and a contact section.

**Local preview** — From the repository root, run `npm ci`, `npm run build` and `npm run preview` using Node.js 22.13 or newer. Open [the local preview](http://localhost:3000/). Stop it with Ctrl+C.

## دليل عربي مختصر

- للمعاينة، شغّل `npm ci` ثم `npm run build` ثم `npm run preview` من مجلد المشروع وافتح [المعاينة المحلية](http://localhost:3000/).
- للتعديل، ثبّت الحزم بالأمر `npm ci` ثم شغّل `npm run dev`. استخدم `npm run build` بعد كل تعديل لتحديث مجلد `out/`.
- تظهر الصفحة العربية على المسارين `/` و`/ar/` والإنجليزية على `/en/`. تعرض صفحة «جميع المشاريع» خيارات التصفية حسب النوع والحالة. يحافظ تبديل اللغة على الفلاتر والمشروع المفتوح.
- راجع بيانات الملف الشخصي والتدريب في `data/profile.ts`، والمشاريع في `data/projects.ts`. لا تضف اسمًا أو رابطًا أو سيرة ذاتية إلا بعد الموافقة على نشرها.
- «مدرب المقابلات» هو المشروع الوحيد الذي يتضمن رابطًا مباشرًا مؤكدًا. «صوتي» وVAYRO نموذجان أوليان، وبقية المشاريع في انتظار تأكيد حالتها.
- يمكن نشر الموقع مجانًا من مستودع عام عبر GitHub Pages. اختر GitHub Actions مصدرًا للنشر، ثم شغّل سير العمل اليدوي الموضّح أدناه. يضبط مسار المستودع تلقائيًا.

## Files and navigation

`AGENTS.md` and `MASTER_PROMPT.md` preserve the original requirements. The private design board and working notes stay outside this repository. The bilingual records in `data/` contain the current public content.

| Path | Purpose |
| --- | --- |
| `out/` | Generated static export for the configured path, including `.nojekyll`, `_next/`, fonts, WebP assets, robots rules and a bilingual 404 page |
| `app/` | App Router entry points and Tailwind CSS theme |
| `components/` | Shared navigation, locale switch, hero, gallery, modal dialog and profile sections |
| `data/` | Typed bilingual content, links and project records |
| `public/` | Generic SVG mark, illustrative artwork and font licenses |
| `lib/` | Locale validation and base-path handling |
| `scripts/` | Export finalization, local static server and screenshot capture |
| `tests/` | Playwright browser checks and axe accessibility audits |
| `screenshots/` | Real Chromium captures named by language, viewport and view |
| `TEST_REPORT.md` and `CHANGELOG.md` | Verification evidence, corrections and release notes |

The home routes are `/`, `/ar/` and `/en/`. The catalogs are `/ar/projects/` and `/en/projects/`. The locale controls the document's language and reading direction. Native anchors identify home sections. The catalog stores type, status and open project in the URL, so links can be reloaded and translated. A native dialog keeps keyboard focus inside while open. Escape and the close control return focus to the card.

## Build and test

The project uses Next.js App Router, React, strict TypeScript, Tailwind CSS 4, Lucide and locally bundled IBM Plex Sans Arabic and Inter. Node.js 24 and npm 11 were used for verification. The lockfile pins the dependency graph.

```sh
npm ci
npm run dev
```

Stop development before building. Use an HTTP server to preview the exported site. The Next.js runtime is unnecessary on the host.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The default preview port is 3000. Change it with `PORT`. Run the following tests after a build. Playwright starts its own static server on port 4173, which you can change with `TEST_PORT`.

```sh
npx playwright install chromium
npm test
```

For the optional three-engine run, install Playwright's browsers and their OS dependencies. The following commands use a POSIX shell.

```sh
npx playwright install --with-deps chromium firefox webkit
ALL_BROWSERS=1 npm test
```

The configuration prefers `CHROMIUM_PATH` or an installed `/usr/bin/chromium`, then Playwright's binary. `npm run check` runs lint, type generation, strict type checking, export and tests. With the preview running in a separate terminal, `npm run screenshots` refreshes the PNGs. Home and catalog captures include the complete scrollable page. The dialog and home viewport shots show the page as a visitor sees it on first load or after opening Interview Coach.

## Edit public content

1. Update Arabic and English together using `t(arabic, english)` in the data files. The default uses the academic role, a generic mark and a neutral contact message. Add an approved bilingual `displayName` to `profile` only if desired. Review the greeting and lead after editing.
2. Populate `profile.contacts` only with approved public addresses. Each entry has a bilingual `label` and an `href` using HTTPS, mailto or a root-relative PDF path. Place any reviewed CV under `public/`. Remove private identifiers and document metadata before making the file public.
3. In `data/projects.ts`, keep IDs stable. Set `featured` for home cards. Provide a real `demo` or `repository` only after verification. Enter technology names only with supporting evidence. Empty optional fields produce no actions.
4. To replace an illustration with an authentic screenshot, place an optimized, redacted image under `public/images/` and set the record's `image` to an object with `path`, bilingual `alt` and `illustration: false`. The current artwork is AI-generated for visual context. The industrial scene depicts no identified facility. Card illustrations are labeled in each language.
5. Rebuild and recheck both languages. The browser assertions intentionally check the current inventory, links and status counts. Update those expectations alongside approved changes.

| Status | Use when |
| --- | --- |
| Published | A working public release has been confirmed. |
| Completed | Completion has been confirmed without a verified public release. |
| Prototype | The evidence supports a design or prototype. |
| In development | Work on implementation is confirmed to be active. |
| Status unverified | The build or current implementation stage is unclear. |

No finished training, proficiency scores, years of experience or project-specific stack are claimed. The website contains no analytics, contact submission, database, external font requests or paid services.

## GitHub Pages

The default local build assumes the site is mounted at the host root. The workflow can deploy the existing static files or create a new export for the configured Pages path. Only the contents of `out/` belong in the published site.

### Manual deployment

1. Review the public content and all files that would be visible in a public repository. Keep the original private brief and design board outside the repository.
2. Once approved, put the project files, including the hidden `.github/` directory, at the root of a public GitHub repository. Generated `out/` is ignored by Git because the workflow rebuilds it.
3. Under **Settings → Pages**, select **GitHub Actions** as the source. On the default branch, open **Actions → Publish approved portfolio to GitHub Pages → Run workflow**.
4. To reuse the existing static release, check **Deploy the reviewed pages-export branch without compiling the project**. This publishes the files on `pages-export` as they are. Leave it unchecked for an intentional new export from source. The workflow checks the sitemap against the configured Pages address before uploading the artifact.
5. Check the resulting Pages URL, both languages, catalog reloads, direct links and the fallback page. The verification job opens the deployed URL on desktop and mobile viewports using Chromium. Its logs report checks against the public site separately from the local results in `TEST_REPORT.md`.

### Local rehearsal for a repository path

Use the exact repository path with a leading slash and no trailing slash. The path below is a local test mount. For a root site, omit both variables or clear the path.

```sh
export NEXT_PUBLIC_BASE_PATH=/portfolio-check
npm run build
npm test
npm run preview
```

Visit [the local subpath](http://localhost:3000/portfolio-check/). Keep the same path setting for the build, tests and preview. For a real deployment, also set `SITE_ORIGIN` to the confirmed HTTPS origin, excluding any path. The export then includes absolute canonical, alternate-language and Open Graph URLs in the initial HTML, plus a sitemap. Without a known hostname the portable build derives canonical and language URLs in the browser and omits host-specific sitemap and social image URLs. The Arabic root alias canonicalizes to `/ar/`.

To restore the portable root build in a POSIX shell, run `unset NEXT_PUBLIC_BASE_PATH SITE_ORIGIN` followed by `npm run build`. Keep `.nojekyll` and the complete `_next/` directory when copying a build. No server-side redirects, rewrites or API routes are required.
