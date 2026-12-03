# motion-website · an Antigravity skill for cinematic business websites

A skill (instruction pack) for **Google Antigravity** that teaches the agent to design and build premium
animated "motion" websites: full-screen video and WebGL shader heroes, dark and glass looks, kinetic
typography, pinned scroll stories, horizontal scroll, scroll-scrubbed image sequences. Every site is a
single fast `index.html` (GSAP + ScrollTrigger + Lenis from a CDN, no build step) that works on cheap
Android phones and deploys free to Cloudflare Pages.

Made by **Tech Ishant** for building websites that local businesses (clinics, salons, restaurants, gyms,
real estate, studios, startups) are happy to pay ₹20,000–30,000 for. All designs, directions and code here
are original.

## What's inside
```
motion-website/
├── SKILL.md                      ← the agent reads this first (workflow + design-director method)
├── README.md                     ← this file
├── references/
│   ├── directions.md             ← 108 original design directions (industry × mood × hero × type × colour)
│   ├── motion-recipes.md         ← 23 tested copy-paste effects (R0–R22) with mobile + reduced-motion fallbacks
│   └── quality-bar.md            ← the ₹20–30k checklist + client handover kit
├── templates/
│   ├── 01-clinic-noir/           ← dark cinematic video hero (skin / aesthetic clinics)
│   ├── 02-ai-shader/             ← live WebGL gradient (AI agency / SaaS)
│   ├── 03-bridal-editorial/      ← light editorial with preloader (bridal / salon)
│   ├── 04-restaurant-ember/      ← ember particles + pinned dish scenes (restaurants / cafes)
│   ├── 05-fitness-overdrive/     ← kinetic type + pinned programs (gyms / coaching)
│   ├── 06-realestate-zoom/       ← zoom-through hero + walkthrough sequence (real estate / interiors)
│   └── sample-data/              ← example data files (fictional "Sample" businesses)
└── scripts/
    └── fill.mjs                  ← fills {{PLACEHOLDERS}} from a JSON file
```

## Install (Antigravity on your phone, Termux)

1. Get the files onto the phone:
   ```bash
   pkg install git
   git clone https://github.com/ishanttegor7-png/motion-website.git
   ```
2. Copy the folder to **one** of these places:
   - **This project only** (workspace skill): inside your project folder
     ```bash
     mkdir -p .agents/skills
     cp -r ~/motion-website .agents/skills/motion-website
     ```
   - **Every project** (global skill):
     ```bash
     mkdir -p ~/.gemini/config/skills
     cp -r ~/motion-website ~/.gemini/config/skills/motion-website
     ```
   The folder name must stay `motion-website` and `SKILL.md` must be directly inside it.
   (If your Antigravity version uses a different skills folder, check its docs and copy it there.)
3. Restart Antigravity (or start a new chat). Ask: *"Which skills do you have?"* — `motion-website` should be listed.
4. To update later: `cd ~/motion-website && git pull`, then copy it again.

### Deploying from the phone
Stock `wrangler` does not run in plain Termux (it fails with `Unsupported platform: android arm64 LE`).
Use an Ubuntu container inside Termux:
```bash
pkg install proot-distro
proot-distro install ubuntu
proot-distro login ubuntu
apt update && apt install -y nodejs npm
npx wrangler login            # or export CLOUDFLARE_API_TOKEN=... (token with Cloudflare Pages: Edit)
npx wrangler pages project create my-client --production-branch=main
npx wrangler pages deploy ./my-client-site --project-name=my-client --branch=main
```
No terminal? Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets** → upload the site folder or a zip.

## Example prompts (simple English or Hinglish)

- *"Use the motion-website skill. Make a premium dark website for a skin clinic in Andheri West, Mumbai. Doctor name and number I'll give later, put placeholders."*
- *"Ek cinematic website banao meri cafe client ke liye — 'Brew Theory', Thane. Warm look, menu section, WhatsApp pe table booking. Photos abhi stock use karo."*
- *"Bridal makeup artist ke liye editorial style site chahiye, light colours, Instagram link, date check form WhatsApp pe."*
- *"Pick 3 directions from directions.md for a dental clinic and show me the creative brief for each. Don't code yet."*
- *"Is gym template ko volt green ki jagah red aur black mein kar do, aur hero headline Hindi mein: 'Har din thoda strong'."*
- *"Invent a brand-new direction for a jewellery shop in Zaveri Bazaar using the design director method. Something nobody else in Mumbai has."*
- *"Run the quality bar checklist on my site and fix everything that fails."*
- *"Deploy this site to Cloudflare Pages as 'sharma-dental' and give me the link."*
- *"Client ko handover karna hai — handover kit ready karo (edit guide, what's included, Google setup steps)."*

## Rules the skill enforces
- No fake reviews, ratings, numbers, awards, degrees or staff photos. Missing info stays a visible placeholder.
- Industry legal lines (doctor registration, RERA, FSSAI, SEBI/IRDAI disclaimers) in the footer.
- Fast on a low-end phone: first load under 2 MB, video and heavy effects only on desktop, reduced-motion respected.
- WhatsApp and call buttons everywhere, Google Map, SEO and share tags, favicon.

## Credits & licence
Code, directions and copy are original. Starter templates use free stock media from
[Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/) (free for commercial use);
replace them with the client's own photos for real projects. Libraries: GSAP, Lenis, Three.js (each under its own licence).
Add a `LICENSE` file of your choice before making the repo public.
