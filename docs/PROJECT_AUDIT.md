# Portfolio audit

## Content review

- Identity, contact details, education, academic results, experience, and core skills were checked against `Mohith_Dharshan_Resume.pdf`; current role and recent activity were checked against Mohith's LinkedIn profile on 14 December 2026.
- On 25 December 2026, SEO titles, meta descriptions, Open Graph/Twitter cards, JSON-LD `Person`/`ProfilePage` schema (including `affiliation` for entity disambiguation), hero/about/contact copy, data-engineering quotes, and the regenerated one-page résumé PDF were aligned to **AI & ML Enthusiast · Full-Stack Developer · Data-Driven Systems**.
- GitHub Actions CI (`.github/workflows/validate.yml`), PR/issue templates, and `CONTRIBUTING.md` were added to support clean pull-request reviews and honest collaboration.
- On 26 December 2026, upgraded the brand icon/favicon suite to the real-time WebGL 3D **Fusion Obsidian Gyro M** (with root `/favicon.ico` and full-bleed `assets/gyro-m-*.png` icons) and fixed `body { overflow-x: clip; }` so the frosted sticky header remains pinned across desktop and mobile viewports without breaking existing sections or anchor scroll margins.
- On 1 January 2027, enabled GitHub anonymized private contribution counts (`show_private_contribution_count: true`, zero private repo names or code exposed) and synced the portfolio with **1,036 contributions in 2026**, **38-day current & longest streak**, **120 active coding days**, and the daily auto-updated `heatmap-live.svg` panel inside `#repositories`.
- On 30 December 2026 (final pass), replaced legacy résumés (`Mohith_Dharshan_Resume.pdf`, `Mohith_Dharshan_Resume_Original.pdf`, `scripts/build-resume.py`, `output/`) with the **4 general one-page role-tailored PDFs** from `C:\Projects\resume-genepowerx` under `assets/resumes/` (`Mohith_Dharshan_J_Resume.pdf`, `Mohith_Dharshan_J_AI_ML_Resume.pdf`, `Mohith_Dharshan_J_Data_Analyst_Resume.pdf`, `Mohith_Dharshan_J_AI_Cloud_Resume.pdf`; company-specific draft PDFs excluded from public hosting). Added the **Live Deployments (`#deployments`)** showcase with all **16 HTTP-200 verified live URLs** (15 Vercel + 1 GitHub Pages; dead `404` and gated `401` aliases excluded), added **On-Duty Portal (EEC CSE)** and **NoDue Clearance Portal** (marked private repo, no broken source link), added live URL for **Layer** (`https://ai-layer-seven.vercel.app`) plus secondary links for **Medipath** (all 4 portals), **VOE Signal Studio**, and **Urban Furniture API** (`/api/health`), and refreshed `js/projects.js`, hero stats (`35 / 13 / 16 / 8.85`), capability board, `README.md`, and `scripts/validate-site.mjs`.
- On 30 December 2026 (earlier pass), synced verified updates from GitHub and LinkedIn: added **Best Student Builder Nominee — Sapiensawards (Dec 2026)** to Highlights and JSON-LD `Person.award`, linked the **Dec 23, 2026 portfolio launch post** (`urn:li:activity:7541220768140025856`), updated **Pull Shark / YOLO** badges (unlocked Dec 24), updated **`LEAKX-Mobile-app`** with the Dec 24 3D Smart Cylinder Stand & R-Theta-Z simulator PRs, and corrected **`Mohith-Dharshan.J.CSE-EEC`** primary language to `JavaScript`. *(Note: LinkedIn Experience currently lists `UI and UX Developer` at LEAKX while Headline and Dec 10 announcement post say `Web & App Developer Intern`; private repository source links remain excluded from the public catalog.)*
- The GitHub profile and 35 public project repositories were reviewed on 14 December 2026; the profile README and empty repositories are excluded from the project atlas.
- Featured project explanations were prepared from repository READMEs, manifests, directory structures, and core service boundaries.
- Portfolio authorship is consistently presented as Mohith Dharshan J.
- Experimental or prototype behavior is described as such; the copy does not claim that unintegrated models or external services are production features.

## Experience architecture

The site is deliberately static: semantic HTML provides the complete reading order, CSS supplies the visual system and responsive layout, and two small JavaScript files provide content rendering, filtering, progressive reveal, navigation state, and the native project dialog. There is no runtime API, database, analytics tracker, or secret.

## Visual direction

The interface takes high-level cues from the supplied KRATOS reference—dark atmosphere, concentrated red accents, bold typography, restrained glow, and cinematic pacing—while using an original layout, identity system, project narrative, and interaction model for Mohith’s work.

The academic chapter takes high-level cues from the supplied Mrithula Vijay reference—generous section rhythm, editorial italic emphasis, compact navigation, and bordered interest cards—then translates them into Mohith’s palette and content. Descriptions remain visible rather than relying on hover.

## Accessibility and resilience

- Semantic landmarks, heading order, visible labels, keyboard-operable native controls, and descriptive link/button names.
- Strong focus indicators, 44px minimum interactive targets, high-contrast dark surfaces, and a high-contrast preference override.
- Reduced-motion support disables decorative animation and reveals all content immediately.
- Mobile navigation exposes accurate expanded state; the project overlay uses the native dialog element.
- The repository atlas remains readable when JavaScript content filters return no results.

## Verification

- Automated integrity check: 13 featured case studies, 16 verified live deployments, 35 unique public project repository records, 4 role-tailored PDF résumés, and all required assets. The GitHub profile README and private repository source links are intentionally kept separate.
- JavaScript syntax checked with Node.js.
- Desktop viewport reviewed at 1265 × 708.
- Mobile viewport reviewed at 390 × 844.
- Mobile navigation, project dialog, and repository search exercised in the browser.
- The exact attached two-page résumé is preserved byte-for-byte as a separate asset, alongside the generated one-page edition.

## Deployment

The root directory is the public site. `vercel.json` adds clean URLs and conservative security headers. No build command is required.
