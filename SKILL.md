---
name: motion-website
description: Builds cinematic, premium animated "motion" websites (full-screen video or WebGL shader heroes, dark and glass looks, kinetic typography, pinned scroll scenes, horizontal scroll, scroll-scrubbed image sequences) as one fast index.html with GSAP, ScrollTrigger and Lenis from a CDN, then deploys it to Cloudflare Pages. Use when the user asks for a motion site, animated or cinematic website, premium or luxury landing page, scroll-animated or 3D website, MotionSites-style site, or a ₹20k–30k website or demo for a local business such as a clinic, dental, salon, bridal makeup, spa, restaurant, cafe, bakery, cloud kitchen, gym, yoga, coaching, real estate, interior designer, architect, wedding planner, photographer, jeweller, boutique, car detailing, travel agency, hotel or homestay, CA or law firm, startup, SaaS, AI agency or personal portfolio.
---

# Motion Website Builder (v2)

Goal: a site that looks like a top studio made it, moves like a film, sells the client's service on
WhatsApp/phone, and still loads fast on a cheap Android phone. Output is **one `index.html`** (no React,
no build step, no npm install for the site itself), deployed to Cloudflare Pages.

Price target: ₹20,000–30,000 per site. That price is only fair if the site is clearly better than anything
else in the client's area **and** contains nothing fake.

## Files in this skill (read only what the current step needs)

| File | Read it when |
|---|---|
| `SKILL.md` (this file) | Always. Workflow, design-director method, build rules, deploy. |
| `references/directions.md` | Step 2: picking a look. 108 original directions across 12 industry groups. |
| `references/motion-recipes.md` | Step 4: you need an effect (R0 to R22: video hero, shader, particles, split text, clip reveals, pinned scenes, horizontal scroll, image sequence, zoom-through, grain, magnetic, cursor, before/after, counters, stacking cards, line drawing, flip board, preloader, glass, form→WhatsApp). |
| `references/quality-bar.md` | Step 5: before showing anything to a client, and for the handover kit. |
| `templates/NN-name/index.html` | Step 4: copy the closest starter instead of starting from zero. |
| `templates/sample-data/*.json` | To preview a template with sample data, or as the shape of the client's data file. |
| `scripts/fill.mjs` | To fill `{{PLACEHOLDERS}}` from a JSON file. |

---

## The workflow

### Step 1 · Brief (ask only what is missing; Hinglish is fine)
Get these, in this order. Ask at most 2–3 questions per message.
1. Business name, category, area + city, and who their best customers are.
2. Phone + WhatsApp number, address, Google Maps link, hours.
3. Services (3–8) with one line each; prices only if they give them.
4. Proof they really have: Google rating + review count, 2–3 real reviews, years in business, registration/licence numbers (doctor reg no., RERA, FSSAI…).
5. Photos/videos: their own (best), or permission to use stock for rooms, food, textures.
6. Vibe words or a site they like; brand colours/logo if any.
7. Is this a **paid build** or a **cold-pitch demo**? (Demos keep "(Sample)" in the name and dummy numbers until the owner says yes.)

If something is unknown, build with a clear `{{PLACEHOLDER}}` and list it at the end. Never guess facts.

### Step 2 · Choose or invent the direction
- Open `references/directions.md`, find entries whose **For** line matches the client. Pick one.
- If none fits, or the client wants something nobody in their area has, invent one with the Design Director method below.
- Never give two clients in the same area the same direction.

### Step 3 · Write the creative brief (before any code, 8–12 lines)
Write this in your reply or in a `BRIEF.md` next to the site, then build from it:
```
Client: <name>, <category>, <area/city>   Audience: <who books, age, what they fear/want>
Concept (one sentence): <e.g. "A night clinic: calm darkness, one warm light, skin that looks rested">
Direction: <id + name from directions.md, or "new: axes …">
Hero: <technique + what moves + headline (max 8 words)>
Background: <desktop technique → mobile fallback>
Type: <display font / body font>     Palette: <bg, text, accent, support hex>
Signature interaction: <the one thing people will remember>
Section flow: <hero → … → CTA>  (8–11 sections)
Proof we have: <real rating, reviews, reg numbers>   Missing: <placeholders to ask for>
Performance budget: <hero media size, first load target ≤ 2 MB mobile>
```

