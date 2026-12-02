# The ₹20,000–30,000 Quality Bar

A local business pays this much when the site (1) looks clearly better than anything else in their area,
(2) brings enquiries on WhatsApp/phone, (3) works on a ₹8,000 Android phone on 4G, and (4) never embarrasses
them with fake or wrong information. Go through this list before calling a site done. Every box matters.

---

## 1. Truth first (non-negotiable)
- [ ] **No invented facts.** No fake reviews, ratings, patient/client counts, years in business, awards,
      press logos, certifications, degrees, registration numbers or prices. If the client hasn't given it,
      leave the section out or show a clearly marked placeholder in a demo.
- [ ] Reviews are copied from the client's real Google/Instagram reviews (first name + initial), with permission.
- [ ] Before/after and "our work" photos are the client's own, shared with written consent of the person shown.
      Until then: label demo images "Illustrative" in visible text.
- [ ] Stock photos never pretend to be staff, doctors, coaches or customers. Stock can show rooms, food, tools,
      textures. People photos only as mood, never captioned as a named person.
- [ ] Counters (R16) use the real number in the HTML.
- [ ] Prices: only the client's current prices, with "from" if they vary. Say if taxes are extra.
- [ ] Every phone number, address, map pin and hour has been checked against the client (send them a list).
- [ ] Demo sites for cold pitches say "Sample" in the business name and use dummy numbers until the client says yes.

## 2. Industry legal lines (put in the footer or near the claim)
| Business | Must show / must avoid |
|---|---|
| Doctors, clinics | Registration number of the doctor if they share it; "Results vary"; "not medical advice". Avoid guaranteed results and superlatives ("best doctor"). Follow NMC advertising rules: informational, no patient-inducement claims. |
| Real estate | RERA registration number + "available on the RERA website"; "images are artistic impressions"; "not an offer". No price or possession date that differs from RERA/agreement. |
| Food businesses | FSSAI licence number. Veg/non-veg marks if menu is shown. |
| Lawyers | Bar Council rules: no solicitation, no claims of results. Keep it informational. |
| Financial / insurance | SEBI RIA / AMFI ARN / IRDAI numbers only if real; standard risk disclaimers ("Mutual fund investments are subject to market risks…"). No promised returns. |
| Gyms / fitness | "Consult a doctor before starting if you have a medical condition." No guaranteed weight-loss numbers. |
| Education / coaching | Results only with name + year + exam, and only real ones. |
| Any form | "This opens WhatsApp. Nothing is stored on this site." If you store data anywhere, add a privacy page. |

## 3. Speed on a low-end Android (test on a real cheap phone if possible)
Targets (PageSpeed Insights, mobile):
- [ ] Performance ≥ 80 (≥ 70 acceptable for a video/shader hero), Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- [ ] LCP < 2.5 s, CLS < 0.05, TBT < 300 ms on PageSpeed mobile.
- [ ] **First load under 2 MB on mobile** (HTML + CSS + JS + fonts + above-the-fold images). Videos and
      sequence frames load later and only on desktop/fast connections.
- [ ] Hero image: `fetchpriority="high"`, a `srcset` with an 800 px version, and a `<link rel="preload" … imagesrcset>`.
- [ ] Every other image: `loading="lazy" decoding="async"` with `width`/`height` set (stops layout jumps).
- [ ] Unsplash URLs carry `?w=…&q=60-70&auto=format&fit=crop`; Pexels carry `?auto=compress&cs=tinysrgb&w=…`.
      Never ship a 3000 px image into a 400 px card.
- [ ] Max 2 font families, 3–4 weights total, `display=swap`, `preconnect` to fonts.gstatic.com.
- [ ] Scripts: GSAP + ScrollTrigger + Lenis with `defer`, pinned versions. Three.js only when a 3D object is the product.
- [ ] Canvas/WebGL: reduced resolution on mobile, DPR capped at 1.5, loops pause off-screen and when the tab is hidden.
- [ ] No horizontal scrolling on a 360 px wide screen (check `document.documentElement.scrollWidth === innerWidth`).
- [ ] `navigator.connection.saveData` respected for video.

## 4. Motion done right
- [ ] One hero technique + at most two "big" scroll scenes (pin / horizontal / sequence / zoom). The rest are reveals.
- [ ] Everything readable with JavaScript off and with the CDN blocked (hide-for-animation only under `.gs`).
- [ ] `prefers-reduced-motion`: no Lenis, no pinning, no particles, no autoplay video, final states shown.
- [ ] Phones: no custom cursor, no magnetic buttons, no horizontal pin (native swipe instead), pinned
      story scenes become stacked lists.
