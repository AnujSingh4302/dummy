# UPSC Resolve — Website & Student Desk (presentation build)

A responsive, animated website rebuild based on the publicly visible UPSC Resolve website, with a separate interactive student workspace. The static site files are at the repository root so GitHub Pages can serve the site directly.

## Included pages and sections

### Public website
- Animated hero, sticky navigation, mobile navigation and scroll progress indicator
- Community metrics, course catalogue and filters (UPSC / UPPSC / BPSC / Mains)
- Programme cards with the public course descriptions, listed prices and purchase links
- UPSC Resolve approach, founder / lead mentor profile section
- YouTube video collection with live thumbnails and outbound links
- Free study material, student desk, contact channels and social links
- Motion system: reveal-on-scroll, animated ticker, floating visual elements, hover transitions, animated counters, responsive cards and reduced-motion support

### Student workspace
Open **Student desk** from the site navigation or the hero CTA.
- Overview dashboard
- PYQ explorer (search and filter imported, owner-verified question data)
- Practice arena with sample MCQs and explanations
- Timed solo Battle Arena
- Study planner and study-session logging
- Current-affairs journal / note capture
- Mains answer-writing drafts and self-review checklist
- Performance analytics
- Syllabus tracker
- Resource library with official UPSC links
- Local admin content tools to add questions or import JSON / CSV
- Export question bank and student data as JSON

## Run locally

1. Open this repository's `index.html` in a modern browser. For best results, run a local server from the repository root:

   ```sh
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

2. No build step, npm install, database or API key is needed for this presentation build.

## Check question imports

Run `node --test tests/*.test.cjs` to verify CSV/question-review handling and study-dashboard calculations.

## Deploy

GitHub Pages is configured to publish the `main` branch from the repository root. In Settings → Pages, keep the deployment source set to **Deploy from a branch**, select `main` and `/(root)`, and save. The site is plain HTML, CSS and JavaScript; no build command is required. Other static hosts should also use the repository root as the publish directory.

## Importing a verified question bank

The student desk → **Admin content** section accepts a JSON array or CSV.

- CSV template: `question-bank-template.csv`
- JSON template: `question-bank-template.json`
- Required question fields: `question`, `options` (exactly four non-empty strings), `answerIndex` (0–3). For a verified entry, also provide `exam`, `year`, `paper`, `subject`, `sourceUrl`, `verifiedBy` and `reviewedAt` (ISO date).
- The PYQ explorer only displays questions marked `verified: true`.
- Review every question, option and answer key before marking it verified. Do not upload copyrighted coaching content unless the site owner has the necessary rights.

## Important limitations — read before presenting as production

This package is a **functional front-end presentation build**, not a complete multi-user production platform.

- Student data is stored in the current browser's `localStorage`. It does not sync between devices or users. Clearing browser data can remove it. Use Export my data for a backup.
- Admin content tools are not protected by authentication. Do not publish confidential content or expose this as a production admin system.
- The practice area contains a small set of clearly labelled sample MCQs. It does not contain a complete verified UPSC / State PCS PYQ corpus.
- The current-affairs area is a note-taking journal, not an automatically updated news feed.
- AI answer evaluation, AI tutoring, smart recommendations, secure user accounts, cloud database, payments, email notifications, real multiplayer battles, shared leaderboards and mentor-side dashboards require backend services and API integrations. They are not represented as live features here.
- Course catalogue details, prices, claims, contact details and mentor information were taken from the publicly accessible UPSC Resolve site during preparation. They can change. The owner should confirm them before publishing.
- The site uses local logo and video-placeholder artwork and system-font fallbacks, so its layout does not depend on third-party image or font hosts. Course purchases, social links and video playback still require an internet connection.
- The mentor quote and testimonial carousel intentionally show `dummy` until exact wording is supplied and approved. No student testimonials are invented.

## Brand and source notes

The public site's detected visual identity informed the warm off-white / charcoal palette, editorial typography and rounded card language. Public site links used include:

- https://www.upscresolve.com/
- https://courses.upscresolve.com/store/courses/free-study-material/6affe51111d4dbd61f0a12d7/
- https://www.youtube.com/@UPSCResolve
- https://www.instagram.com/upscresolve
- https://t.me/upscresolve
- https://wa.me/919275235395
- https://upsc.gov.in/exam-documents/question-papers/
- https://upsc.gov.in/archived-exam-documents/question-papers/

The website is not affiliated with UPSC or any government department.
