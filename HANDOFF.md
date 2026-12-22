# Handoff: Talia Alon portfolio

Live: https://talia-alon-portfolio.vercel.app (Vercel auto-deploys every push to `main`).
Stack: Next.js 16 App Router, React 19, Tailwind v4. Read AGENTS.md first.

## Standing rules from Talia
- Nothing invented. Every claim on the site must be true; ask her when unsure.
- Must not look AI-made (no badges like "Open to roles", no em dashes in copy, no pills/eyebrows).
- Name is "Talia Alon" everywhere.
- Do not include the Dough Joe pizza project.
- Do not change the CV (public/cv/Talia_Alon_CV.pdf) and do not remove projects unless she asks.
- Project order: featured = bakery, audiocodes, y-platform, chef-coach; "More projects" = bubble, aloora, omaka, then the rest (src/components/WorkGrid.tsx).
- Review every change as a recruiter would before showing it to her. Reply to her in Hebrew, short and direct.

## Where things are
- Home: src/components/{Hero,WorkGrid,ProjectCard,Background,ContactFooter,Nav}.tsx
- Background brain animation: src/components/Background.tsx + src/data/brain3d.ts (generated point data)
- Case studies: src/app/work/<slug>/page.tsx, shared parts in src/components/case-study/
- Project list: src/data/projects.ts
- Colours/tokens: src/app/globals.css (dark theme)

## Open items (from the 15-recruiter review, Dec 2026)
Can be done without her:
- Remove "2 stakeholder interviews" from the AudioCodes stats.
- Y: "User research surfaced..." claims research that isn't described; reword.
- Show "Behance" / "Open live site" instead of raw URLs.
- Mobile hero: "Download CV" wraps alone onto a second row.
- Raise contrast of small grey captions.
Need her input:
- Her own role in each team project (Bubble, ALOORA, Tangled).
- A screenshot of the bakery admin / theme editor (decision 05 has no image).
- Any real number from the bakery (orders, repeat customers).
- Bubble survey sample size.
- SPARK screens in her Figma: "Start the addiction" button, "let's Create you a profile", "Curios".
