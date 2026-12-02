# Design Directions Library

108 original directions. Each is a starting point, not a template to copy pixel for pixel. Pick one whose
**For** line fits the client, or combine two (take the hero of one and the palette of another), or invent
a new one with the Design Director method in SKILL.md.

How to read an entry:
- **For**: industries it suits best · **Mood**: three words for the feeling
- **Hero**: what the first screen looks and moves like · **BG**: background technique (desktop → mobile fallback)
- **Type**: Google Fonts pairing (display / body) · **Palette**: bg, text, accent, support (hex)
- **Signature**: the one interaction people remember · **Flow**: section order after the hero
- **Base**: closest starter in `templates/` (copy it, then change what the entry says)

Recipe codes (R0 to R22) refer to `references/motion-recipes.md`.

---

## A. Health & care

### 001 · Velvet Hour
- **For:** skin & aesthetic clinics, cosmetic dermatology · **Mood:** hushed, expensive, calm-dark
- **Hero:** slow silk/ink video tinted champagne, serif headline rises word by word (R1, R4)
- **BG:** video on desktop → darkened photo poster on mobile + grain (R12)
- **Type:** Instrument Serif / Inter Tight · **Palette:** #0C0B0D #EEE7DF #C8A27C #A39A91
- **Signature:** statement paragraph whose words light up as you scroll
- **Flow:** statement → treatments (glass cards) → pinned first-visit steps → before/after → doctor + counters → reviews → map → CTA
- **Base:** 01

### 002 · Porcelain Lab
- **For:** dermatology, trichology, diagnostic skin labs · **Mood:** clinical, bright, precise
- **Hero:** white field with a slowly rotating 3D glass droplet (Three.js, R2 alt) and thin hairline grid
- **BG:** Three.js on desktop → static PNG render of the droplet on mobile
- **Type:** Instrument Sans / IBM Plex Mono labels · **Palette:** #F7F8FA #12161C #3A7BFF #C9D3E0
- **Signature:** "skin layer" scroll scene: three stacked translucent planes separate as you scroll (R7)
- **Flow:** concerns picker (chips) → treatments → technology (honest, no brand claims) → doctor → FAQ → map
- **Base:** 01 (swap to light palette)

### 003 · Bright Bite
- **For:** family dental clinics · **Mood:** friendly, clean, reassuring
- **Hero:** split screen: left headline, right a rounded image that softly bounces in; mint blob behind morphs slowly (SVG path morph)
- **BG:** CSS animated blob → static blob on reduced motion
- **Type:** Plus Jakarta Sans / Plus Jakarta Sans · **Palette:** #F4FBF8 #0F2A2A #19B38A #FFD166
- **Signature:** "first visit" timeline with a tooth-shaped progress icon travelling down the line
- **Flow:** services grid → why us (3 icons) → first visit timeline → dentist cards → insurance/payment notes → reviews → map
- **Base:** 03 (light) restyled

### 004 · Smile Theatre
- **For:** cosmetic dentistry, aligners, implants · **Mood:** confident, glossy, modern
- **Hero:** big before/after slider as the hero itself, with headline over a frosted bar (R15)
- **BG:** solid deep teal with a soft radial light following the cursor (desktop only)
- **Type:** Sora / Inter · **Palette:** #062A30 #EAF7F6 #5CE1C6 #F2C14E
- **Signature:** case carousel: each case is a draggable comparison (consented photos only)
- **Flow:** treatments → how aligners work (pinned 3-step) → cases → finance options → dentist → book
- **Base:** 01 + R15

### 005 · Motion Mend
- **For:** physiotherapy, sports rehab, chiropractic · **Mood:** energetic, clinical, hopeful
- **Hero:** line-drawn human figure (SVG stroke) draws itself, then joints glow in accent (R18 stroke draw)
- **BG:** off-white with faint anatomical grid
- **Type:** Archivo / Archivo · **Palette:** #F5F3EE #1B1B1B #FF5A36 #2D6CDF
- **Signature:** body map: tap a joint (knee, back, shoulder) to see the conditions treated there
- **Flow:** body map → programs → pinned "recovery path" (week 1/4/8) → team → reviews → map
- **Base:** 05 restyled light

### 006 · Clear Sight
- **For:** eye clinics, opticians, LASIK centres · **Mood:** precise, airy, trustworthy
- **Hero:** a circular iris-like shader (radial noise) that dilates as you scroll; headline centred
- **BG:** WebGL radial shader (R2 variant) → CSS radial gradient on mobile
- **Type:** Manrope / Manrope · **Palette:** #F2F6FA #0B1F33 #2F80ED #9BC4F2
- **Signature:** blur-to-sharp text: section headings start blurred and focus as they enter
- **Flow:** services → technology → pinned "your eye test" steps → doctors → frames gallery → map
- **Base:** 02 (light palette)

### 007 · Little Steps
- **For:** paediatric clinics, child development, speech therapy · **Mood:** soft, playful, safe
- **Hero:** paper-cut layers (hills, sun, clouds) with gentle parallax on scroll and tilt on phone
- **BG:** layered SVG shapes (2.5D parallax) → flat on reduced motion
- **Type:** Fredoka / Nunito · **Palette:** #FFF8EF #2E2A4F #FF8A5B #7BC6CC
- **Signature:** growth chart: a measuring tape slides out with clinic milestones
- **Flow:** what we treat → meet the doctors → what to expect → vaccination info → parent reviews → map
- **Base:** 03 restyled

### 008 · Gentle Dawn
- **For:** IVF, fertility, gynaecology, maternity · **Mood:** tender, warm, private
- **Hero:** blush-to-peach gradient "sunrise" that brightens on load; slow floating soft orbs (R3 particles, very few)
- **BG:** canvas orbs → static gradient on mobile
- **Type:** Fraunces (soft) / DM Sans · **Palette:** #FFF5F1 #3B2A2F #E2856E #F5C6A5
- **Signature:** journey path that curves through the page connecting each stage
- **Flow:** journey path → treatments → doctor credentials → counselling & privacy note → FAQs → contact (WhatsApp first)
- **Base:** 03

### 009 · Root & Rasa
- **For:** Ayurveda, Panchakarma, wellness retreats · **Mood:** earthy, ancient, grounded
- **Hero:** full-bleed slow video of oil pour or herbs; Devanagari accent word beside English headline
- **BG:** video desktop → poster mobile, warm grain
- **Type:** Gloock / Mukta (Tiro Devanagari Hindi accent) · **Palette:** #1E1A12 #EFE4CF #C58B3B #6E7B4A
- **Signature:** dosha selector (Vata/Pitta/Kapha) cross-fades imagery and suggested therapies
- **Flow:** philosophy → therapies (horizontal scroll) → retreat packages → vaidya profile → stay & food → map
- **Base:** 01 + R8

### 010 · Quiet Room
- **For:** psychologists, therapists, counsellors · **Mood:** calm, safe, human
- **Hero:** almost static: one sentence in large serif, a slow breathing circle (4-7-8 breathing animation)
- **BG:** flat sand colour, no images of people
- **Type:** Newsreader / Figtree · **Palette:** #EFEAE2 #2B2A28 #6C8A7B #C9B9A3
- **Signature:** the breathing circle doubles as a "take a breath" micro-tool
- **Flow:** who I help → approach → session formats & fees → first session → confidentiality → book (form)
- **Base:** 03 restyled, motion reduced by design

### 011 · Lab Pulse
- **For:** diagnostic labs, pathology, health check-up packages · **Mood:** efficient, data-clean, modern
- **Hero:** ECG-like line that draws across the screen and becomes the underline of the headline
- **BG:** white with a moving dotted data grid (canvas, low density)
- **Type:** Space Grotesk / Inter · **Palette:** #FFFFFF #0C1B2A #E63946 #1D9BF0
- **Signature:** package comparison table with sticky header and counting prices (real prices only)
- **Flow:** packages → home sample collection steps → turnaround times → certifications (only real ones) → centres map
- **Base:** 02 (light)