### Step 4 · Build
1. Copy the closest starter: `cp -r templates/<NN-name> sites/<client-slug>` (keep the starter untouched).
2. Make a data file from `templates/sample-data/common.json` + the template's own JSON, with the client's real values.
3. Fill placeholders: `node scripts/fill.mjs sites/<slug>/index.html data.json,extra.json sites/<slug>/index.html`
   (comma-separated files merge, later wins; values are HTML-escaped; unfilled keys are listed).
4. Now design: change palette (CSS variables at the top of `<style>`), fonts (one `<link>`), images, copy, and swap or add sections using recipes from `references/motion-recipes.md`.
5. Keep every `<!-- EDIT: … -->` comment's instruction, then delete the comment once done.
6. Preview: `npx serve sites/<slug>` or `python -m http.server` and open it on the phone browser. Scroll top to bottom on phone **and** a desktop-width view.

### Step 5 · Quality pass
Run through `references/quality-bar.md` fully. At minimum: zero console errors, no `{{` left
(`grep -n "{{" index.html`), no horizontal scroll at 360 px, reduced-motion check, every link tested,
legal footer lines for the industry, PageSpeed mobile ≥ 80 (≥ 70 with video/shader hero).

### Step 6 · Deploy to Cloudflare Pages
```bash
# first time only (needs a Cloudflare account; free)
npx wrangler login                     # or: export CLOUDFLARE_API_TOKEN=<token with "Cloudflare Pages: Edit">
npx wrangler pages project create <client-slug> --production-branch=main
# every deploy (folder must contain index.html at its root)
npx wrangler pages deploy sites/<client-slug> --project-name=<client-slug> --branch=main --commit-dirty=true
```
Live at `https://<client-slug>.pages.dev`. Open it and test on the phone before sending the link.

**On Android Termux:** stock wrangler crashes with `Unsupported platform: android arm64 LE` (its `workerd`
dependency has no Android build). Use one of these:
- **proot Ubuntu (most reliable):** `pkg install proot-distro && proot-distro install ubuntu && proot-distro login ubuntu`, then inside: `apt update && apt install -y nodejs npm` and run the wrangler commands above. Use `npx wrangler login` there or an API token (`export CLOUDFLARE_API_TOKEN=…`, `export CLOUDFLARE_ACCOUNT_ID=…`).
- **No CLI:** Cloudflare dashboard → Workers & Pages → Create → Pages → Upload assets → drop the site folder or a zip of it.
Custom domain: Pages project → Custom domains → add the client's domain; HTTPS is automatic.

### Step 7 · Handover
Send the client the handover kit from the end of `references/quality-bar.md`. Tell the user (Ishant) in
2–3 short lines: live link, what is still a placeholder, and what to ask the client next.

---

## The Design Director method (invent new concepts)

Great motion sites are one clear idea, executed with restraint. Build the idea from six axes, then test it.

### The axes
| Axis | Options (mix freely) |
|---|---|
| **Mood** (pick 3 words) | hushed · clinical · editorial · romantic · regal · gritty · playful · sunlit · nocturnal · industrial · earthy · techy · nostalgic · festive · austere |
| **Hero technique** (pick ONE) | full-screen video (R1) · WebGL shader (R2) · 3D object (R2-3D) · particles over photo (R3) · kinetic giant type (R4) · zoom-through frame (R11) · image sequence (R10) · masked text-as-window · cursor spotlight · arch/portal reveal (R5) · split screen · line drawing (R18) · mosaic assemble · flip board (R19) · before/after as hero (R15) |
| **Background** | video · shader · photo + grain (R12) · flat colour + one texture · paper/fabric pattern · gradient mesh · grid/blueprint · time-of-day gradient |
| **Typography** | elegant serif + clean sans (Instrument Serif/Inter Tight, Cormorant/Manrope, Bodoni Moda/Jost) · condensed caps + sans (Anton/Inter, Bebas Neue/Inter) · wide grotesk + mono (Syne/JetBrains Mono, Space Grotesk/IBM Plex Mono) · warm serif (Fraunces, DM Serif Display, Gloock) · Indian display (Rozha One, Yatra One, Tiro Devanagari Hindi) |
| **Colour story** | dark + one metal (gold/bronze/copper) · dark + one neon · ivory + terracotta · stone + bronze · black + volt · pastel + ink · brand colour flood · monochrome + one red |
| **Signature interaction** (pick ONE, make it great) | scroll-lit words (R6) · pinned story (R7) · horizontal journey (R8) · stacking cards (R17) · cursor-following image · before/after drag · configurator (pick a shade/plan/topping) · calculator (EMI, savings, macros) · quiz → result → WhatsApp · draggable polaroids · 360° product drag |
| **Section rhythm** | dark/light alternation · one colour flood section · full-bleed image breaks every 2–3 sections · a marquee between chapters |

