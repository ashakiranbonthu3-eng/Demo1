# Reconstruction Specification: getlayers.ai Showcase (Dantora Drawer Active)

This document contains a perfect, self-contained specification prompt for reconstructing the `getlayers.ai` homepage with the project drawer modal open for the **Dantora** template. Use this prompt to recreate the site 1:1 using an LLM coding agent.

---

## Technical Stack & Configuration
- **Core Structure**: Semantic HTML5 (header, section, main, article, footer, dialog)
- **Styling**: Vanilla CSS3 (custom variables, flexbox, grid, glassmorphism, mask-composites)
- **Logic**: Vanilla ES6 JavaScript (no third-party dependencies, custom clipboard, filtering, accordions, local storage state)
- **Assets**: 100% self-hosted local media paths. No external CDN loads.

---

## Global Design System

### 1. Color Palette (CSS Variables)
Configure the following custom variables in your stylesheet:
```css
:root {
  color-scheme: dark;
  --background: #060507;
  --surface-1: #0c0b10;
  --surface-2: #131218;
  --text-primary: #f5f4f7;
  --text-secondary: #a3a1ad;
  --text-muted: #6a6873;
  --border-soft: rgba(255, 255, 255, 0.08);
  --skeleton-fill: rgba(255, 255, 255, 0.16);
  --foreground: var(--text-primary);
  
  --accent-1: #e8eaef;
  --accent-2: #bcc0ca;
  --accent-3: #e8eaef;
  --accent-gradient: linear-gradient(150deg, var(--accent-1) 0%, var(--accent-2) 52%, var(--accent-3) 100%);
  --accent-gradient-premium: linear-gradient(90deg, #bcc0ca -1.05%, #feeae1 41.74%, #c0cef2 102.46%);
  --accent-glow: rgba(150, 170, 180, 0.42);
  --accent-warm-flat: #ffa582;
  --accent-warm-1: #ffa582;
  --accent-warm-2: #ffa582;
  --accent-warm-gradient: var(--accent-warm-flat);
  --accent-warm-glow: rgba(255, 165, 130, 0.45);
  --accent-cool-glow: rgba(94, 128, 240, 0.4);
  --accent-secondary-1: #ffb07a;
  --accent-secondary-2: #ff7a4e;
  --accent-secondary-gradient: linear-gradient(135deg, var(--accent-secondary-1) 0%, var(--accent-secondary-2) 100%);
  --accent-secondary-glow: rgba(255, 138, 92, 0.45);
  --heart-red: #ff4d6d;
  --glass-tint: rgba(255, 255, 255, 0.04);
  --glass-tint-strong: rgba(255, 255, 255, 0.07);
  --glass-edge: rgba(255, 255, 255, 0.08);
  --glass-blur: 18px;
  
  --radius-card: 12px;
  --radius-panel: 9px;
  --radius-control: 8px;
  --radius-pill: 999px;
  --radius-stage: 24px;
}
```

### 2. Typography
Self-host the following fonts in WOFF2 format:
- **`Onest`**: Used for body copy, tags, step descriptions, and general text.
- **`generalSans`**: Used for headers, button labels, and navigation.
Define the typographic scale classes:
- **Hero Title**: `font-family: var(--font-general); font-size: 2.2rem (mobile) / 3.5rem (desktop); font-weight: 700;`
- **Section Title**: `font-family: var(--font-general); font-size: 1.8rem; font-weight: 700;`
- **Modal Title**: `font-family: var(--font-general); font-size: 2rem; font-weight: 700;`
- **Buttons / Tabs**: `font-family: var(--font-general); font-weight: 600; font-size: 0.95rem;`

### 3. Core CSS Utilities
- **Glassmorphism Header**:
  ```css
  .glass-header {
    backdrop-filter: blur(var(--glass-blur)) saturate(150%);
    -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(150%);
    background: rgba(18, 17, 20, 0.7);
    border: 1px solid var(--border-soft);
  }
  ```
