# Redesign plan: Industrial & Systems Engineering portfolio

The goal is a polished, editorial "engineering intelligence" look with a clearer Industrial & Systems Engineering identity. The plan keeps every real fact, page, link, the resume and the contact details. The site stays English-only, with no GPA.

## What I found
- Pages: Home (short overview), About (biography, education, coursework, skills), Projects (3 case studies: cooling-fan reverse engineering, Solar-Powered Phone Case, Toyota quality control), Activities (sports hackathon and two Telegram study channels), Contact.
- **MODAQEQ does not appear on the site or in any file you uploaded.** I can't feature it until you send its details.
- The current look is forest green, ivory and brass gold, with Cormorant Garamond, Jost and IBM Plex Mono.

## Visual direction
- Palette: keep the deep forest green and warm off-white. Replace the brass gold with a restrained lime accent, used only for highlights, active states and diagram lines. Update night mode to match.
- Typography: stronger contrast, with larger display headings, tighter mono labels ("FIG. 01", "SYS-02") and a 12-column grid with visible hairline guides.
- Technical details: small system-flow diagrams (input → process → output), node and connector lines, and figure numbering. These are decorative only and carry no invented data.

## Motion (fast, accessible)
- Scroll reveals and staggered section entrances, using CSS only where possible.
- Process diagrams that draw their lines as they come into view.
- Number count-ups **only for real numbers**: 3 projects, 2 study channels, 143 and 81 subscribers, team of 5.
- Hover states: card lift, a lime underline, arrows that move.
- All motion turns off when the visitor's device asks for reduced motion.

## Page by page
- **Navigation:** same five items in the same order. Add a slim progress line, mark the active page with a lime tick, and make the mobile menu cleaner.
- **Hero (Home):** name, "Industrial & Systems Engineering Student", one sentence, plus an animated systems diagram (Problem → Analyse → Optimise → Improve). Add a small facts strip: University of Jeddah, third year, Jeddah. Keep the four preview cards, restyled.
- **About:** reframe the biography around systems thinking. Group skills into four existing categories: Design & CAD, Data & Statistics (Minitab, Excel), Process & Quality (quality control tools, KT analysis, Gantt, affinity diagrams), and Documentation. Show the coursework as a clean list and keep the resume button.
- **Project case studies:** one consistent structure per project: Context → Problem → Method → Process steps (animated diagram) → Outcome / Limitations → Tools. Every line comes from the existing case-study text, and the current images stay. Add previous and next project links.
- **Activities:** a timeline layout. The hackathon stays as "Participant". Show the two study channels as small cards with their real subscriber counts.
- **Contact:** a clear call to action aimed at consulting and engineering opportunities, with email, LinkedIn and the resume. There is still no form, as now.

## Content gaps (please supply, I won't invent)
1. MODAQEQ: what it is, your role, the date, the outcome and any images.
2. Sports hackathon: your ranking, team, the problem you worked on, and the date.
3. Any internships, clubs, workshops or volunteering you want listed.
4. Any real project results or measurements, if you have them (otherwise none will be shown).
5. A professional photo (optional).
6. Your resume PDF still says "Industrial Engineering". I'd suggest updating the file itself.

## Technical details
- Change the color tokens in `src/styles.css`: lime replaces the gold `--blush`/`--ring`, in light and dark modes.
- New shared parts: a `SystemDiagram` (SVG, line-drawing animation) and a `Metric` count-up that pauses when reduced motion is on.
- Case-study sections come from the existing `projects.ts` fields. All copy stays in `src/content/`.
- Keep the existing tests and add one rule: displayed numbers must come from the content files.
- Check with tests, the build, and a desktop and phone browser check of every page. Nothing gets published.