### How to combine
1. Start from the business's **customer feeling**: what should a visitor feel in 5 seconds? (safe, excited, hungry, impressed, calm).
2. Pick mood words that serve that feeling, then one hero technique that *shows* it (e.g. "rested" → slow silk video; "hungry" → embers over a dish; "ambitious" → flip-board results).
3. Typography and colour follow mood. Accent colour is used for ≤ 10% of the page.
4. Pick one signature interaction that is **useful** for the business (a configurator for a bakery, a date checker for a bridal artist, an EMI tool for housing). Useful beats flashy.
5. Name the concept in one sentence. If you can't, the idea is not clear yet.

### Concept tests (all must pass before coding)
- **5-second test:** a stranger knows what the business is, where it is, and how to contact it from the first screen.
- **Screenshot test:** a still of the hero (no motion) is already beautiful.
- **Phone test:** the hero works on a 360 px screen with the fallback (no video/shader).
- **Uniqueness test:** it does not look like the default AI website (purple gradient + Inter + glass cards everywhere + "Unlock your potential"). Change at least two axes if it does.
- **Truth test:** every claim on the page is something the client gave you.

### Copywriting rules
- H1 max 8 words, specific to the business, no clichés ("Welcome to", "Best in town", "Unleash", "Elevate your").
- Every section heading is a benefit or a promise, sub-line explains in plain words.
- Short sentences. Indian English. Hinglish only if the brand speaks that way.
- CTAs name the action: "Book on WhatsApp", "Check my wedding date", "Reserve a table", "Book a site visit".

---

## Starter templates

All are single-file, CDN-only, tested at 1440 px and 390 px with and without reduced motion, zero console errors.

| Folder | Look | Best for |
|---|---|---|
| `01-clinic-noir` | Dark cinematic video hero (tinted smoke over a photo), scroll-lit statement, pinned "first visit" steps, before/after, counters, cursor + magnetic | skin/aesthetic, dental-cosmetic, hair clinics, premium salons |
| `02-ai-shader` | Live WebGL domain-warp gradient hero, scramble word rotator, sticky stacking cards, horizontal "lead flow", pricing, FAQ | AI agencies, SaaS, startups, digital agencies, tech freelancers |
| `03-bridal-editorial` | Light editorial, name preloader, arched clip-path hero, rotating badge, hover-image menu, parallax lookbook, packages, date form → WhatsApp | bridal makeup, salons, mehendi, boutiques, jewellers, florists |
| `04-restaurant-ember` | Warm dark, ember particles over a dish, dish marquee, pinned rotating-plate scenes with background tint, menu with leaders, circle-reveal gallery | restaurants, cafes, bakeries, cloud kitchens, caterers, bars |
| `05-fitness-overdrive` | Black + volt, giant kinetic type that drifts on scroll, tilted marquee band, pinned programs with outline numbers + wipes, counters, plans, trial form | gyms, CrossFit, martial arts, dance, sports academies, coaching |
| `06-realestate-zoom` | Stone + bronze, arched frame that zooms to full screen while pinned, canvas walkthrough sequence, amenities grid, location times, RERA footer | real estate, builders, interior designers, architects, hotels, homestays |

Placeholders shared by all: `BUSINESS_NAME, AREA, CITY, ADDRESS, PHONE, PHONE_E164, WHATSAPP_E164, EMAIL,
SITE_URL, INSTAGRAM_URL, MAP_QUERY, MAPS_LINK, HOURS, HOURS_SHORT, HOURS_SCHEMA, GOOGLE_RATING,
REVIEW_COUNT, CREDIT`. Template-specific keys are in `templates/sample-data/<template>.json`.
`PHONE_E164` / `WHATSAPP_E164` = country code + number, digits only (e.g. `919812345678`).