- **Mask-Composite Border Glow**:
  Renders a border-only outline trace that tracks the user's cursor:
  ```css
  .border-glow {
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    padding: 1.5px;
    position: absolute;
    inset: 0;
    overflow: hidden;
    mask-composite: exclude;
    -webkit-mask-composite: xor;
    -webkit-mask-image: linear-gradient(#000 0 0), linear-gradient(#000 0 0);
    -webkit-mask-clip: content-box, border-box;
    -webkit-mask-origin: content-box, border-box;
    transition: opacity 0.3s ease;
  }
  .project-card:hover .border-glow { opacity: 1; }
  .border-glow-blob {
    background: radial-gradient(circle, var(--accent-1) 0%, rgba(232,234,239,0.7) 15%, rgba(232,234,239,0.15) 40%, transparent 60%);
    border-radius: 50%;
    width: 150px;
    height: 150px;
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(-50%, -50%);
    will-change: transform;
  }
  ```

---

## Verbatim Site Copy & Structure

### Section 0 — Global Header
- **Logo wordmark**: `getlayers` (where "get" is styled dim with `var(--text-secondary)`, "layers" is solid `var(--text-primary)`).
- **Navigation Links**:
  - `Library` (href `/#projects`)
  - `Pricing` (href `/pricing`)
  - `Docs` (href `/docs`)
  - `MCP` (includes Spark icon, href `/mcp`)
  - `Affiliate` (href `/programs/affiliate`)
  - `Contact us` (href `/contact`)
- **Account Action**: `Sign in` (User profile circle icon, href `/sign-in`)

### Section 1 — Hero
- **Eyebrow pill**: `Powered by textura.agency`
- **Main Heading**: `AI builds generic — we make it cinematic` (The words "we make it cinematic" must be styled with the premium linear text gradient).
- **Lede description**: `Copy a prompt, paste it into your AI, and launch a site that doesn't look AI-made.`
- **CTA**: `Get unlimited access` (Silver gradient pill containing a black inner circle enclosing a plus icon).

### Section 2 — Grid Filter Row
- **Freshness pill**: `New templates arrive every week`
- **Section title**: `Every prompt, in one place`
- **Search bar**: Input placeholder text `Search the library…`
- **Sort options**: Toggle trigger button `Popular` / `Recent`.
- **Category Tabs**:
  - `All` (8)
  - `Templates` (6)
  - `3D Scenes` (0)
  - `Sections` (0)
  - `Backgrounds` (2)
- **Tone chips**: `Dark` (3) | `Light` (5)
- **Mood chips**: `Luxe` | `Technical` | `Organic` | `Calm` | `Playful`

### Section 3 — Template Cards
Replicate the following card list, each displaying a `.webp` cover image, a plays-on-hover `.mp4` loop preview, like count, tier tag, and category tags:
1. **Dantora** (Premium | landing page, threejs, nextjs | Likes: 3 | New)
2. **Codescan** (Premium | landing page, threejs, nextjs | Likes: 9 | New)
3. **Aerra** (Premium | landing page, threejs, nextjs | Likes: 11 | New)
4. **Stride Nine** (Premium | hero, nextjs | Likes: 2 | New)
5. **Lumora** (Free | landing page, nextjs | Likes: 140)
6. **AI Studio** (Premium | landing page, threejs, nextjs | Likes: 129)
7. **Soda** (Free | hero | Likes: 122)
8. **Vesper** (Premium | landing page, threejs, nextjs | Likes: 115)

#### Newsletter Grid Card (Inlined as index 4)
- **Title**: `Fresh prompts, every Friday.`
- **Lede**: `Join the getlayers digest — new prompts and AI design news, once a week.`
- **Form**: Email input box + `Subscribe` button.
- **Fineprint**: `By subscribing, you agree to receive our weekly email digest.`

### Section 4 — Dantora Project Drawer Modal (Active by Default)
Triggered open Statically or on URL query parameter `?layer=dantora`.
- **Hero area**: Autoplays `dantora-preview.mp4` with a circular close button at top-right (desktop) or top-left (mobile). Includes green dot `New` badge.
- **Badges row**:
  - Premium tag: `Premium` (orange text and borders, with a Spark icon).
  - Commercial tag: `Commercial licence` (tooltip details: *"Premium prompts include a commercial-use licence. With an active subscription, ship the output as-is in any product, freelance gig, or client work — no attribution required."*)
