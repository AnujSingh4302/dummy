# UPSC Resolve — Website & Student Desk (presentation build)

A responsive, animated website rebuild based on the publicly visible UPSC Resolve website, with a separate interactive student workspace. This is a static-site package: upload the folder contents to a static host such as GitHub Pages, Cloudflare Pages, Netlify or Vercel.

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

1. Extract the ZIP.
2. Open `index.html` in a modern browser. For best results, use a local server:

   **Windows PowerShell** (from the extracted folder):
   ```powershell
   py -m http.server 8000
   ```
   Then open `http://localhost:8000`.

3. No build step, npm install, database or API key is needed for this presentation build.

## Deploy

Upload the contents of this folder to a GitHub repository. Enable GitHub Pages from the repository's Settings → Pages, or connect the repository to Cloudflare Pages / Netlify / Vercel. Use the repository root as the publish directory. The site is plain HTML, CSS and JavaScript; no build command is required.

## Importing a verified question bank

The student desk → **Admin content** section accepts a JSON array or CSV.

- CSV template: `question-bank-template.csv`
- JSON template: `question-bank-template.json`
- Required question fields: `question`, `options` (exactly four strings), `answerIndex` (0–3). Recommended fields: `exam`, `year`, `subject`, `explanation`, `verified`.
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
- Logo, font files, YouTube thumbnails and the hero photo are loaded from their respective external providers; an internet connection is required for those assets. Replace the generic hero stock photo with owner-approved photography for a final brand launch.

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