### 012 · Crown Studio
- **For:** hair transplant, hair restoration clinics · **Mood:** masculine, premium, discreet
- **Hero:** macro hair-texture video in monochrome with bronze light sweep across the headline
- **BG:** video → poster; light-sweep is CSS gradient animation
- **Type:** Bricolage Grotesque / Inter · **Palette:** #0E0F10 #ECE9E4 #B98A52 #4A4E52
- **Signature:** graft density visualiser: dots fill a scalp outline as you scroll (illustrative, labelled)
- **Flow:** techniques → process (pinned) → results (consented only) → surgeon → cost factors → consult
- **Base:** 01

### 013 · Paw Haven
- **For:** veterinary clinics, pet grooming, pet boarding · **Mood:** cheerful, caring, bouncy
- **Hero:** big rounded headline, pet photos in organic blob masks that wobble on hover
- **BG:** cream with scattered paw-print SVG pattern drifting slowly
- **Type:** Baloo 2 / Nunito · **Palette:** #FFF6E9 #2B2B2B #FF7A45 #3BB273
- **Signature:** cursor becomes a paw on desktop; marquee of pet names from real clients
- **Flow:** services → emergency hours band → team → grooming menu → happy pets gallery → map
- **Base:** 03

---

## B. Beauty & personal care

### 014 · Ivory Atelier
- **For:** bridal makeup artists, luxury salons · **Mood:** editorial, romantic, light
- **Hero:** arched portrait revealed with a clip-path curtain after a name preloader; rotating circular badge
- **BG:** ivory paper, no texture
- **Type:** Cormorant Garamond / Manrope · **Palette:** #F4EEE6 #23140F #B4533F #A98547
- **Signature:** service menu where a floating arched photo follows the cursor
- **Flow:** marquee of events → menu → lookbook (parallax columns) → packages → process → quotes → date form → map
- **Base:** 03

### 015 · Sindoor Noir
- **For:** bridal studios, couture makeup, high-end mehendi · **Mood:** dramatic, red-gold, regal
- **Hero:** black stage; a red silk video ribbon; gold foil headline shimmers (CSS background-position sweep)
- **BG:** video → poster; gold shimmer disabled on reduced motion
- **Type:** Playfair Display / Jost · **Palette:** #0D0807 #F3E6D3 #B3121B #D4A64A
- **Signature:** horizontal "bride stories" film strip with chapter numbers
- **Flow:** stories → services → trial process → packages → press (only real) → booking calendar → map
- **Base:** 01 + R8

### 016 · Salon Swatch
- **For:** hair salons, colour studios · **Mood:** fashion, bold, playful
- **Hero:** six colour-swatch columns slide up in sequence, each holding a hair photo; headline over them
- **BG:** swatch columns (CSS), each column parallaxes at its own speed
- **Type:** Syne / Inter · **Palette:** #111111 #FAFAFA #FF4F8B #FFB400
- **Signature:** colour picker: tap a shade to recolour the accent of the whole page
- **Flow:** services by length → colour menu → stylists → before/after → price list → book
- **Base:** 05 restyled

### 017 · Steam & Stone
- **For:** day spas, massage centres, hammams · **Mood:** slow, warm, sensory
- **Hero:** steam particles rising over a stone texture photo; long fade-in, nothing fast (R3)
- **BG:** canvas steam → static photo on mobile
- **Type:** Marcellus / Figtree · **Palette:** #1A1714 #EDE3D6 #B08D6A #5F6B5A
- **Signature:** "choose your hour" ritual builder: pick duration + oil, see the ritual described
- **Flow:** rituals → builder → couples suite → gift cards → hygiene → book
- **Base:** 04 (embers → steam)

### 018 · Glow Kit
- **For:** freelance makeup artists, party makeup · **Mood:** pink, glossy, Gen-Z
- **Hero:** sticker-collage hero: photos in tilted polaroids drop in with bounce, glitter dots twinkle
- **BG:** pastel gradient mesh (CSS) → same, static
- **Type:** Unbounded / Outfit · **Palette:** #FFE9F2 #2A1033 #FF3D8B #8A5CFF
- **Signature:** draggable polaroids (desktop) that snap back
- **Flow:** looks → services → kit brands used → pricing → Instagram grid → book on WhatsApp
- **Base:** 03

### 019 · Gilded Hands
- **For:** nail studios, lash and brow bars · **Mood:** chic, precise, playful-luxe
- **Hero:** extreme close-up macro photo zooms out on scroll to reveal the full studio (R11 zoom)
- **BG:** scroll-zoom image → simple fade on mobile
- **Type:** Italiana / Albert Sans · **Palette:** #F6F0EB #1C1917 #C9A27E #E7C6C1
- **Signature:** nail-shape selector (almond, square, coffin) animates a single SVG nail
- **Flow:** services → designs gallery (masonry) → hygiene → price list → book
- **Base:** 06 (zoom hero)

### 020 · Fade Room
- **For:** barbershops, men's grooming lounges · **Mood:** gritty, cool, urban
- **Hero:** black-and-white clipper video; headline in condensed caps with a striped pole marquee
- **BG:** video → poster; diagonal stripe marquee (CSS)
- **Type:** Bebas Neue / Inter · **Palette:** #0B0B0B #F1EFEA #C1272D #1D4ED8
- **Signature:** "pick your cut" grid with hover-play micro clips (desktop)
- **Flow:** cuts → beard → barbers → walk-in board (hours) → prices → map
- **Base:** 05

### 021 · Henna Line
- **For:** mehendi artists · **Mood:** intricate, festive, handmade
- **Hero:** a mehendi motif draws itself in SVG stroke across the screen (R18)
- **BG:** warm cream with paper grain
- **Type:** Yeseva One / Work Sans · **Palette:** #F8EFE2 #3A2414 #8C3B1E #C8913F
- **Signature:** pattern gallery where each design "draws" when it scrolls into view
- **Flow:** designs → bridal packages → guest mehendi → events covered → booking form
- **Base:** 03

### 022 · Ink & Needle
- **For:** tattoo studios, piercing · **Mood:** dark, artistic, rebellious
- **Hero:** custom cursor acts as a torch revealing flash art hidden in a dark canvas (cursor spotlight mask)
- **BG:** CSS radial mask following cursor → full image on mobile
- **Type:** Rubik Mono One / IBM Plex Sans · **Palette:** #0A0A0A #E8E4DC #D7263D #3A3A3A
- **Signature:** spotlight reveal of flash sheets
- **Flow:** artists → flash → aftercare → booking rules (deposit, age) → studio hygiene → map
- **Base:** 05

### 023 · Brow Theory
- **For:** brow, microblading and skin-studio specialists · **Mood:** minimal, geometric, soft
- **Hero:** golden-ratio lines draw over a face illustration (no real faces implied as clients)
- **BG:** SVG line draw on blush paper
- **Type:** Tenor Sans / Hanken Grotesk · **Palette:** #FBF4F0 #2A2321 #B9806B #D8C3B6
- **Signature:** mapping lines animate on scroll in the "process" section
- **Flow:** services → process → healing timeline → aftercare → prices → book
- **Base:** 03

---

## C. Food & drink

### 024 · Ember Table
- **For:** Indian restaurants, grills, tandoor houses · **Mood:** warm, smoky, generous
- **Hero:** dark dish photo with slow Ken Burns and rising ember particles (R3)
- **BG:** canvas embers → none on reduced motion
- **Type:** DM Serif Display / Outfit · **Palette:** #120B07 #F5E9D8 #E0782F #F2B544
- **Signature:** pinned scene where signature dishes rotate in on round plates while the background tint changes
- **Flow:** dish marquee → signatures (pinned) → menu with leaders → space gallery (circle reveals) → visit + map
- **Base:** 04