Stock media in the starters: Unsplash and Pexels photos and one Pexels video, all free for commercial use.
Replace with the client's own media whenever possible (it converts better and avoids look-alike sites).

---

## Build rules (follow every time)

**Structure**
- One `index.html`: CSS in one `<style>`, JS in one `<script>` at the end. Images can be remote URLs or an `img/` folder next to it.
- Libraries (pinned, `defer`): `gsap@3.12.5` (gsap.min.js + ScrollTrigger.min.js) and `lenis@1.1.13` from jsDelivr. Three.js (`three@0.160.0`, import map) only for a real 3D product.
- Run code inside `DOMContentLoaded`; set `RM`, `FINE`, `MOBILE`, `G` first (recipe R0).

**Never break the page**
- Content visible without JS: hide-for-animation styles only under `.gs` (added after GSAP loads).
- `prefers-reduced-motion: reduce` → no Lenis, no pinning, no particles/shader loop/video, final states shown.
- Phones (< 900 px): pinned scenes become stacked lists; horizontal pin becomes a native swipe row; no cursor, no magnetic.
- Every rAF loop pauses off-screen (IntersectionObserver) and on hidden tabs.
- Video: desktop only, after `load`, muted/loop/playsinline, ≤ 4 MB, poster image first, skip on `saveData`.

**Speed**
- First load ≤ 2 MB on mobile. Hero image with `srcset` (800 px + 1600 px), `fetchpriority="high"`, matching `preload … imagesrcset`.
- All other images `loading="lazy" decoding="async"` with width/height. Unsplash: `?w=900&q=60&auto=format&fit=crop`; Pexels: `?auto=compress&cs=tinysrgb&w=900`.
- Max 2 font families, `display=swap`. Canvas DPR ≤ 1.5 on phones; shader at 45–70% resolution.
- Animate only transform, opacity, clip-path, CSS variables. To animate a clip-path *shape* (like an arch growing), tween CSS variables inside it (R11), not the clip-path string.

**Conversion & trust**
- Floating WhatsApp button; `tel:` links; WhatsApp links built in JS from `data-wa="message"` (R22) with an `href` fallback.
- Google Map embed lazy-loaded + "Get directions" link.
- Correct JSON-LD type, OG tags, canonical, favicon, theme-color.
- Industry legal lines in the footer (see quality-bar §2). No fake reviews, numbers, awards, degrees, or staff photos.

**Accessibility**
- Contrast ≥ 4.5:1 on every frame of a video/shader hero (add a gradient overlay). One H1. Split headings keep `aria-label`.
- Visible focus, skip link, labelled form fields, range input for sliders, decorative canvases `aria-hidden`.

---

## Common fixes
| Symptom | Fix |
|---|---|
| Page scrolls sideways on phone | A rotated/scaled band or pinned element overflows: wrap it in `overflow:hidden` (or `overflow:clip`) container. |
| Pinned section jumps or leaves a gap | Images inside loaded late: give them width/height, call `ScrollTrigger.refresh()` after `load`. |
| Text invisible until scroll on mobile | A `data-reveal` element below a pin: use `ScrollTrigger.batch` with `start:'top 90%'`, or remove reveal for that element. |
| Lenis + anchor links don't move | Use `lenis.scrollTo(target)` on click (R0 does this). |
| Clip-path animation jumps | Use CSS-variable clip-path (R11). |
| Numbers stuck at 0 | `data-count` must be a plain number (no commas or "+"). Put "+" outside the element. |
| Shader is black | WebGL unavailable → it removes itself and the CSS fallback shows; check the fallback gradient is visible. |
| Video doesn't play on iPhone | Needs `muted playsinline` and an H.264 MP4; Low Power Mode blocks autoplay, so the poster must look good alone. |
| wrangler crashes on Termux | See Step 6 (proot Ubuntu or dashboard upload). |

---

## Talking to the user
Ishant works from his phone and prefers short, simple steps (English or Hinglish). After building: give the
live link (or preview command), a 3-line summary of the look, the list of placeholders still needed from the
client, and one suggested next action. Don't paste the whole HTML into chat.
