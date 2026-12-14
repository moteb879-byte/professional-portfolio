# Verification report

**13 December 2026 · Version 1.0.0**

The final static export passed **60 browser test executions** with zero failures. This counts repeated cases across browsers and mount paths. This report records the pre-deployment test run.

## Test environment

- Debian 13, Node.js 24.22.3, npm 11.19.1
- Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3 in strict mode and Tailwind CSS 4.3.5
- Playwright 1.66.0, Chromium 156.0.8078.79, Firefox 162.0 and WebKit 27.2
- axe-core 4.14.1 and Lighthouse 13.8.0
- Headless browsers loaded the production HTML, JavaScript, images and fonts over local HTTP. Tests did not run against the Next.js development server.

## Results

| Check | Result | Scope |
| --- | --- | --- |
| Clean install | Passed | `npm ci` from the lockfile in a second directory |
| Dependency audit | Passed | `npm audit --audit-level=low` reported zero known vulnerabilities on the test date |
| Lint | Passed | `npm run lint`, with a zero-warning threshold |
| Types | Passed | `npm run typecheck` generated Next.js route types and ran `tsc --noEmit` |
| Export | Passed | `npm run build` at the root and with a repository prefix |
| Root Chromium | 16 passed | Functional checks, responsive layout and axe audits |
| Root Firefox | 14 passed | Functional checks and responsive layout |
| Root WebKit | 14 passed | Functional checks and responsive layout |
| Subpath Chromium | 16 passed | Clean rebuild at `/portfolio-check/`, including axe audits |
| Static inspection | Passed | Home, both language routes, both catalogs and 404 in each build |
| Screenshot capture | Passed | `npm run screenshots` produced 16 PNG files from the running root build |
| Pages workflow | YAML parsed | Manual deployment was not run |

The clean installation issued an upstream support warning for ESLint 9.39.5. Linting completed successfully. The lockfile keeps this version for compatibility with the current lint configuration.

### Reproduce

Use the installation and browser setup steps in [README.md](README.md). The final root suite ran in these groups.

```sh
npm run lint
npm run typecheck
npm run build
ALL_BROWSERS=1 npm test -- --project=chromium --project=webkit
ALL_BROWSERS=1 npm test -- --project=firefox --workers=1
```

For the separate repository build, the test used a reserved, non-routable origin to validate absolute metadata. This hostname appears only in test instructions and was never used as a project link. The test origin is separate from the public deployment configuration.

```sh
npm ci
export SITE_ORIGIN=https://portfolio.invalid
export NEXT_PUBLIC_BASE_PATH=/portfolio-check
npm run lint
npm run typecheck
npm run build
npm test
```

The test runner used alternate local ports when preview servers ran concurrently. The Firefox process initially failed to create a page under the restricted filesystem. It passed using the permitted local runner. WebKit required additional shared libraries in the test environment. Neither adjustment affects the deployed files.

## Functional and content checks