### 025 · Tiffin Tin
- **For:** South Indian tiffin, Udupi, breakfast cafes · **Mood:** nostalgic, bright, home-style
- **Hero:** banana-leaf green band; stainless-steel tiffin layers stack up on load (CSS 3D)
- **BG:** leaf-vein SVG pattern, gentle parallax
- **Type:** Rozha One / Mukta · **Palette:** #FFFBF1 #1F2A1C #2E7D32 #F9A825
- **Signature:** tiffin layers open on scroll revealing menu categories
- **Flow:** today's specials → menu (tiffin layers) → timings → filter-coffee story → map
- **Base:** 04 (light)

### 026 · Third Wave
- **For:** specialty coffee cafes, roasteries · **Mood:** crafted, calm, slightly nerdy
- **Hero:** top-down coffee pour video; origin coordinates typed in mono beside the headline
- **BG:** video → poster; mono "typewriter" line
- **Type:** Fraunces / IBM Plex Mono · **Palette:** #F3ECE2 #2B1D14 #A0522D #6B8F71
- **Signature:** brew-guide stepper (V60/aeropress) with timer animation
- **Flow:** menu → beans (origin cards) → brew guides → space → events → map
- **Base:** 04

### 027 · Sunday Crumb
- **For:** bakeries, patisseries, home bakers · **Mood:** sweet, sunny, handmade
- **Hero:** croissant photo with flour-dust particles drifting down; headline in friendly serif
- **BG:** canvas particles (light, few) → static
- **Type:** Young Serif / Figtree · **Palette:** #FFF4E3 #3B2416 #E08E45 #F6C6A8
- **Signature:** "today's bake" board that flips like a cafe chalk sign (split-flap, R19-style)
- **Flow:** today's bake → cakes (custom order form) → breads → hampers → pickup/delivery → map
- **Base:** 04 (light)

### 028 · Midnight Box
- **For:** cloud kitchens, delivery-only brands · **Mood:** loud, fast, neon
- **Hero:** delivery box drops into frame with a bounce; neon headline flickers once
- **BG:** dark with neon glow grid (CSS), no heavy media
- **Type:** Dela Gothic One / Rubik · **Palette:** #0D0B1A #FFFFFF #FF2E63 #08D9D6
- **Signature:** sticky "Order on Swiggy / Zomato" dock that bounces when you pass a dish
- **Flow:** bestsellers (big cards) → combos → late-night hours → kitchen hygiene → order links
- **Base:** 05

### 029 · Chaat Street
- **For:** chaat, street food, quick-service snacks · **Mood:** chaotic-fun, colourful, Bombay
- **Hero:** hand-painted signboard style headline; ingredients (onion, chutney drops) burst from centre
- **BG:** yellow with halftone dots, burst particles on load only
- **Type:** Shrikhand / Poppins · **Palette:** #FFD23F #1A1A1A #EE4266 #3BCEAC
- **Signature:** "build your plate" toggles that stack illustrated toppings
- **Flow:** menu → build your plate → party orders → outlets → map
- **Base:** 05 (light, colourful)

### 030 · Mithai House
- **For:** sweet shops, dry-fruit stores, festive gifting · **Mood:** festive, gold, heritage
- **Hero:** silver-leaf (vark) shimmer over a dark plate of sweets; diya-glow vignette
- **BG:** photo + CSS shimmer → static
- **Type:** Cinzel / Mukta · **Palette:** #2A0E12 #F7E7C6 #D4A24C #8E1B2C
- **Signature:** festival countdown band (Diwali/Rakhi) with gift-box configurator
- **Flow:** bestsellers → gift boxes → corporate gifting form → heritage story → stores map
- **Base:** 04

### 031 · Copper Tap
- **For:** brewpubs, bars, lounges · **Mood:** moody, social, after-dark
- **Hero:** full-screen video of a pour with copper light leaks; event of the night in a ticker
- **BG:** video → poster; light-leak overlay (CSS blend)
- **Type:** Big Shoulders Display / Inter · **Palette:** #0F0D0B #F2E8DC #C97B3C #3E6B5A
- **Signature:** tap list with ABV bars filling on scroll
- **Flow:** tap list → food → events calendar → private parties → age/ID note → map
- **Base:** 04

### 032 · Banquet Bloom
- **For:** caterers, wedding catering, tiffin services · **Mood:** abundant, elegant, organised
- **Hero:** overhead buffet photo assembles from a grid of tiles (mosaic assemble on load)
- **BG:** tile mosaic → single image on mobile
- **Type:** Playfair Display / Manrope · **Palette:** #FAF6EF #2D2A26 #A4442F #6B8E4E
- **Signature:** menu builder by headcount (veg/non-veg toggles), sends to WhatsApp
- **Flow:** cuisines → sample menus → menu builder → events served → kitchen → enquiry
- **Base:** 03

### 033 · Green Pulse
- **For:** juice bars, salad and bowl cafes, healthy meal plans · **Mood:** fresh, crisp, clean
- **Hero:** fruit slices float and rotate gently in 3D space (CSS 3D transforms) around the headline
- **BG:** mint white, floating fruits → static arrangement on mobile
- **Type:** Lexend / Lexend · **Palette:** #F3FFF6 #10261A #22C55E #FDBA35
- **Signature:** macro counter on each bowl that counts up when in view
- **Flow:** bowls → meal plans → nutrition → subscriptions → order
- **Base:** 02 (light)

### 034 · Wood-Fire 900
- **For:** pizzerias, Italian trattorias · **Mood:** rustic, hot, convivial
- **Hero:** oven-mouth glow (radial shader in orange) with the pizza sliding in on scroll
- **BG:** WebGL heat shimmer (R2 warm) → CSS radial glow
- **Type:** Abril Fatface / Work Sans · **Palette:** #1B0F0A #FBEBDD #E4572E #4C9F38
- **Signature:** pizza builder; toppings drop onto the base
- **Flow:** pizzas → builder → dough story → sides → order/reserve
- **Base:** 04

### 035 · Kettle & Kulhad
- **For:** chai cafes, tea rooms, tea brands · **Mood:** cosy, rainy-day, local
- **Hero:** rain on glass (canvas drops) over a warm chai photo; Hinglish headline
- **BG:** canvas raindrops → static photo
- **Type:** Eczar / Hind · **Palette:** #2A1B12 #F5E6D3 #C9772B #7A8B5A
- **Signature:** pour animation on the "menu" heading (SVG fill rising)
- **Flow:** menu → snacks → franchise (if real) → outlets → map
- **Base:** 04

### 036 · Omakase Line
- **For:** Japanese, pan-Asian, fine dining · **Mood:** minimal, ceremonial, precise
- **Hero:** one dish centred on black, a single horizontal brush stroke wipes the headline in
- **BG:** black, SVG brush mask reveal
- **Type:** Noto Serif JP / Inter · **Palette:** #0A0A0A #F2EFE9 #B0342F #8A8378
- **Signature:** tasting menu revealed course by course in a pinned scroll
- **Flow:** chef → tasting courses (pinned) → sake/drinks → reservations policy → map
- **Base:** 04

### 037 · Morning Shift
- **For:** all-day cafes, brunch spots · **Mood:** sunny, social, airy
- **Hero:** sun position moves across the page as you scroll, changing the light colour (time-of-day scroll)
- **BG:** gradient sky that shifts dawn → noon → dusk with scroll
- **Type:** Gloock / Instrument Sans · **Palette:** #FFF7EC #2B2118 #F28C28 #7FB7BE
- **Signature:** menu sections tied to time: breakfast at "dawn", drinks at "dusk"
- **Flow:** breakfast → lunch → evening → space → events → map
- **Base:** 04 (light)

---

## D. Fitness, sport & movement

### 038 · Overdrive
- **For:** gyms, strength coaching · **Mood:** loud, gritty, motivating
- **Hero:** three giant uppercase lines slam in and drift apart on scroll (kinetic type) over a grayscale photo
- **BG:** photo + grain; volt band marquee
- **Type:** Anton / Inter · **Palette:** #0A0A0A #F4F4F0 #D4FF3F #9A9A92
- **Signature:** pinned program scenes with outline numbers and clip-path image wipes
- **Flow:** band → philosophy (words light up) → programs → stats → coaches → plans → trial form
- **Base:** 05

