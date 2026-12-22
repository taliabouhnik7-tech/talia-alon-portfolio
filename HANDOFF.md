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
- Case studies: src/app/work/<slug>/page.tsx. Every page uses the shared frame in src/components/case-study/CaseStudy.tsx (header, cover, Facts row, sections, next project).
- Project list and order: src/data/projects.ts (FEATURED, MORE_ORDER, WORK_ORDER)
- Colours/tokens: src/app/globals.css (dark theme)
- Font: Schibsted Grotesk, self-hosted in src/fonts (no Google Fonts request at build time)
- Figma prototypes load on click (FigmaEmbed). They did not load on their own in testing, so real screens carry each page.

## Done in the Dec 22 2026 audit
- Real screens exported from the Figma files for AudioCodes (Transcription before/after), Y (home, catalogue, lesson) and Chef Coach (dashboard, skills, Off the Pass). ALOORA and Tangled have one screen each, captured from the prototype.
- Sharper covers for AudioCodes and Chef Coach, exported from the mockup frames in Figma.
- All copy rewritten: first person, no em dashes, arrows or middle dots. Claims that the screens contradicted were removed (see open items).
- Removed: "2 stakeholder interviews" stat, the "User research surfaced" line on Y, the Chef Coach "Design system" block (its border-radius claim contradicted the design).

## Animation decisions (22 Dec 2026)
- The Background brain timeline stays as the site's one signature animation. It was shortened from seven steps to five and the brain made larger and brighter. Talia tried and rejected: a cursor flock building the header, a "screen in four layers" section, and the brain shown inside her profile photo. Do not bring these back unless she asks. The experiments live on the branches layers-prototype and brain-ambient.
- Her rule for motion: nothing may stand between a recruiter and the content. No animated header, no extra pinned sections.
- Still open: the phone at the end of the timeline shows an invented app ("Hi Noa", "Algebra"). Replacing it with one of her real screens would be better; ask first.

## Open items
Need Talia:
- Her own role in each team project (Bubble, ALOORA, Tangled).
- Y pricing: the old text said a full course costs 49 NIS against 150 NIS an hour for a tutor. The catalogue screen shows 49 NIS a month per topic and 169 NIS a month for the full course. The page now follows the screen.
- Is the Y persona based on interviews or on her tutoring experience? Nothing on the page claims research now.
- Chef Coach: which design tokens are really hers (the tokens doc sits in a Figma section marked to ignore).
- Bubble survey sample size.
- Any real number from the bakery.
- Whether AudioCodes asked for the redesign or it was self-initiated; whether Heichal Etzion went live.
- SPARK screens in her Figma: "Start the addiction" button, "let's Create you a profile", "Curios".
Need another session (Figma MCP quota ran out; Behance blocked automated browsing):
- Export real screens for Bubble, more of ALOORA and Tangled, the Y cover, and sharper covers for Y, Bubble, ALOORA and Tangled (the current ones are 808px wide).
- Behance now opens in Talia's Chrome after she visits it herself first. AudioCodes Before screens were replaced with the real product screenshots from her Behance board.
- Bakery: the four screenshots were replaced on Dec 22 2026 with captures of the live red/teal design. Decisions 01, 02 and 05 were rewritten the same day from Talia's answers. She does not want the old stripes mentioned.
- Behance has long presentation boards (single images) for Y, Bubble, ALOORA and Tangled. Bring them in as real screens; the Presentation embeds do not load.
- Check that each Figma file is shared as "Anyone with the link can view" (test the Open in Figma links in a private window).