- Checked the Arabic default, document language, RTL and LTR direction, localized titles, descriptions, Open Graph titles, canonical paths and alternate languages. Both catalogs use their own metadata.
- Used all home navigation links, hero actions, back-to-top navigation, the mobile menu, the catalog route, anchor-preserving language changes and trailing-slash redirects. Checked invalid and empty filter states.
- Exercised all seven detail dialogs in each language, Escape, focus return, close and reopen, keyboard entry, skip links and reduced motion. Repeated a language change with category, status and project selected, including a page reload.
- Verified that the only external project action is [Interview Coach](https://moteb879-byte.github.io/interview-coach/). A separate HTTP GET with redirects enabled returned **200** and an HTML title identifying Interview Coach in English and Arabic. The page showed interview practice, a question bank and progress review. No personal information was submitted. The browser suite checked the link target and clickability locally.
- Verified 1 published project, 2 prototypes and 4 unverified projects. Completed and In development produce localized empty results. Checked that there was no fabricated contact action, form, telephone, email, CV, repository or unrelated project URL.
- Parsed the six exported HTML entry points in each build, checked anchor destinations and local asset paths, and searched for private identifiers from the mockup. Reviewed the approved text against the visible profile and status labels. No original input documents or design board are included in the site.
- Checked for page exceptions, console errors, HTTP error responses and automatic requests outside the current mount during the browser cases. The intentional 404 check used a separate HTTP request.
- Confirmed that the subpath export included the expected repository prefixes, static absolute canonical and alternate links, a four-entry sitemap, robots rules, `.nojekyll` and bilingual fallback navigation.

## Responsive and accessibility checks

The viewport sweep used **320, 360, 390, 640, 768, 960, 1024, 1200, 1440 and 1920 CSS pixels** for each locale's home and catalog. It checked document width, clipping in main text and control containers, expected grid columns, successful image decoding and alt attributes. Rendered desktop and phone captures were visually reviewed alongside the reference. Mobile screenshots used a 390 × 844 CSS-pixel viewport. Desktop screenshots used 1440 × 1000. Full-page captures extend beyond those heights.

Each Chromium run used axe on the home, open mobile menu, catalog and open project dialog in both languages. The final scans reported zero violations for the selected WCAG 2.0 A/AA, 2.1 A/AA and 2.2 AA rules. Keyboard tests covered visible, operable navigation and dialog focus. Additional sRGB checks gave 7.06 to 1 for the active navigation text against the darker teal stop, 7.78 to 1 for primary action text against its darker stop, and at least 8.23 to 1 for the three displayed badge color pairs.

These are automated checks and visual reviews. A human screen-reader evaluation, physical-device testing and formal WCAG certification were outside this run.

## Local mobile Lighthouse results

One simulated mobile audit per route used Lighthouse 13.8.0 via its Node API and the local static preview on port 3000. The scores are out of 100. LCP is largest contentful paint. CLS is cumulative layout shift.

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/ar/` | 97 | 100 | 100 | 100 | 2.5 s | 0 |
| `/en/` | 98 | 100 | 100 | 100 | 2.5 s | 0 |
| `/ar/projects/` | 100 | 100 | 100 | 100 | 1.4 s | 0 |
| `/en/projects/` | 100 | 100 | 100 | 100 | 1.4 s | 0 |

These figures describe the local lab runs. Public network, caching and device performance may differ.

## Defects and retests

| Initial observation | Change and verification |
| --- | --- |
| Strict route validation rejected a layout that assumed all incoming language strings were already supported. | Accepted a string at the framework boundary, validated it and narrowed to the two allowed locales. Both builds and type checks passed. |
| At 1440px a two-column Tailwind rule overrode the intended four columns. | Used consistent breakpoint units and added browser assertions for the expected column count. Checked desktop and mobile screenshots after rebuilding. |
| The industrial photograph met the last line of the mobile introduction. | Adjusted image positioning, the top fade and spacing. Rechecked Arabic and English phone captures. |
| A test tried to click a heading covered by the full-card action. | Corrected the test to activate the real details button. Keyboard and click cases passed. |
| Axe reported accessible names that omitted visible language or brand text. | Included the displayed text in both accessible names and reran all audited states. |
| A rapid translation could lose the selected section as the header received focus. | Prioritized explicit URL fragments over the scroll-derived section. Both translation directions passed in all three engines. |
| The initial Arabic Lighthouse run flagged relative canonical and language links and measured 3.4 s LCP. | Added absolute metadata from the configured deployment origin or the browser origin, and supplied an optimized mobile image. Arabic SEO rose from 85 to 100 and the final local LCP measured 2.5 s. |

## Evidence

- [Chromium and WebKit results](verification/root-chromium-webkit.txt)
- [Firefox results](verification/root-firefox.txt)
- [Repository subpath results](verification/subpath-chromium.txt)
- [Lighthouse measurements](verification/lighthouse-summary.json)
- [Screenshot directory](screenshots/)

These results cover the local exports. Check the separate verification job in the GitHub Pages workflow for the status of a particular public deployment.