### 039 · Still Water
- **For:** yoga studios, meditation, breathwork · **Mood:** serene, airy, slow
- **Hero:** water-ripple shader (R2 variant) reacting softly to the cursor; headline in thin serif
- **BG:** WebGL ripple → soft gradient on mobile
- **Type:** Cormorant / Albert Sans · **Palette:** #EEF1EC #23302A #7FA38C #D9C6A5
- **Signature:** class timetable that fades in by day tabs; breathing pacer in the hero
- **Flow:** styles → teachers → timetable → retreats → pricing → map
- **Base:** 02 (light, calm)

### 040 · Core Line
- **For:** Pilates and reformer studios, barre · **Mood:** sculpted, light, elegant
- **Hero:** a single continuous line traces a reformer silhouette, then morphs into the logo (R18)
- **BG:** pale clay, line draw
- **Type:** Italiana / Jost · **Palette:** #F3EEE8 #2A2624 #C08B6E #A9B4A2
- **Signature:** sticky stacking cards for class types (R17)
- **Flow:** classes → instructors → intro offer → timetable → studio → map
- **Base:** 02 + R17

### 041 · Dojo Ink
- **For:** martial arts, MMA, karate, kids self-defence · **Mood:** disciplined, sharp, bold
- **Hero:** sumi-ink splash video (or SVG) behind kanji-style stroke headline
- **BG:** ink video → poster
- **Type:** Teko / Barlow · **Palette:** #F2EFE8 #0E0E0E #C8102E #6B6B6B
- **Signature:** belt-progress timeline coloured by belt
- **Flow:** programs by age → belts → instructors → schedule → trial
- **Base:** 05 (light)

### 042 · Floor Fever
- **For:** dance studios, Bollywood/hip-hop classes · **Mood:** rhythmic, colourful, fun
- **Hero:** words bounce to a beat (CSS keyframes in tempo), coloured spotlights sweep the background
- **BG:** CSS conic spotlights → static gradient
- **Type:** Climate Crisis or Syne / Outfit · **Palette:** #140A26 #FFFFFF #FF3EA5 #FFD400
- **Signature:** style picker that recolours the page per dance style
- **Flow:** styles → batches by age → showcase videos → instructors → fees → enrol
- **Base:** 02

### 043 · Engine Room
- **For:** CrossFit, HIIT boxes, functional training · **Mood:** industrial, raw, intense
- **Hero:** WOD board: today's workout typed like a terminal, timer counting up
- **BG:** concrete photo darkened + grain
- **Type:** Chakra Petch / Inter · **Palette:** #121212 #EDEDED #FF6B00 #3D3D3D
- **Signature:** live-style interval timer component visitors can actually use
- **Flow:** WOD → classes → coaches → onboarding → membership → trial
- **Base:** 05

### 044 · Pitch Perfect
- **For:** cricket/football academies, sports coaching · **Mood:** sporty, aspirational, crisp
- **Hero:** ball trajectory arc draws across the screen and lands on the CTA (SVG path + motion)
- **BG:** pitch green with mowing stripes (CSS)
- **Type:** Barlow Condensed / Barlow · **Palette:** #0E3B2E #F5F5F0 #F2C230 #FFFFFF
- **Signature:** age-group selector that swaps training plans
- **Flow:** programs → coaches (real credentials) → facilities → fees → trial day
- **Base:** 05

### 045 · Lap Lane
- **For:** swimming schools, aquatic centres · **Mood:** fresh, splashy, safe
- **Hero:** caustic water-light shader across the page; headline wobbles slightly as if underwater
- **BG:** WebGL caustics → blue gradient
- **Type:** Urbanist / Urbanist · **Palette:** #E6F7FF #06324A #00A6ED #FFB703
- **Signature:** lane-line progress bar for each level
- **Flow:** levels → batches → coaches → safety → fees → enrol
- **Base:** 02

### 046 · Cadence
- **For:** cycling studios, running clubs, endurance coaching · **Mood:** fast, rhythmic, data-driven
- **Hero:** speed lines stream horizontally (canvas) with kph counter rising
- **BG:** canvas streaks → static
- **Type:** Saira Condensed / Inter · **Palette:** #0B0F14 #E9EEF2 #00E1A8 #FF4D6D
- **Signature:** elevation-profile chart of club routes drawn on scroll
- **Flow:** rides/runs → plans → coaches → events → join
- **Base:** 02

---

## E. Education & learning

### 047 · Rank Board
- **For:** JEE/NEET/UPSC coaching institutes · **Mood:** serious, ambitious, structured
- **Hero:** big results board flips digits (split-flap) showing real selections only, with year
- **BG:** navy with faint graph-paper grid
- **Type:** Space Grotesk / IBM Plex Sans · **Palette:** #0B1736 #F4F6FB #FFB800 #3D5AFE
- **Signature:** split-flap results counter (R19)
- **Flow:** courses → faculty → results (verified) → batch timings → fees → demo class form
- **Base:** 02 (no shader, grid)

### 048 · Passport English
- **For:** IELTS/PTE, spoken English, foreign language institutes · **Mood:** global, optimistic, clean
- **Hero:** greeting words in many languages slide past (marquee) behind the headline
- **BG:** sky gradient, plane path dotted line draws
- **Type:** Sora / Inter · **Palette:** #F4F8FF #14213D #FCA311 #4EA8DE
- **Signature:** band-score estimator quiz (5 questions) with result card
- **Flow:** courses → quiz → trainers → batches → results (real) → enrol
- **Base:** 02 (light)

### 049 · Raag Room
- **For:** music schools, vocal and instrument classes · **Mood:** soulful, warm, artistic
- **Hero:** sound-wave bars animate in rhythm; tap to play a short real sample (user-initiated audio)
- **BG:** deep plum with gold waveform canvas
- **Type:** Prata / Mukta · **Palette:** #1E0F24 #F6EADF #E2A93B #8E4585
- **Signature:** instrument picker cross-fading photo and course details
- **Flow:** instruments → teachers → grades/exams → recitals → fees → trial lesson
- **Base:** 04

### 050 · Crayon Box
- **For:** preschools, daycare, kids activity centres · **Mood:** happy, safe, colourful
- **Hero:** crayon-drawn sun and doodles draw themselves (SVG stroke), kids-safe rounded type
- **BG:** paper with scribble doodles
- **Type:** Gochi Hand (accents) / Nunito · **Palette:** #FFFDF6 #2D3142 #EF8354 #4F9D69
- **Signature:** "a day here" timeline from drop-off to pick-up
- **Flow:** programs by age → a day here → safety & staff → facilities → fees → visit form
- **Base:** 03

### 051 · Compile
- **For:** coding bootcamps, robotics, tech classes for kids · **Mood:** techy, playful, smart
- **Hero:** terminal types `hello world` then the headline appears as output
- **BG:** dark terminal with blinking cursor; matrix-like dots (very sparse)
- **Type:** JetBrains Mono / Manrope · **Palette:** #0D1117 #E6EDF3 #3FB950 #A371F7
- **Signature:** live code editor snippet visitors can run (tiny JS sandbox)
- **Flow:** tracks → projects students built (real) → mentors → schedule → fees → apply
- **Base:** 02

### 052 · Canvas Club
- **For:** art classes, pottery, craft workshops · **Mood:** messy-creative, warm, tactile
- **Hero:** paint smear reveals the headline as you move the mouse (canvas brush mask)
- **BG:** canvas texture → static smear image
- **Type:** Fraunces (wonky) / Work Sans · **Palette:** #FAF3E8 #2A2420 #E4572E #2E86AB
- **Signature:** brush reveal; gallery of student work with artist names (with permission)
- **Flow:** workshops calendar → classes → teacher → gallery → book a seat
- **Base:** 03

