# Portfolio — Design direction & implementation plan

## Goal
Create a personal portfolio for Aditya Girish Sutar that quickly communicates his strengths in full-stack development, backend/distributed systems, and AI application development. The page should feel simple and minimal with a subtle retro/editorial character—not like a generic SaaS template.

## Source material reviewed
- `aditya_sutar_resume.pdf`: B.Tech CSBS student at Kolhapur Institute of Technology (Aug 2023–present; CGPA 8.87); Go, Python, TypeScript/JavaScript, React, PostgreSQL, RabbitMQ, AI/RAG. Resume lists three national hackathon placements and an open-source contribution to SeriousDB.
- GitHub profile: [aditya-sutar-45](https://github.com/aditya-sutar-45). Notable public work includes `get-me-hired-alphabyte`, `endpointX-elvion-hackathon`, `CodeStream`, `rss-aggregator`, `rproxie`, `seriousdb`, `interpreter`, `gosh`, and `Go-Snake`.
- Profile README lists email `aditya1.sutar@gmail.com` and LinkedIn `aditya9sutar`.

Resume claims and repo descriptions should be treated as source material; verify dates, award wording, and project links against the user’s preferred/current details before publishing. The resume itself appears to be the only project file at present, so implementation should first confirm the intended stack (or establish a lightweight static site if there is no existing app).

## Design decisions
- **Direction:** playful pixel-era editorial, like a personal site from an alternate 8-bit print universe. Keep typography and layout considered, but make the visual tone energetic rather than corporate.
- **Palette:** pale butter `#fff6d8`, deep arcade navy `#20285b`, bright tomato `#f04c35`, pixel-leaf green `#208b66`, and lemon `#f6cf45` for highlights. Explicitly avoid the beige/black/rust palette that reads as corporate/Claude-like. Maintain accessible contrast; no glossy gradients.
- **Typography:** use only two families: DM Sans for all readable copy and labels, plus Press Start 2P as a restrained pixel accent (hero name and marquee). Keep the name level and aligned—no tilted lettering. The small two-font system avoids visual clutter while retaining the retro character.
- **Composition:** generous whitespace, strong angular boxes, thick ink rules, offset block shadows, small index labels, and asymmetrical project layouts. Avoid interchangeable cards.
- **Retro details:** visible pixel-dot background, blocky award tags, small pixel-like motifs, stamped metadata, and a playful status marker. Use these deliberately without turning the page into a game UI.
- **Motion:** restrained entrance/reveal and link hover treatments; honor `prefers-reduced-motion`. No animation should be required to access content.
- **Responsive/accessibility:** mobile-first layout, semantic landmarks and heading order, visible keyboard focus, descriptive link names, adequate contrast, and no horizontal overflow.

## Proposed page structure
1. **Header:** wordmark/name, compact section navigation, and a prominent resume link.
2. **Hero:** Aditya’s name, a concrete full-stack/backend positioning statement, and an interactive terminal on desktop. The terminal supports `ls`, `cat`, `vim`, and built-in profile markdown files; mobile stacks it below the intro.
3. **Selected work:** lead with Get-Me-Hired, then endpointX and Face Finder. Explain each project’s problem, contribution, outcome, and technologies; link to the appropriate public repository/demo when confirmed. Include hackathon recognition in context, not as unsupported decorative numbers.
4. **Hackathon log:** dedicated section for the three resume placements, with event, institution, year, and rank presented as a playful leaderboard.
5. **About / toolkit:** education, concise bio, grouped skills, and the SeriousDB open-source contribution rather than a separate curiosities/repository directory.
6. **Contact/footer:** email, LinkedIn, GitHub, and resume download; simple closing note.

## Implementation plan
1. Inspect the repository structure, available framework, scripts, and existing assets before choosing implementation details. Preserve the established stack if one exists; otherwise use a lightweight accessible static implementation.
2. Verify project details and map each featured project to its canonical repository (the profile has both `endpointX` references and `endpointX-elvion-hackathon`; choose the intended one). Avoid inventing descriptions, metrics, or live URLs.
3. Build the semantic page and responsive styling using shared design tokens. Add the paper/ink visual system, editorial typography, rules, and restrained retro details.
4. Add functional navigation, external profile/project links, mailto contact, and a downloadable resume using the supplied PDF if appropriate.
5. Test the production/build command available in the project, check mobile layouts and keyboard interaction, and address any console/build issues.

## Implementation notes
The static site is in `index.html`, `styles.css`, and `script.js`. The hero has an interactive faux terminal on the right with `ls`, `cat`, `vim`, and the `work.md`, `hackathons.md`, `about.md`, and `contact.md` files. The terminal supports basic Vim navigation and read-only file browsing. Matching Markdown source files live in `terminal-files/`. The palette was revised from warm editorial neutrals to butter/navy/tomato/green after user feedback. The main technology sections include Get-Me-Hired, endpointX, Face Finder, rproxie, and interpreter; hackathons have their own section; the SeriousDB contribution sits in About. The separate curiosities section was removed. A static implementation was used because no framework or package setup existed in the project root. Open questions for later refinement: preferred deployment target, whether to include a headshot, and which endpointX repository/demo should be featured.
