# AGENTS.md — Professional Portfolio

## Mission
Build a working, responsive bilingual personal portfolio based on the approved design reference in `designs/`. Read `MASTER_PROMPT.md` and `CONTENT_AR_EN.md` before implementation. The website is for a training assignment and must be suitable for sharing professionally.

## Technical direction
- Next.js App Router, TypeScript (strict), Tailwind CSS, lucide-react. Prefer a static export and no database, login, API keys, or paid services. Use the existing compatible project setup if present; document deviations.
- Provide Arabic and English routes with Arabic as default; proper html lang and dir at the locale root, localized metadata, consistent locale-aware internal links and logical CSS properties. Switching languages must preserve the current section/project where possible. Avoid hydration mismatches.
- Keep all portfolio content, links, project status, and optional personal information in typed centralized data modules. No fabricated credentials, scores, years of experience, links or testimonials.
- Build reusable navigation, hero, project card, skill group, experience timeline, contact section and footer components. Use CSS responsive breakpoints rather than duplicate desktop/mobile page logic.
- Use IBM Plex Sans Arabic and Inter if available; use robust fallback fonts. Verify static builds, including fonts and images without relying on unavailable network services at runtime. No unnecessary third-party scripts.

## Visual rules
- Approved concept is a visual direction, not a screenshot to embed as a website. Recreate the layout with real HTML and components.
- Palette: #0B1220 (navy), #14B8A6 (teal), #F1F5F9 (light), #F59E0B (accent). Ensure text contrast; use lighter muted text on dark backgrounds.
- Modern professional visual identity: generous spacing, clear hierarchy, restrained gradients, rounded cards, chemistry and digital technology motifs. Use responsive mobile navigation and RTL-aware icons.
- Design-board cards, numeric counters, project screenshots and age are mockup content, not evidence. Omit unsupported counts and age; never publish personal age, address, phone, university ID or other unnecessary personal data. Use an editable public display name setting; owner must approve any personal identifying information before public deployment.
- Do not use fake headshots, fabricated project screenshots or invented client logos. If actual screenshots are absent, use original abstract thumbnail illustrations labeled as illustrations, or text-based cards. Use only provided/appropriately licensed assets.

## Behavior and honesty
- No fake links, empty `#` buttons, invented GitHub repositories, invented email addresses or fake contact form submission. For missing external URLs, show a clear unavailable state or omit the action. Render contact options only when real public contact details are configured. Do not expose secrets.
- Project statuses must be editable and evidence-based. Design mockups are not completed applications. If status cannot be verified, label as prototype / status not verified as appropriate, not production-ready. Use the supplied content inventory, not the illustration's invented claims.
- No collection of personal visitor data by default. No contact form backend unless deliberately added and tested. No tracking or analytics by default.
- Keyboard navigation, visible focus, skip link, semantic landmarks, accessible menus, meaningful alt text, reduced-motion support and WCAG AA contrast targets.

## Delivery and verification
- Inspect repository first; preserve unrelated user files. Use the package as requirements, not the app itself. Implement fully, not just a plan. Keep a dependency lockfile and document commands.
- Run lint/typecheck/build and automated browser tests when available. Verify desktop and mobile layouts, RTL/LTR, navigation, switching languages, project details, missing-link behavior, contact states and console errors.
- Record actual outcomes with commands and evidence in TEST_REPORT.md; mark unavailable checks as not run. Fix genuine discovered issues, retest, and record before/after evidence. Never invent test outcomes.
- Capture actual app screenshots only after running it. Provide a clear deployment guide (including GitHub Pages base path/asset handling if selected) and public URL only if real and confirmed. Do not deploy or publish private information without owner authorization.