### 053 · Sixty-Four
- **For:** chess academies, abacus/mental-math, olympiad prep · **Mood:** strategic, crisp, monochrome
- **Hero:** chessboard tiles flip from black to white revealing the headline (grid stagger)
- **BG:** 8×8 CSS grid animation → static board
- **Type:** Libre Caslon Text / Inter · **Palette:** #F5F2EA #111111 #B08D57 #6E6E6E
- **Signature:** puzzle of the week (interactive board, one move)
- **Flow:** levels → coaches (real ratings) → tournaments → schedule → fees → trial
- **Base:** 05 (light)

### 054 · Learner Lane
- **For:** driving schools · **Mood:** practical, friendly, confident
- **Hero:** road with dashed lane lines scrolling; car icon moves forward as you scroll
- **BG:** CSS road animation tied to scroll progress
- **Type:** Lexend / Lexend · **Palette:** #F7F7F2 #1E1E24 #FFB400 #2E7DFF
- **Signature:** licence process steps as road signs
- **Flow:** courses → licence process → instructors → cars → fees → book slot
- **Base:** 05 (light)

---

## F. Property, interiors & stays

### 055 · Lumen
- **For:** premium residential projects, builders · **Mood:** architectural, calm, luxurious
- **Hero:** arched frame zooms through to full screen while pinned (R11), title fades up
- **BG:** stone paper → full-bleed photo
- **Type:** Bodoni Moda / Jost · **Palette:** #EDEAE4 #161513 #9C7A4E #C6A06B
- **Signature:** canvas walkthrough sequence of rooms scrubbed by scroll (R10)
- **Flow:** specs (RERA data) → walkthrough → amenities grid → exterior duo → location times → site-visit form
- **Base:** 06

### 056 · First Key
- **For:** affordable housing, plotted developments · **Mood:** hopeful, honest, bright
- **Hero:** key icon turns and the door "opens" (two panels slide apart) to the project photo
- **BG:** door-panel reveal → simple fade
- **Type:** Plus Jakarta Sans / Plus Jakarta Sans · **Palette:** #FFFFFF #1B2A41 #F77F00 #2A9D8F
- **Signature:** EMI estimator (clearly labelled indicative) feeding a WhatsApp enquiry
- **Flow:** configurations → price list (real) → EMI tool → amenities → location → site visit
- **Base:** 06 (light, simpler)

### 057 · Material Notes
- **For:** interior designers (residential) · **Mood:** tactile, curated, warm-minimal
- **Hero:** material swatches (wood, terrazzo, linen) tile in; hovering one shows a room using it
- **BG:** swatch grid → stacked images on mobile
- **Type:** Gloock / Instrument Sans · **Palette:** #F2EDE6 #262320 #8B6B4A #A7A08F
- **Signature:** before/after room slider (R15) for real projects
- **Flow:** projects (horizontal scroll) → process → services & fees approach → testimonials → consult form
- **Base:** 06 + R8

### 058 · Blueprint
- **For:** architects, structural engineers · **Mood:** technical, intellectual, crisp
- **Hero:** blueprint line drawing of a building draws itself, then fills with the real photo
- **BG:** dark blue grid, SVG stroke draw (R18) → photo
- **Type:** IBM Plex Serif / IBM Plex Mono · **Palette:** #0F2741 #E8EEF5 #7FB2F0 #F0B429
- **Signature:** project cards that flip from drawing to photo on hover/tap
- **Flow:** selected work → approach → services → awards (only real) → studio → contact
- **Base:** 06

### 059 · Desk & Daylight
- **For:** co-working spaces, shared offices · **Mood:** productive, social, modern
- **Hero:** isometric floor plan assembles (desks, plants, meeting rooms pop in)
- **BG:** SVG isometric illustration → static
- **Type:** Familjen Grotesk / Inter · **Palette:** #F7F5F0 #1A1A1A #3B82F6 #F59E0B
- **Signature:** plan selector (hot desk/dedicated/cabin) highlights areas on the floor plan
- **Flow:** plans → amenities → community → location → tour booking
- **Base:** 02 (light)

### 060 · Monsoon Porch
- **For:** homestays, villas, farm stays · **Mood:** slow, green, nostalgic
- **Hero:** drone-like video over hills, rain particles on desktop; Hinglish poetic line
- **BG:** video → poster; canvas rain (R3 variant)
- **Type:** Libre Baskerville / Work Sans · **Palette:** #1C2A22 #F1ECE2 #C9A86A #6F8F6E
- **Signature:** "a day here" hour-by-hour scroll with sun moving
- **Flow:** rooms → a day here → food → things to do → how to reach → book (WhatsApp/OTA)
- **Base:** 04

### 061 · Brass Key Hotel
- **For:** boutique hotels, heritage havelis · **Mood:** heritage, ornate, warm
- **Hero:** jharokha-shaped window frame reveals the courtyard on scroll (R11 with custom shape)
- **BG:** clip-path window shape
- **Type:** Cinzel / Cormorant Garamond · **Palette:** #2B1B12 #F3E7D3 #C08A3E #7A2E2E
- **Signature:** room cards with 360° drag pan (equirectangular image, canvas)
- **Flow:** rooms → dining → experiences → heritage story → location → book
- **Base:** 06

### 062 · Tideline Resort
- **For:** beach resorts, poolside villas · **Mood:** breezy, sunlit, luxurious
- **Hero:** wave shader along the bottom edge; headline floats on the "water" line
- **BG:** WebGL waves (R2 variant) → CSS wave SVG
- **Type:** Playfair Display / Outfit · **Palette:** #F6F1E7 #0F3B4C #2FA4A0 #F2A65A
- **Signature:** horizontal villa gallery with captions (R8)
- **Flow:** villas → dining → spa → offers → location → booking
- **Base:** 02 + R8

### 063 · Kitchen Craft
- **For:** modular kitchen, wardrobe and furniture makers · **Mood:** engineered, warm, practical
- **Hero:** exploded view: cabinet parts fly in and assemble (CSS 3D) into a kitchen photo
- **BG:** assembly animation → final image
- **Type:** Archivo / Archivo · **Palette:** #F4F1EC #20201E #D97706 #4B5563
- **Signature:** finish selector (laminate/acrylic/PU) recolours a kitchen SVG
- **Flow:** layouts → finishes → hardware → process & warranty → projects → visit showroom
- **Base:** 06 (light)

### 064 · Broker's Map
- **For:** real-estate brokers, rental agents · **Mood:** local, data-friendly, trustworthy
- **Hero:** stylised map of the neighbourhood draws its streets, listing pins drop in
- **BG:** SVG map draw → static map
- **Type:** Schibsted Grotesk / Inter · **Palette:** #FAFAF7 #111827 #10B981 #F59E0B
- **Signature:** filter chips (rent/buy, BHK) animate the listing grid (FLIP layout)
- **Flow:** listings → areas covered → services → owner enquiry → tenant enquiry → contact
- **Base:** 02 (light)

---

## G. Weddings, events & creative services

### 065 · Saat Phere
- **For:** wedding planners · **Mood:** celebratory, cinematic, warm
- **Hero:** marigold petals fall softly (canvas, few) over a slow-motion pheras video
- **BG:** video → poster; petals off on reduced motion
- **Type:** Playfair Display / Jost · **Palette:** #FFF8EE #3A1D12 #E8891C #B5172B
- **Signature:** pinned "wedding week" timeline: haldi → mehendi → sangeet → wedding → reception
- **Flow:** services → wedding week → real weddings → vendors network → packages → enquiry
- **Base:** 04 (light) + R7

### 066 · Frame 35
- **For:** wedding and portrait photographers · **Mood:** filmic, nostalgic, intimate
- **Hero:** film strip scrolls horizontally with light leaks; click a frame to expand
- **BG:** dark with film grain and light-leak overlays
- **Type:** Libre Caslon Text / Space Mono · **Palette:** #111010 #EEE6DA #E3A35B #6D6158
- **Signature:** gallery opens as a lightbox with swipe (keyboard + touch)
- **Flow:** stories (horizontal) → packages → how we work → testimonials → date check
- **Base:** 02 + R8