- [ ] No animation hides a phone number or the main button for more than ~1 s after load.
- [ ] Preloader only if the brand needs theatre; once per session; ≤ 1.6 s; has a CSS fail-safe.
- [ ] Scroll a full page on a phone: nothing stutters, nothing overlaps, nothing is stuck invisible.

## 5. Accessibility
- [ ] Text contrast ≥ 4.5:1 (body) and ≥ 3:1 (large headings). Check text on top of video/photos at the darkest AND lightest frame.
- [ ] Tap targets ≥ 44 × 44 px; buttons at least 48 px tall.
- [ ] One `<h1>`, logical h2/h3 order. Split-text headings keep an `aria-label` with the full sentence.
- [ ] Every meaningful image has useful `alt`; decorative ones `alt=""`; marquees and canvases `aria-hidden="true"`.
- [ ] Visible focus style (`:focus-visible`), a "Skip to content" link, forms with `<label>`s.
- [ ] Sliders use a real `<input type="range">` (keyboard + screen reader).
- [ ] `lang="en"` (or `hi`) on `<html>`; Hindi words in a Hindi-capable font.

## 6. Conversion (this is why they pay)
- [ ] WhatsApp button visible on every screen on mobile (floating, bottom-right, 56–60 px).
- [ ] `wa.me/<countrycode><number>?text=<prefilled message>` links with a message that names the service.
- [ ] `tel:+91…` call links in the nav (mobile) and hero.
- [ ] Hero has the main action above the fold on a 360 × 640 screen.
- [ ] Forms (booking, trial, site visit) send to WhatsApp (R22) unless the client has a real backend/CRM.
- [ ] Google Map embed (`https://www.google.com/maps?q=<place>&output=embed`, `loading="lazy"`) + a "Get directions" link to their exact Google Maps listing.
- [ ] Hours shown in plain words, including holidays if they close.
- [ ] Instagram link (and Zomato/Swiggy/Practo/Justdial/MagicBricks where relevant).

## 7. SEO & sharing basics
- [ ] `<title>`: Business · Service in Area, City (≤ 60 chars). Meta description ≤ 155 chars with area + action.
- [ ] Canonical URL, Open Graph (`og:title`, `og:description`, `og:image` 1200×630, `og:url`), `twitter:card`.
- [ ] JSON-LD of the right type (`MedicalClinic`, `Dentist`, `BeautySalon`, `Restaurant`, `HealthClub`,
      `RealEstateAgent`, `ProfessionalService`, `LocalBusiness`) with name, phone, address, hours.
- [ ] Area and city appear naturally in the H1 area or first paragraph and in the footer.
- [ ] Favicon (inline SVG data URI is fine) + `theme-color`.
- [ ] After launch: submit the URL in Google Search Console and add the website link to the Google Business Profile.

## 8. Final check before showing the client
- [ ] Open on: a cheap Android (Chrome), an iPhone (Safari) if available, and a laptop.
- [ ] Console has zero red errors (Chrome DevTools or Antigravity's browser).
- [ ] No `{{PLACEHOLDER}}` left: `grep -n "{{" index.html` returns nothing.
- [ ] No "Sample", "lorem", "000" or dummy number left (unless it's still a pitch demo).
- [ ] Footer: © current year, business name, legal line(s) from section 2, privacy line, "Website by Tech Ishant" (only if the client agrees).
- [ ] Links: every button tested (WhatsApp opens the right number, call works, map opens the right place).

---

## Client handover kit (include with every ₹20–30k site)
1. **Live link** (`https://<name>.pages.dev`) and, if bought, the custom domain connected with HTTPS.
2. **Domain + hosting in the client's name** (or written note of who owns what). Cloudflare Pages hosting is free.
3. **A zip of the site** (the single `index.html` + any image folder) and the source data file used.
4. **2-minute screen-recorded walkthrough** of the site on a phone, and how to request changes.
5. **Edit guide** (one page): how to change phone, hours, prices, photos (which line in `index.html`), or "send me on WhatsApp and I'll update it within 48 h".
6. **Google setup done**: Search Console verified, sitemap or URL submitted, website link added to the Google Business Profile.
7. **PageSpeed screenshot** (mobile) on launch day.
8. **What's included / not included**: e.g., 2 rounds of revisions, 30 days of small fixes free, then a monthly care plan (₹500–1,500) or per-change pricing.
9. **Asset credits**: list of stock photo/video sources (Unsplash/Pexels licence allows commercial use; no attribution required, but keep the list).
10. **Invoice/receipt** and a short thank-you note asking for a Google review if they're happy.
