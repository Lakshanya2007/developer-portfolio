# Lakshanya | Developer Portfolio

A personal portfolio for software development internships and placements, built with **React 19 + Vite**, **Framer Motion** and **Lucide React**. Dark-only, with a structured editorial design.

**Palette:** Midnight Black `#09090E` · Ivory `#F5F2F4` · Deep Burgundy `#762342` · Electric Violet `#9147FF`
**Type:** Space Grotesk (headings, interface) · DM Mono (labels, metadata) · Instrument Serif (editorial emphasis)

## Run locally

Requires Node.js 18 or newer.

```bash
npm install        # install dependencies
npm run dev        # start the dev server (usually http://localhost:5173)
npm run build      # create the production build in /dist
npm run preview    # serve the production build locally
```

## Project structure

```
public/favicon.svg                 L monogram favicon
index.html                         Title, description and social metadata
src/
  data/portfolioData.js            ALL site content lives here
  pages/Home.jsx                   Page assembly, scroll-spy, navigation
  components/
    layout/    Navbar, Dock, Footer
    sections/  HomeHero, DesktopWorkspace (Profile / Current focus / Projects windows),
               AboutSection, ProjectsSection, ToolkitSection, JournalSection, ContactSection
    ui/        Window, Badge, Reveal, SectionHeader, ResumeModal
    visuals/   SmartWheel, Recruitment and Bank SVG illustrations
  styles/      tokens.css, themes.css, reset.css, global.css, workspace.css, sections.css
```

## Editing your content

Everything is edited in **`src/data/portfolioData.js`**. No component changes needed.

| What | Where in the file |
| --- | --- |
| Email | `SITE_META.email` (while empty, a placeholder is shown) |
| LinkedIn | `SITE_META.linkedinUrl` (while empty, a placeholder is shown) |
| Resume PDF | Put the file in `public/`, then set `SITE_META.resumeUrl` (e.g. `'/Lakshanya-Resume.pdf'`). While empty, no download link exists. |
| Project repo / demo links | `PROJECT_CASES[...].repoUrl` and `.liveUrl` (links appear only when filled in) |
| Journal entries | `JOURNAL_DATA.entries` (sample notes; replace with your own) |
| About text | `ABOUT_DATA` |
| Toolkit | `TOOLKIT_DATA` (no skill ratings by design) |

### Notes on accuracy

- Project visuals are **illustrative diagrams drawn with SVG**, not screenshots. The captions say so. State names and role names in the Recruitment diagram are representative; edit `src/components/visuals/RecruitmentVisual.jsx` if you want them to match your code exactly.
- The "Used in" notes in the Toolkit list only tools that appear in your projects or in this portfolio.
- Journal entries are general technical notes, not dated personal records.

## Deploy to Vercel

Nothing has been deployed or pushed for you. When you are ready:

**Option A: through GitHub (recommended)**
1. Create a new GitHub repository and push this project (`git init`, `git add .`, `git commit`, then push).
2. Go to [vercel.com](https://vercel.com), sign in, and choose **Add New → Project**.
3. Import the repository. Vercel detects Vite automatically:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. Every later push to the main branch redeploys automatically.

**Option B: Vercel CLI**
```bash
npm install -g vercel
vercel          # follow the prompts (preview deployment)
vercel --prod   # production deployment
```

After deploying, you can add `og:url` and a canonical link in `index.html` with your final domain.

## Accessibility and motion

Skip link, semantic landmarks, visible keyboard focus, `aria-expanded` on all expandable panels, and Escape-to-close on the resume modal. Animations respect `prefers-reduced-motion` (Framer Motion via `MotionConfig`, plus a global CSS rule).