### 067 · Contact Sheet
- **For:** commercial and product photographers · **Mood:** sharp, editorial, gallery-like
- **Hero:** grid of thumbnails; cursor hover enlarges the hovered image to fill the background
- **BG:** dynamic background image swap
- **Type:** Instrument Serif / Inter · **Palette:** #F5F5F2 #0E0E0E #FF4D00 #9A9A9A
- **Signature:** hover-to-fill background (desktop), tap-to-expand on phones
- **Flow:** selected work → clients (only real) → services → studio → contact
- **Base:** 03

### 068 · Reel Cut
- **For:** videographers, film studios, ad production · **Mood:** cinematic, bold, dark
- **Hero:** showreel video fullscreen with masked headline (text acts as a window into the video)
- **BG:** video inside text mask (CSS background-clip:text with video via SVG mask) → poster text
- **Type:** Anton / Inter · **Palette:** #000000 #FFFFFF #E50914 #8C8C8C
- **Signature:** text-as-window hero
- **Flow:** reel → work (hover-play) → services → process → contact
- **Base:** 01 + R1

### 069 · Bass Drop
- **For:** DJs, live bands, event artists · **Mood:** electric, nightlife, loud
- **Hero:** audio-reactive style bars (pre-animated, no audio) pulse behind a glitch headline
- **BG:** canvas bars → static gradient
- **Type:** Monoton (logo) / Rajdhani · **Palette:** #07010F #F5F3FF #B026FF #00F0FF
- **Signature:** upcoming gigs ticker; booking form with event type
- **Flow:** mixes (embeds) → gigs → past events → rider basics → book
- **Base:** 02

### 070 · Mandap Studio
- **For:** decorators, florists, event stylists · **Mood:** lush, floral, theatrical
- **Hero:** flowers bloom (SVG petals scale/rotate) framing the headline
- **BG:** blush ivory with floral SVG corners
- **Type:** Italiana / Manrope · **Palette:** #FBF3EE #2E1F1A #C2185B #7C9A6D
- **Signature:** theme switcher (royal, pastel, boho) recolours the page and swaps gallery
- **Flow:** themes → setups gallery → packages → process → enquiry
- **Base:** 03

### 071 · Grand Hall
- **For:** banquet halls, event venues, lawns · **Mood:** grand, spacious, practical
- **Hero:** scroll-zoom from the gate photo into the hall (R11) with capacity counters
- **BG:** zoom-through photo
- **Type:** Marcellus / Figtree · **Palette:** #1A1410 #F2E9DD #C9A14A #5C4A3A
- **Signature:** capacity calculator (guests → which hall/lawn fits)
- **Flow:** spaces → capacity → catering → decor partners → availability enquiry → map
- **Base:** 06

### 072 · Petal Post
- **For:** florists, gifting studios · **Mood:** fresh, cheerful, romantic
- **Hero:** bouquet photo with petals drifting; hand-written note animates (SVG text stroke)
- **BG:** pastel with soft petal particles
- **Type:** Great Vibes (accent) / DM Sans · **Palette:** #FFF6F7 #2F2A2B #E75480 #6BA368
- **Signature:** message card composer that sends the order on WhatsApp
- **Flow:** occasions → bouquets → same-day delivery areas → corporate → order
- **Base:** 03

### 073 · Invite Press
- **For:** invitation designers, stationery, calligraphers · **Mood:** crafted, papery, delicate
- **Hero:** envelope opens and the invite card slides up with the headline printed on it
- **BG:** paper texture, CSS 3D envelope → static card
- **Type:** Mrs Saint Delafield (accent) / Cormorant Garamond · **Palette:** #F7F1E8 #2B2622 #A66E4E #B9C2A6
- **Signature:** foil-shimmer on hover over sample invites
- **Flow:** collections → custom process → digital e-invites → pricing → order
- **Base:** 03

---

## H. Retail & products

### 074 · Karat
- **For:** jewellers (gold/diamond) · **Mood:** luminous, precious, refined
- **Hero:** slowly rotating 3D ring (Three.js) with environment reflections; dark velvet background
- **BG:** Three.js → high-quality still image on mobile
- **Type:** Cormorant Garamond / Jost · **Palette:** #0E0B0A #F1E7D8 #D4AF37 #6E5B4A
- **Signature:** cursor light that sweeps reflections across product photos (CSS gradient overlay)
- **Flow:** collections → bridal → craftsmanship → certifications (BIS hallmark if real) → store visit
- **Base:** 01 + R2-3D

### 075 · Polki Story
- **For:** traditional jewellery, kundan/polki, temple jewellery · **Mood:** heritage, ornate, regal
- **Hero:** zoom from a full necklace into a single stone (scroll zoom R11) with story text
- **BG:** maroon velvet texture
- **Type:** Rozha One / Mukta · **Palette:** #3A0D12 #F6E7C8 #C99A3B #1F4D3A
- **Signature:** macro detail loupe that magnifies under the cursor
- **Flow:** collections → craft story → bridal sets → custom orders → store
- **Base:** 06

### 076 · Rack Edit
- **For:** fashion boutiques, designer labels · **Mood:** fashion-week, bold, editorial
- **Hero:** giant brand name split by a running model video in a vertical slot
- **BG:** video slot → photo
- **Type:** Syne / Inter · **Palette:** #F2F0EC #0B0B0B #FF3B00 #BDB6AB
- **Signature:** lookbook in horizontal scroll with skew on velocity
- **Flow:** new drop → lookbook → categories → custom tailoring → store/Instagram
- **Base:** 02 + R8

### 077 · Six Yards
- **For:** saree stores, handloom, ethnic wear · **Mood:** woven, colourful, rooted
- **Hero:** fabric drape animation: woven pattern unrolls horizontally behind the headline
- **BG:** repeating weave SVG pattern sliding → static
- **Type:** Yatra One / Hind · **Palette:** #FFF8EC #2D1B12 #C1121F #E9A03B
- **Signature:** weave origin map (Banarasi, Kanjeevaram, Paithani) with region highlight
- **Flow:** weaves → new arrivals → occasion edit → weaver stories → store
- **Base:** 03

### 078 · Bespoke Line
- **For:** men's tailors, suiting, sherwani · **Mood:** sharp, classic, masculine
- **Hero:** measuring tape unrolls across the screen and becomes a divider; pinstripe background
- **BG:** CSS pinstripes
- **Type:** Playfair Display / Inter · **Palette:** #13161B #EDEAE4 #B08D57 #3A4250
- **Signature:** fabric swatch picker recolours a suit illustration
- **Flow:** services → fabrics → process (measure → trial → finish) → occasion wear → book fitting
- **Base:** 05 (refined)

### 079 · Drop Day
- **For:** sneaker stores, streetwear, resellers · **Mood:** hype, street, energetic
- **Hero:** sneaker floats and rotates (image sequence of 36 frames, R10 strict) with countdown to drop
- **BG:** concrete + neon
- **Type:** Archivo Black / Inter · **Palette:** #111111 #F5F5F5 #FF4D00 #2CFF05
- **Signature:** 360° drag rotate on product
- **Flow:** drops → brands → authenticity promise → store → WhatsApp order
- **Base:** 06 (sequence)

### 080 · Frame Fit
- **For:** opticians, eyewear stores · **Mood:** smart, playful, clean
- **Hero:** big pair of glasses where the lenses act as a magnifier of the text behind
- **BG:** white; lens magnify effect (CSS scale inside clip)
- **Type:** DM Serif Text / DM Sans · **Palette:** #FFFFFF #121212 #FF6F59 #43AA8B
- **Signature:** face-shape guide quiz
- **Flow:** frames → lenses → eye test → brands → store
- **Base:** 03

