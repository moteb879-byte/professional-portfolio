# MASTER PROMPT — Bilingual Professional Portfolio

## Objective
Build a fully working personal website for the training challenge “ابنِ موقعك المهني الأول”. It should present an industrial chemistry student with an interest in AI-assisted digital solutions, web development, and professional growth. Use the approved reference in `designs/approved-portfolio-concept.png` as visual inspiration and the content in `CONTENT_AR_EN.md` as a cautious starting point. The website must work on desktop and mobile and be ready to share after the owner verifies public content.

## 1. Inspect and plan
Read AGENTS.md, inspect the existing repository, identify the implementation path and then implement it. Use Next.js App Router, strict TypeScript, Tailwind CSS and Lucide icons. Prefer a static-export architecture: no auth, database, secrets or paid API. Provide package scripts for development, lint, typecheck, test where supported, and build. Keep changes scoped.

## 2. Design system
Use the dark navy/teal design approved in the reference. Build an original responsive logo/monogram using a configurable display name (generic monogram if not set). Use #0B1220, #14B8A6, #F1F5F9 and #F59E0B with restrained gradients, dark surfaces, subtle borders and visible focus. Use IBM Plex Sans Arabic and Inter with reliable fallbacks. Integrate subtle chemistry-inspired visual motifs via CSS/SVG. Avoid embedding the entire design board as a page, fabricated photos, and misleading project imagery. Do not display age or unsupported numerical claims from the mockup.

## 3. Pages and sections
- Home: hero with short introduction, discipline and AI interests; actual links to projects and about section. Desktop navigation and accessible mobile menu.
- About: academic background, professional interests and goals; no unverified graduation date or personal details.
- Skills: distinguish academic background, practiced tools, and areas of ongoing learning. No invented percentages or certificates.
- Projects: cards with name, purpose, description, technologies if verified, stage, and details. Include Keytempo, Shortcut Sprint, Shadow Spark, Your Work Now, VAYRO, SAWTI and Interview Coach. Use real provided screenshots only; otherwise use labeled illustrations or text-only cards. Include filtering by type with a sensible empty state, and project detail pages or accessible detail panels. Do not claim every project is deployed.
- Experience: cooperative training at SRH Labs and AI project practice, phrased conservatively. Do not publish lab results, client identifiers or confidential documents. Do not present training as completed unless confirmed.
- Contact: configured public professional links only; no fake contact submission. When none are configured, show a neutral status or omit the section CTA. Optional CV link only if a real approved file is provided.
- Footer: clear navigation and language choice; no fictitious external links.

## 4. Localization and accessibility
Arabic default with /ar and /en locales, correct language and direction at document level. Translate all UI strings, status labels, empty states and accessible names. Ensure mirrored alignment and spacing and sensible handling of Latin product names in Arabic. Switching language preserves the current page/section when possible. Provide proper keyboard focus, menu interactions, reduced motion, sufficient contrast, and no horizontal scrolling at mobile widths. Include localized title/description and meaningful metadata. Verify widths 360, 390, 768, 1024 and 1440px.

## 5. Data structure
Create typed data modules for localized profile, skills, projects, training and contact configuration. Each project record should contain id, localized title/description, category, status, verified tech tags if any, optional image and alt text, optional real demo/repository links, and optional evidence note. Missing values should not render as broken controls. Avoid real personal details unless explicitly approved for publication. Include a short editing guide in README. Do not automatically publish the site.

## 6. Testing and challenge evidence
Run available lint, type check and production build. Prefer Playwright or an equivalent browser runner where supported. Test navigation, locale switching, mobile menu, filtering, project details, missing external links, keyboard operation, responsive overflow, images and console errors. Find and fix actual issues, then rerun the relevant test. Capture real screenshots after running the app, including a desktop home page, mobile home page, projects view and English version. Record test commands and results in TEST_REPORT.md. If a tool cannot run, state the blocker; do not substitute mockups for results. If no defect is found, record that fact, and document a genuine verified improvement if made.

## 7. Deployment and handoff
Prepare a static deployment build and instructions for GitHub Pages or another static host. Handle basePath, trailing slash and assets for repository subpaths if relevant; verify the chosen configuration. Do not claim a public URL until verified; do not publish on the owner's behalf without authorization. Add README.md with setup, preview, deployment, data editing, and screenshot locations. List what is complete, what needs owner input, and what was actually tested.

## Definition of done
The app is usable, bilingual and responsive; all displayed links work or are omitted; all project claims are truthful; the actual build and available test results are documented; and the owner can configure public profile information, attach authentic screenshots, and deploy. Deliver source code, README, TEST_REPORT.md and real screenshots, not just a mockup or implementation plan.