- **Title**: `Dantora`
- **Main Action button**: `Upgrade to unlock` (Glow-gradient button styled with `--accent-gradient-premium`).
- **Description text**: `A medical clinic told through ink in water — a green double helix that never stops shedding plumes, swirling outward on an evolving noise flow and parting wherever your cursor goes, with photographs trailing off the pointer, a rail of services that scrubs sideways under your scroll, and every block riding up over the one before it.`
- **Actions row**:
  - Copy prompt button: Locked state. Grayed-out lock icon, with tooltip *"Upgrade to access this prompt"*.
  - Download source button: Locked state. Grayed-out lock icon, with tooltip *"Upgrade to Full Stack"*.
  - Like button: heart icon + count display (`3`), updates on click.
  - Share link button: share icon, copies the page URL to clipboard on click.
- **Tech Stack chips**: `landing page`, `threejs`, `nextjs`.
- **Instructions Accordion**:
  - Heading: `Instructions on how to use` | Subheading: `Five steps from prompt to live site`
  - Step 1: `Copy the prompt or Source Code` — *Hit Copy prompt above to grab the full text - it carries the layout, motion, and stack notes the AI needs.*
  - Step 2: `Paste it into your AI` — *We test against Claude Opus 4.8. Claude tends to hold the design and motion language most faithfully and we recommend using it together with our next16 claude starter to ship production-ready websites, rather than plain html files. Supported models: Claude Fable 5, Claude Sonnet 5, Claude Opus 4.8, GPT-5.5, GPT-5.6 Sol, Gemini 3.1 Pro, Grok 4.5, GLM-5.2, DeepSeek V4-Pro, MiniMax M3, and Kimi K3*
  - Step 3: `Iterate section by section` — *Work one block at a time - hero, grid, modal. Describe what you want to change and how it should behave: layout shifts, transition timing, hover states. The more specific you are about the effect, the closer the output lands.*
  - Step 4: `Deploy on Vercel` — *Register on Vercel and GitHub to deploy your website.*
- **FAQs Accordion**:
  - Q1: `Can I use these with WordPress, Astro, Vue, or other frameworks?`
    A1: *Yes. Prompts generate the project as a single self-contained HTML file by default. To bring that into another stack, either generate the HTML first and have Claude port it into your codebase (feeding it your env/framework), or add a line to the prompt upfront telling it to build directly in your target stack. Works for WordPress, Astro, Vue, whatever — as long as the AI has access to that environment. That said, if you want the fastest path to a production-ready site, we recommend Next.js — and if you're already there, just use the Full Stack source code instead of rebuilding from scratch.*
  - Q2: `Which AI works best with these prompts?`
    A2: *We test against Claude Opus 4.8. Claude tends to hold the design language and motion language most faithfully.*
  - Q3: `Can I use these in commercial projects?`
    A3: *Yes. Treat Free prompts as a starting point — they're free to use anywhere, including commercial work, as long as you extend them into your own thing rather than shipping a layer as-is. Premium adds an explicit commercial-use licence, so you can ship the output as-is in any product or client work, no attribution required.*
  - Q4: `I need help with a prompt — how do I reach you?`
    A4: *Full Stack subscribers get a Discord invite. Drop a note in #open-a-ticket and we usually answer within a day.*
  - Q5: `How often are new prompts added?`
    A5: *2-3 new prompts every week. Subscribe to the Friday digest to get notified.*
  - Q6: `Do you ship the source code, or only the prompt?`
    A6: *Full Stack unlocks the full repo. Other plans give you a complete prompt — clone the look by regenerating with your AI.*
- **Claude Starter CTA Block**:
  - Title: `Building for real with Claude?`
  - Text: `Start from our free Next.js + Claude starter — an Obsidian docs vault, Claude Code hooks, and a ready stack for responsive, animated apps.`
  - Action link: `Explore on GitHub` (opens GitHub repository)
  - Action text box: `npx degit textura-agency/next16-claude-starter` + `Copy` button.
- **Discord support CTA**:
  - Text: `You are a Full Stack subscriber and need help with this prompt?`
  - Button: `Connect Discord` (locked disabled styling).