### 081 · Attar Mist
- **For:** perfumers, attar houses, candle brands · **Mood:** smoky, sensual, mysterious
- **Hero:** smoke video (desaturated, tinted) rising behind a bottle photo; notes appear as you scroll
- **BG:** smoke video → poster
- **Type:** Gloock / Jost · **Palette:** #120E0C #EFE6DA #B48A5A #6B4E3D
- **Signature:** scent pyramid (top/heart/base notes) builds layer by layer
- **Flow:** collections → scent pyramids → gifting → story → shop/WhatsApp
- **Base:** 01

### 082 · Grain & Grove
- **For:** furniture stores, wooden decor, handicrafts · **Mood:** natural, crafted, calm
- **Hero:** wood-grain shader (procedural, WebGL) behind product photos that slide in
- **BG:** WebGL wood grain (R2 variant) → photo of wood
- **Type:** Fraunces / Work Sans · **Palette:** #EFE7DC #2A2119 #8B5E34 #6F7D5C
- **Signature:** room-by-room shop via sticky tabs
- **Flow:** rooms → bestsellers → custom orders → workshop → delivery areas → store
- **Base:** 06

### 083 · Fix Fast
- **For:** mobile/laptop repair, electronics stores · **Mood:** quick, techy, trustworthy
- **Hero:** phone exploded view (parts separate on scroll) with repair list beside
- **BG:** dark grid, CSS 3D layer separation
- **Type:** Sora / Inter · **Palette:** #0F1115 #E7EAF0 #00D1FF #FFC107
- **Signature:** price estimator by brand/model/issue (real price ranges only)
- **Flow:** repairs → estimator → warranty → pickup & drop → store map
- **Base:** 02

---

## I. Auto, travel & home services

### 084 · Gloss Lab
- **For:** car detailing, ceramic coating, PPF · **Mood:** glossy, premium, high-contrast
- **Hero:** car photo with a light reflection sweeping over the paint; water beads (canvas) on scroll
- **BG:** dark studio photo + CSS light sweep
- **Type:** Michroma / Inter · **Palette:** #050607 #E9ECEF #00B4D8 #FFD60A
- **Signature:** before/after paint correction slider (R15)
- **Flow:** packages → before/after → process → products used → warranty → book slot
- **Base:** 01 + R15

### 085 · Torque Garage
- **For:** bike and car service centres · **Mood:** mechanical, honest, bold
- **Hero:** gear wheels rotate tied to scroll speed; headline in stencil-like caps
- **BG:** SVG gears → static
- **Type:** Big Shoulders Display / Barlow · **Palette:** #151515 #F2F2F2 #FF3B30 #FFC300
- **Signature:** service checklist that ticks itself as you scroll
- **Flow:** services → checklist → pickup/drop → brands serviced → reviews → book
- **Base:** 05

### 086 · Open Road
- **For:** car rentals, self-drive, tempo travellers · **Mood:** adventurous, sunny, free
- **Hero:** winding road SVG draws as you scroll, car icon follows the path (motion along path)
- **BG:** landscape gradient layers (parallax hills)
- **Type:** Rubik / Rubik · **Palette:** #FFF7E6 #1F2937 #FF8C00 #2A9D8F
- **Signature:** route-following car
- **Flow:** fleet → pricing (real) → documents needed → routes → book on WhatsApp
- **Base:** 06 (light)

### 087 · Postcard
- **For:** travel agencies, tour operators · **Mood:** wanderlust, vintage, warm
- **Hero:** stack of postcards that fan out; each is a destination; stamp animation on the CTA
- **BG:** paper with stamp textures
- **Type:** Abril Fatface / Work Sans · **Palette:** #F8F1E5 #2C2A26 #E76F51 #2A9D8F
- **Signature:** draggable postcard stack (desktop), swipe on mobile
- **Flow:** destinations → packages → custom trip form → visa help → reviews → contact
- **Base:** 03

### 088 · Altitude
- **For:** adventure travel, trekking, Himalayan tours · **Mood:** epic, cold, cinematic
- **Hero:** mountain layers with fog parallax; altitude counter rises as you scroll
- **BG:** 3–4 PNG layers with depth parallax → single image
- **Type:** Bebas Neue / Inter · **Palette:** #0E1A24 #EAF0F4 #F2A541 #5C7A8C
- **Signature:** trek elevation chart (R16 counters + SVG path)
- **Flow:** treks → difficulty guide → safety → batches & dates → gear list → book
- **Base:** 05

### 089 · Box & Go
- **For:** packers and movers, logistics, courier · **Mood:** reliable, efficient, friendly
- **Hero:** boxes stack themselves on load then a truck slides them away on scroll
- **BG:** CSS boxes animation
- **Type:** Lexend / Lexend · **Palette:** #FFFFFF #13293D #FF9F1C #2EC4B6
- **Signature:** move-cost estimator (labelled estimate)
- **Flow:** services → estimator → process → insurance → cities → quote form
- **Base:** 05 (light)

### 090 · Spotless
- **For:** home cleaning, sofa/carpet cleaning, pest control · **Mood:** fresh, clean, satisfying
- **Hero:** a squeegee wipe reveals a clean photo over a dusty version (clip-path wipe on load)
- **BG:** wipe reveal → clean photo
- **Type:** Urbanist / Urbanist · **Palette:** #F3FBFF #0B2545 #13C4A3 #FFD166
- **Signature:** before/after wipe sliders for each service (real jobs)
- **Flow:** services → process → chemicals & safety → pricing → areas → book
- **Base:** 05 (light) + R15

### 091 · Sun Harvest
- **For:** solar installers, EV chargers, green energy · **Mood:** optimistic, technical, bright
- **Hero:** sun moves across sky; panels tilt to follow (SVG) and a kWh counter ticks
- **BG:** sky gradient changing with scroll
- **Type:** Space Grotesk / Inter · **Palette:** #FFFBEA #102A43 #F7B801 #22C55E
- **Signature:** bill-savings calculator (indicative, with assumptions shown)
- **Flow:** how it works → calculator → subsidy info (link official source) → projects → quote
- **Base:** 02 (light)

---

## J. Professional & financial

### 092 · Ledger
- **For:** CA firms, tax consultants, accountants · **Mood:** sober, precise, quietly modern
- **Hero:** ruled-ledger lines draw across; numbers align into the headline (stagger)
- **BG:** off-white paper with faint ruled lines
- **Type:** Libre Baskerville / IBM Plex Sans · **Palette:** #FAF8F3 #1C2430 #1F6F5B #B08D57
- **Signature:** compliance calendar (GST/ITR due dates) that highlights the next deadline
- **Flow:** services → compliance calendar → industries → partners (real qualifications) → contact
- **Base:** 03 (restyled)

### 093 · Counsel
- **For:** law firms, advocates · **Mood:** authoritative, restrained, classic
- **Hero:** slow column-light shader (subtle vertical light bands); serif headline, no stock gavels
- **BG:** CSS gradient bands → static
- **Type:** EB Garamond / Inter · **Palette:** #0F1418 #ECE8E1 #A68A5B #5B6670
- **Signature:** practice-area accordion with smooth height animation
- **Flow:** practice areas → team (Bar Council details if shared) → approach → insights → contact
- **Note:** follow Bar Council of India rules on advertising: no claims of results, no solicitation; keep it informational
- **Base:** 01 (restrained)

### 094 · Shield Plan
- **For:** insurance advisors, wealth/mutual-fund distributors · **Mood:** secure, warm, clear
- **Hero:** umbrella/shield shape forms from scattered dots (particles assemble, R3)
- **BG:** canvas particles → static shape
- **Type:** Plus Jakarta Sans / Plus Jakarta Sans · **Palette:** #F7FAFC #12263A #0E9F6E #F5A524
- **Signature:** life-stage selector (single, married, parent, retired) changing suggested covers
- **Flow:** plans by life stage → how I help → claims support → credentials (IRDAI/AMFI if real) → book call
- **Note:** add mandatory disclaimers ("Mutual fund investments are subject to market risks...") where relevant
- **Base:** 02 (light)

### 095 · Compound
- **For:** SEBI-registered advisers, financial planners · **Mood:** calm, intelligent, data-honest
- **Hero:** compounding curve draws and the area fills slowly; headline about planning, not returns
- **BG:** dark navy with fine grid
- **Type:** Newsreader / Inter · **Palette:** #0B1320 #E9EDF2 #5EEAD4 #94A3B8
- **Signature:** goal planner (education, home, retirement) with clearly labelled assumptions
- **Flow:** services → process → fee model → registration details → FAQs → book call
- **Base:** 02

### 096 · Talent Bridge
- **For:** recruitment agencies, HR consultancies · **Mood:** human, energetic, professional
- **Hero:** two groups of dots (candidates, companies) connect with animated lines
- **BG:** canvas network → static SVG
- **Type:** Figtree / Figtree · **Palette:** #FFFFFF #172033 #6366F1 #F97316
- **Signature:** dual CTA switcher (I'm hiring / I'm looking) that swaps page content
- **Flow:** for employers → for candidates → industries → process → open roles → contact
- **Base:** 02 (light)

### 097 · Press Run
- **For:** printing presses, packaging, signage makers · **Mood:** inky, industrial, colourful
- **Hero:** CMYK plates slide in offset and align into a crisp headline (misregistration effect)
- **BG:** white paper, four coloured text layers
- **Type:** Archivo Black / Archivo · **Palette:** #FFFFFF #111111 #00AEEF #EC008C
- **Signature:** registration-mark cursor and CMYK hover offsets
- **Flow:** products → finishes → turnaround → bulk pricing → upload artwork (email/WhatsApp) → contact
- **Base:** 05 (light)

---

## K. Tech, startups & agencies

### 098 · Signal
- **For:** AI agencies, automation studios · **Mood:** futuristic, warm-tech, confident
- **Hero:** live WebGL domain-warped gradient reacting to cursor (R2), scramble text rotator
- **BG:** WebGL → CSS radial gradients
- **Type:** Syne / Manrope / JetBrains Mono · **Palette:** #07070A #F3F1EA #8B6CFF #3EE6C1
- **Signature:** sticky stacking service cards + horizontal "how a lead flows"
- **Flow:** tool marquee → services stack → flow (horizontal) → pricing → FAQ → CTA
- **Base:** 02

### 099 · Orbit Deck
- **For:** SaaS products, B2B tools · **Mood:** crisp, product-led, premium
- **Hero:** product screenshot tilts in 3D (perspective) and flattens as you scroll
- **BG:** subtle dot grid + glow
- **Type:** Inter Tight / Inter · **Palette:** #0A0B0F #F5F6F8 #4F7DFF #A1A7B3
- **Signature:** feature tabs that morph the screenshot (crossfade + highlight boxes)
- **Flow:** logos (real customers only) → features → how it works → pricing → security → CTA
- **Base:** 02

### 100 · Ledger Mint
- **For:** fintech apps, UPI tools, wallets · **Mood:** trustworthy, fresh, mobile-first
- **Hero:** phone mockup with UI cards flying in and stacking; coins arc into it
- **BG:** mint gradient mesh
- **Type:** Urbanist / Inter · **Palette:** #F2FFF8 #0B1F17 #00C27A #3D5AFE
- **Signature:** scroll-pinned phone whose screen changes per feature (R7)
- **Flow:** features → security → how to start → app store links → FAQ
- **Base:** 02 (light) + R7

### 101 · Unboxed
- **For:** D2C brands, product launches · **Mood:** joyful, product-hero, bold colour
- **Hero:** product box lid lifts (3D CSS) and the product floats up with sparkle
- **BG:** saturated brand colour, big type behind product
- **Type:** Bagel Fat One / Outfit · **Palette:** #FFE14D #1A1A1A #FF5C8A #2EC4B6
- **Signature:** ingredient/feature callouts that point at the product with drawing lines
- **Flow:** product hero → benefits → how to use → reviews (real) → buy (Amazon/website) → FAQ
- **Base:** 05 (colour)

### 102 · Threat Model
- **For:** cybersecurity firms, IT services, MSPs · **Mood:** serious, technical, alert
- **Hero:** network graph with packets moving; one red node gets "isolated" by a shield
- **BG:** canvas network → static SVG
- **Type:** Chakra Petch / IBM Plex Sans · **Palette:** #05080D #D8E1EA #00E5A0 #FF3B5C
- **Signature:** terminal-style incident timeline
- **Flow:** services → how we respond → compliance (only real certifications) → industries → contact
- **Base:** 02

### 103 · Growth Loop
- **For:** digital marketing agencies, social media managers · **Mood:** loud, clever, results-curious
- **Hero:** infinite loop path with icons (ads, posts, leads) travelling along it
- **BG:** SVG motion path → static loop
- **Type:** Bricolage Grotesque / Inter · **Palette:** #FFFDF7 #121212 #FF5A1F #6C5CE7
- **Signature:** case studies as flip cards (only real numbers with client permission)
- **Flow:** services → loop explained → case studies → packages → team → audit form
- **Base:** 02 (light)

### 104 · Pixel Forge
- **For:** web/app development studios, freelancers selling sites · **Mood:** crafty, techy, premium
- **Hero:** browser window frames that cascade in, each showing a different site style
- **BG:** dark with soft spotlights
- **Type:** Space Grotesk / JetBrains Mono · **Palette:** #0C0C10 #F1F1F4 #7CFF6B #FF6BD6
- **Signature:** "pick a style" demo: buttons restyle a sample card live (dark/editorial/bold)
- **Flow:** work → services → process → stack → pricing → contact
- **Base:** 02

---

## L. Personal brands & causes

### 105 · Monogram
- **For:** designer portfolios, creative directors · **Mood:** minimal, confident, curated
- **Hero:** giant initials that split apart to reveal a showreel; custom cursor labels "View"
- **BG:** off-white, video inside the gap
- **Type:** Instrument Serif / Inter · **Palette:** #F4F3EF #111111 #FF4800 #A3A3A3
- **Signature:** project list with hover-preview (like template 03 menu)
- **Flow:** selected work → about → services → clients (real) → contact
- **Base:** 03

### 106 · Commit Log
- **For:** developer portfolios, indie hackers · **Mood:** nerdy, honest, crisp
- **Hero:** git-log style timeline types itself; headline is the latest "commit message"
- **BG:** dark terminal
- **Type:** JetBrains Mono / Inter · **Palette:** #0D1117 #E6EDF3 #F78166 #79C0FF
- **Signature:** projects as cards with live GitHub stars (fetched client-side, fallback to static)
- **Flow:** projects → stack → writing → about → contact
- **Base:** 02

### 107 · Stage Light
- **For:** creators, speakers, coaches, musicians · **Mood:** spotlight, personal, magnetic
- **Hero:** spotlight follows the cursor over a dark portrait (person's own photo); name in huge type
- **BG:** radial mask spotlight → full photo on mobile
- **Type:** Gloock / Outfit · **Palette:** #0A0908 #F2EEE9 #FFB703 #7A7470
- **Signature:** spotlight reveal; "as seen on" only with real appearances
- **Flow:** about → talks/videos → programs → testimonials → booking form
- **Base:** 01

### 108 · Common Ground
- **For:** NGOs, foundations, community projects · **Mood:** hopeful, human, transparent
- **Hero:** hand-drawn map of the area served draws itself; impact counters rise (R16, real data)
- **BG:** warm paper, SVG stroke draw
- **Type:** Fraunces / Nunito · **Palette:** #FBF6EC #263238 #E07A5F #3D9970
- **Signature:** "where your money goes" bar that fills by category (from audited reports)
- **Flow:** mission → programs → impact → stories (consented) → donate (80G info if real) → volunteer
- **Base:** 03

---

## Mixing rule of thumb
- Keep the **hero technique** from one entry and the **type + palette** from another; never mix two hero techniques.
- When an industry has two entries (dental 003/004), the first is "friendly/local", the second "premium". Pick by the client's price point, not by your taste.
- If two clients in the same area are both yours, never give them the same direction.