### Section 5 — Footer
- **Branding**: `getlayers` wordmark logo + description `Build beautiful landing pages in minutes — AI design, ready to copy and paste.`
- **Email links**: `team@getlayers.ai` and `den@getlayers.ai`
- **Agency credits**: `textura.us`, `textura.eu`, `textura.agency©`
- **Navigation Columns**:
  - *Col 1 (Navigation)*: `Library` | `Docs` | `MCP` | `Pricing`
  - *Col 2 (Company)*: `About` | `Affiliate` | `Contact us`
  - *Col 3 (Legal)*: `Privacy Policy` | `Terms of Use` | `Cookie Policy` | `Affiliate Terms`
- **Copyright Text**: `© 2026 getlayers · textura.agency`

---

## Asset Directory Manifest
Re-host external media inside local folder pathways:
- Fonts:
  - `public/assets/fonts/onest-1.woff2`
  - `public/assets/fonts/onest-2.woff2`
  - `public/assets/fonts/onest-3.woff2`
  - `public/assets/fonts/onest-4.woff2`
  - `public/assets/fonts/GeneralSans-Regular.woff2`
  - `public/assets/fonts/GeneralSans-Medium.woff2`
  - `public/assets/fonts/GeneralSans-Semibold.woff2`
  - `public/assets/fonts/GeneralSans-Bold.woff2`
- Project Thumbnails (WebP):
  - `/public/assets/images/dantora.webp`
  - `/public/assets/images/codescan.webp`
  - `/public/assets/images/aerra.webp`
  - `/public/assets/images/stride-nine.webp`
  - `/public/assets/images/lumora.webp`
  - `/public/assets/images/ai-studio.webp`
  - `/public/assets/images/soda.webp`
  - `/public/assets/images/vesper.webp`
- Project Video Previews (MP4):
  - `/public/assets/videos/dantora-preview.mp4`
  - `/public/assets/videos/dantora.mp4`
  - `/public/assets/videos/codescan-preview.mp4`
  - `/public/assets/videos/aerra-preview.mp4`
  - `/public/assets/videos/stride-nine-preview.mp4`
  - `/public/assets/videos/lumora-preview.mp4`
  - `/public/assets/videos/ai-studio-preview.mp4`
  - `/public/assets/videos/soda-preview.mp4`
  - `/public/assets/videos/vesper-preview.mp4`
- Favicons & App Icons:
  - `/public/assets/icons/favicon.ico`
  - `/public/assets/icons/favicon-16x16.png`
  - `/public/assets/icons/favicon-32x32.png`
  - `/public/assets/icons/apple-icon-180x180.png`

---

## Interactive Behaviors Specification
1. **Drawer Modal Activation**: Parse search parameters on page boot. If `?layer=dantora` exists, overlay the backdrop and animate scale on `.modal-panel`. Trigger `openModal('dantora')` inside the JavaScript logic.
2. **Hover Video Trigger**: Selecting template items in the list dynamically starts `.play()` on hover and resets `.currentTime = 0; .pause()` when mouse leaves the card item area.
3. **Cursor coordinates glow border**: Track cursor movement globally in document body and translate the absolute styled `.border-glow-blob` sub-nodes relative to the bounding box of `.project-card` and `header`.
4. **Tabs Categorisation**: Selecting Tabs updates active classes and filters list item visibility matching `data-category` attribute.
5. **Interactive Toggles & Accordions**: FAQs accordion toggles expansion on button header clicks.
6. **Persistence like logic**: Clicking a like button updates numbers and sets liked items array in `localStorage` to retain the like status between loads.
7. **Clipboard feedback**: Copying URL or CLI command triggers tooltips changing text to "Copied!" for 2 seconds.

---

## Acceptance Verification Criteria
- [ ] Statically serves file `index.html` as response code HTTP 200.
- [ ] No external asset references. Font, WebP image, and video pathways compile locally.
- [ ] The **Dantora** modal drawer displays open by default on mount.
- [ ] Accordion FAQs expand and retract correctly on click.
- [ ] Mouseover actions successfully trigger video play loop previews on cards.
- [ ] Filtering with tabs (Templates vs Backgrounds) displays correct card subsets.
- [ ] Responsive layouts maintain symmetry and readability across grid widths (1 col mobile, 2 col sm, 3 col lg, 4 col xl).
