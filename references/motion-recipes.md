# Motion Recipes (R0 to R22)

Copy-paste building blocks. Every recipe was run in headless Chromium together with R0 and threw no
console errors (see the test note at the end). Each one has:
- a **mobile fallback** (what phones get instead), and
- **reduced motion** handling (`prefers-reduced-motion: reduce` gets a calm, fully readable page).

Rules that apply to all of them:
1. Content must be readable with JavaScript off or the CDN down. Hide things for animation only after
   GSAP has loaded (the `.gs` class trick in R0).
2. Use one or two "big" effects per page (R1/R2/R7/R8/R10/R11). The rest are seasoning.
3. Animate `transform`, `opacity`, `clip-path` and CSS variables. Never animate `width`, `top`, `left`
   or `box-shadow` on scroll.
4. Every `requestAnimationFrame` loop pauses when off-screen and when the tab is hidden.

---

## R0 · Base boot (always include first)

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
```

```css
/* hide reveal targets only when GSAP is really there */
.gs [data-reveal]{opacity:0;transform:translateY(40px)}
@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
  .gs [data-reveal]{opacity:1;transform:none}
}
```

```js
// Put all recipe code inside this listener. `defer` scripts run before DOMContentLoaded.
window.addEventListener('DOMContentLoaded', () => {
  window.RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;   // real mouse
  window.MOBILE = innerWidth < 900;
  window.$ = (s, r = document) => r.querySelector(s);
  window.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.G = !!(window.gsap && window.ScrollTrigger);
  if (!G) return;                                  // page still works, just without motion
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('gs');
  if (RM) return;                                  // reduced motion: no smooth scroll, no scroll effects
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });        // 0.08 = floatier, 0.12 = snappier
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -60 });
    }));
  }
  // generic reveal
  ScrollTrigger.batch('[data-reveal]', { start: 'top 88%', once: true,
    onEnter: els => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }) });
});
```
**Mobile:** Lenis only smooths wheel input; touch scrolling stays native (good on cheap phones).
**Reduced motion:** stops before Lenis and every scroll effect.

---

## R1 · Full-screen video hero with overlay

```html
<section class="vhero">
  <div class="vhero-media" aria-hidden="true">
    <img src="POSTER.jpg" alt="" fetchpriority="high" width="1600" height="900">
    <video muted loop playsinline preload="none" data-src="CLIP.mp4"></video>
  </div>
  <h1>Headline here</h1>
</section>
```

```css
.vhero{position:relative;min-height:100svh;display:grid;align-content:end;padding:120px 6vw 48px;overflow:hidden;isolation:isolate;color:#fff}
.vhero-media{position:absolute;inset:0;z-index:-2}
.vhero-media img,.vhero-media video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vhero-media img{filter:brightness(.6)}
.vhero-media video{opacity:0;transition:opacity 1.5s}
.vhero-media video.on{opacity:1}
.vhero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 35%,rgba(0,0,0,.85))}
/* tint any stock clip to the brand: grayscale + sepia, then blend */
.vhero-media video.tint{filter:grayscale(1) sepia(.5) brightness(.9);mix-blend-mode:screen}
```

```js
const v = $('.vhero video');
const saveData = navigator.connection && navigator.connection.saveData;
if (v && !RM && !saveData && innerWidth >= 900) {
  const start = () => { v.src = v.dataset.src; v.play().then(() => v.classList.add('on')).catch(() => {}); };
  document.readyState === 'complete' ? start() : addEventListener('load', start);
}
```
**Mobile:** poster image only (no video download). **Reduced motion:** poster only.
Video rules: muted, 8 to 15 s loop, 720p, under ~4 MB, H.264 MP4. Free sources: Pexels Videos, Coverr,
Mixkit (check each licence). Always test the exact file URL before using it.

---

## R2 · Animated WebGL shader gradient background (no library)

```html
<section class="shero"><canvas id="shader" aria-hidden="true"></canvas><div class="shero-fallback"></div><h1>Headline</h1></section>
```

```css
.shero{position:relative;min-height:100svh;overflow:hidden;isolation:isolate}
#shader{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.shero-fallback{position:absolute;inset:0;z-index:-2;background:radial-gradient(60% 60% at 70% 30%,#8B6CFFaa,transparent 60%),radial-gradient(50% 50% at 30% 70%,#FF7A5966,transparent 60%),#07070A}
```

```js
(function shader() {
  const cv = $('#shader'); if (!cv) return;
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { cv.remove(); return; }                         // CSS fallback shows
  // Brand colours as 0-1 RGB. Change these three + BG to re-theme.
  const C1 = [0.545, 0.424, 1.0], C2 = [1.0, 0.478, 0.349], C3 = [0.243, 0.902, 0.757], BG = [0.027, 0.027, 0.04];
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 c1,c2,c3,bg;
  vec2 h(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(h(i),f),dot(h(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h(i+vec2(0,1)),f-vec2(0,1)),dot(h(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
  void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;p+=(m-.5)*.12;float T=t*.05;
    vec2 q=vec2(fbm(p*1.3+T),fbm(p*1.3+vec2(5.2,1.3)-T));
    vec2 w=vec2(fbm(p*1.5+2.*q+vec2(1.7,9.2)+T*1.4),fbm(p*1.5+2.*q+vec2(8.3,2.8)-T));
    float f=fbm(p*1.1+2.3*w);
    vec3 col=mix(bg,c1,smoothstep(-.1,.5,f)*.9);
    col=mix(col,c2,smoothstep(.1,.75,length(q))*.8);
    col=mix(col,c3,smoothstep(.4,1.1,w.x+w.y)*.6);
    col*=.45+.55*smoothstep(1.6,.1,length(p-vec2(.5,.05)));
    gl_FragColor=vec4(col,1.);}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
  let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr); }
  catch (e) { cv.remove(); return; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(pr, k);
  gl.uniform3fv(U('c1'), C1); gl.uniform3fv(U('c2'), C2); gl.uniform3fv(U('c3'), C3); gl.uniform3fv(U('bg'), BG);
  const scale = MOBILE ? 0.45 : 0.7;                        // render at reduced resolution: it's a soft gradient
  const size = () => { cv.width = Math.max(2, cv.clientWidth * scale | 0); cv.height = Math.max(2, cv.clientHeight * scale | 0); gl.viewport(0, 0, cv.width, cv.height); };
  size(); addEventListener('resize', size);
  let mx = .5, my = .5, tx = .5, ty = .5;
  if (FINE) addEventListener('mousemove', e => { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; });
  let visible = true, raf = 0; const t0 = performance.now();
  const draw = () => { mx += (tx - mx) * .05; my += (ty - my) * .05;
    gl.uniform2f(U('r'), cv.width, cv.height); gl.uniform1f(U('t'), (performance.now() - t0) / 1000 + 12); gl.uniform2f(U('m'), mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = () => { draw(); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
  if (RM) { draw(); return; }                               // one still frame
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(cv);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !raf) loop(); });
  loop();
})();
```
**Mobile:** renders at 45% resolution (cheap GPUs cope). **Reduced motion:** one static frame.
**Variants:** water ripple (use `sin(length(p)*20.-t)` rings), heat shimmer (warm palette, faster T),
caustics (two fbm layers subtracted, `pow(…,3.)` for bright lines). Keep the same scaffold.

### R2-3D · Optional Three.js object (ring, droplet, product)
Only for a product that really benefits from 3D (jewellery, a bottle). Desktop only; phones get a still render.
```html
<div id="three" style="height:70vh"></div>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"}}</script>
<script type="module">
  import * as THREE from 'three';
  const RM3 = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.getElementById('three');
  if (innerWidth >= 900 && box) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(box.clientWidth, box.clientHeight); box.appendChild(renderer.domElement);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, box.clientWidth / box.clientHeight, .1, 100); cam.position.z = 6;
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(1.2, .32, 64, 160), new THREE.MeshStandardMaterial({ color: 0xD4AF37, metalness: 1, roughness: .22 }));
    scene.add(mesh, new THREE.AmbientLight(0xffffff, .4)); const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
    const tick = () => { mesh.rotation.y += .006; mesh.rotation.x = .4; renderer.render(scene, cam); if (!RM3) requestAnimationFrame(tick); };
    tick();
    addEventListener('resize', () => { cam.aspect = box.clientWidth / box.clientHeight; cam.updateProjectionMatrix(); renderer.setSize(box.clientWidth, box.clientHeight); });
  } else if (box) { box.innerHTML = '<img src="STILL_RENDER.jpg" alt="Product" style="width:100%;height:100%;object-fit:contain">'; }
</script>
```
three.module.js is ~1.2 MB unminified over the wire (~300 KB gzipped). Use it on one page at most.

---

## R3 · Particle field (embers, steam, petals, rain, dust)

```html
<canvas id="particles" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
```

```js
(function particles() {
  const cv = $('#particles'); if (!cv || RM) { cv && cv.remove(); return; }
  const ctx = cv.getContext('2d'); let W, H, P = [], raf = 0, on = true;
  const DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2);
  const COUNT = MOBILE ? 28 : 70;
  const DIR = -1;                  // -1 rises (embers, steam), +1 falls (petals, rain, flour)
  const COLOR = [255, 190, 90];    // rgb of the particle core
  const make = init => ({ x: Math.random() * W, y: init ? Math.random() * H : (DIR < 0 ? H + 10 : -10),
    r: (Math.random() * 1.8 + .6) * DPR, v: (Math.random() * .6 + .25) * DPR, ph: Math.random() * 6.28, a: Math.random() * .6 + .3 });
  const size = () => { W = cv.width = cv.clientWidth * DPR; H = cv.height = cv.clientHeight * DPR; P = Array.from({ length: COUNT }, () => make(true)); };
  size(); addEventListener('resize', size);
  const tick = () => {
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (const p of P) {
      p.y += p.v * DIR; p.ph += .02; p.x += Math.sin(p.ph) * .4 * DPR;
      if (p.y < -12 || p.y > H + 12) Object.assign(p, make(false));
      const fade = DIR < 0 ? p.y / H : 1 - p.y / H;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(${COLOR},${p.a * fade})`); g.addColorStop(1, `rgba(${COLOR},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill();
    }
    raf = on && !document.hidden ? requestAnimationFrame(tick) : 0;
  };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) tick(); }).observe(cv);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on && !raf) tick(); });
  tick();
})();
```
**Mobile:** 28 particles, DPR capped at 1.5. **Reduced motion:** canvas removed.
For rain use thin lines (`ctx.fillRect(p.x,p.y,1*DPR,12*DPR)`) with `DIR = 1` and no sway.

---

## R4 · Split-text reveal (keeps `<em>`, `<span>` inside the heading)

```css
.sw{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .05em .12em;margin:0 -.05em -.12em}
.sw>span{display:inline-block}
```

```js
window.split = function split(el) {
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(' ')); return; }
        const o = document.createElement('span'); o.className = 'sw'; o.setAttribute('aria-hidden', 'true');
        const i = document.createElement('span'); i.textContent = p; o.appendChild(i); f.appendChild(o);
      });
      n.replaceWith(f);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el); el.setAttribute('aria-label', label);           // screen readers read the whole sentence
  return $$('.sw>span', el);
};
if (G && !RM) $$('.split').forEach(h => gsap.from(split(h), { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: .06,
  scrollTrigger: { trigger: h, start: 'top 85%', once: true } }));
```
**Mobile:** same effect (cheap). **Reduced motion:** text is never split.
Gradient text (`background-clip:text`) must be re-applied to the inner spans after splitting (see template 02).

---

## R5 · Clip-path image reveals

```css
.gs .clip-up{clip-path:inset(100% 0 0 0)}          /* wipe up */
.gs .clip-side{clip-path:inset(0 100% 0 0)}         /* wipe from left */
.gs .clip-circle{clip-path:circle(0% at 50% 60%)}   /* iris open */
@media (prefers-reduced-motion:reduce){.gs .clip-up,.gs .clip-side,.gs .clip-circle{clip-path:none}}
```

```js
if (G && !RM) {
  const end = { 'clip-up': 'inset(0% 0 0 0)', 'clip-side': 'inset(0 0% 0 0)', 'clip-circle': 'circle(75% at 50% 60%)' };
  Object.keys(end).forEach(c => $$('.' + c).forEach(el => gsap.to(el, { clipPath: end[c], duration: 1.4, ease: 'expo.inOut',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } })));
  // pair with a slow inner zoom for depth
  $$('.clip-up img, .clip-side img').forEach(img => gsap.from(img, { scale: 1.25, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: img, start: 'top 85%', once: true } }));
}
```
**Mobile:** same. **Reduced motion:** images simply visible.

---

## R6 · Scroll-lit words (paragraph brightens as you read)

```css
.lit-words .sw>span{color:rgba(238,231,223,.18);transition:color .2s}
.lit-words .sw>span.lit{color:#EEE7DF}
@media (prefers-reduced-motion:reduce){.lit-words .sw>span{color:inherit}}
```

```js
if (G && !RM) $$('.lit-words').forEach(p => {
  const w = split(p);                                   // needs R4
  ScrollTrigger.create({ trigger: p, start: 'top 75%', end: 'bottom 45%', scrub: true,
    onUpdate: s => { const n = Math.round(s.progress * w.length); w.forEach((x, i) => x.classList.toggle('lit', i < n)); } });
});
```
**Mobile/Reduced motion:** paragraph shows at full colour (not split).

---

## R7 · Pinned scroll storytelling scenes

Text panels swap while a visual stays pinned. Desktop only; phones get a normal stacked list.
```html
<section class="story">
  <div class="story-stage">
    <div class="story-visuals"><figure><img src="1.jpg" alt=""></figure><figure><img src="2.jpg" alt=""></figure><figure><img src="3.jpg" alt=""></figure></div>
    <div class="story-texts"><article><h3>Step one</h3><p>…</p></article><article><h3>Step two</h3><p>…</p></article><article><h3>Step three</h3><p>…</p></article></div>
  </div>
</section>
```

```css
.story-stage{display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:center;min-height:100vh;padding:80px 6vw}
.story-visuals{position:relative;aspect-ratio:4/5}
.story-visuals figure{position:absolute;inset:0;overflow:hidden;border-radius:20px}
.story-visuals img{width:100%;height:100%;object-fit:cover}
.story-texts{position:relative;min-height:260px}
.story-texts article{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center}
/* stacked fallback */
.story.static .story-stage{display:block;min-height:0}
.story.static .story-visuals,.story.static .story-texts,.story.static .story-texts article{position:static;aspect-ratio:auto}
.story.static .story-visuals figure{position:relative;margin-bottom:16px}
.story.static .story-visuals figure+figure{display:none}
.story.static .story-texts article{margin-bottom:32px}
```

```js
const story = $('.story');
if (story) {
  if (!G || RM || MOBILE) story.classList.add('static');
  else {
    const figs = $$('.story-visuals figure'), txt = $$('.story-texts article'), n = figs.length;
    gsap.set(figs, { clipPath: i => i ? 'inset(100% 0 0 0)' : 'inset(0% 0 0 0)' });
    gsap.set(txt, { autoAlpha: i => i ? 0 : 1, y: i => i ? 40 : 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: story, start: 'top top', end: '+=' + n * 80 + '%', pin: true, scrub: .6 } });
    for (let i = 1; i < n; i++) {
      const at = i - .5;
      tl.to(figs[i], { clipPath: 'inset(0% 0 0 0)', duration: .5, ease: 'power2.inOut' }, at)
        .to(txt[i - 1], { autoAlpha: 0, y: -40, duration: .3 }, at)
        .to(txt[i], { autoAlpha: 1, y: 0, duration: .3 }, at + .2);
    }
    tl.to({}, { duration: .5 });                           // small hold at the end
  }
}
```
**Mobile/Reduced motion:** `.static` stacked list. Keep the stacked list honest: every panel's text must exist in the DOM.
Variants in templates: rotating plates + background tint (04), outline numbers (05), process steps (01).

---

## R8 · Horizontal scroll section (desktop only)

```html
<section class="hz-sec"><h2>How it works</h2><div class="hz"><div class="hz-track"><article class="panel">…</article><article class="panel">…</article><article class="panel">…</article><article class="panel">…</article></div></div></section>
```

```css
.hz{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:10px}
.hz .panel{scroll-snap-align:start}
.hz.pinned{overflow:hidden;scroll-snap-type:none}
.hz-track{display:flex;gap:20px;padding:0 6vw;width:max-content}
.panel{width:min(520px,78vw);min-height:340px;flex:none;border-radius:24px;padding:28px;background:#15151c}
```

```js
if (G && !RM) gsap.matchMedia().add('(min-width: 901px)', () => {
  const hz = $('.hz'); if (!hz) return; const track = $('.hz-track', hz); hz.classList.add('pinned');
  const dist = () => track.scrollWidth - innerWidth;
  gsap.to(track, { x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '.hz-sec', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true } });
  return () => hz.classList.remove('pinned');               // cleanup when resizing to mobile
});
```
**Mobile:** native swipe row with scroll-snap (label it "Swipe →"). **Reduced motion:** same swipe row.

---

## R9 · Infinite marquee (CSS only)

```html
<div class="marquee" aria-hidden="true"><div class="track"><span>Bridal</span><span>Party</span><span>Reception</span><span>Bridal</span><span>Party</span><span>Reception</span></div></div>
```

```css
.marquee{overflow:hidden;white-space:nowrap;padding:20px 0}
.marquee .track{display:inline-flex;gap:48px;animation:mq 30s linear infinite}
.marquee .track span::after{content:"✦";margin-left:48px}
@keyframes mq{to{transform:translateX(-50%)}}
.marquee:hover .track{animation-play-state:paused}
```
Repeat the item list twice so `-50%` loops seamlessly. `aria-hidden` because it repeats.
**Reduced motion:** the global rule stops the animation (static row).
Speed up with scroll (optional): `ScrollTrigger.create({onUpdate:s=>gsap.to('.marquee .track',{timeScale:1+Math.abs(s.getVelocity()/800)})})` is not needed; keep it CSS.

---

## R10 · Scroll-scrubbed image sequence (canvas)

Two modes: **frames** (60 to 150 numbered frames exported from a video, the "Apple product" effect) or
**crossfade** (4 to 6 photos with push-in, what template 06 uses).
```html
<section class="seq"><canvas id="seq"></canvas></section>
```

```css
.seq{position:relative;height:100svh;background:#111}
.seq canvas{position:absolute;inset:0;width:100%;height:100%}
```

```js
(function sequence() {
  const cv = $('#seq'); if (!cv) return;
  // FRAMES mode: const URLS = Array.from({length:90},(_,i)=>`frames/f${String(i+1).padStart(3,'0')}.webp`), CROSSFADE=false;
  const URLS = ['room1.jpg', 'room2.jpg', 'room3.jpg', 'room4.jpg'], CROSSFADE = true;
  const ctx = cv.getContext('2d'), imgs = []; let prog = 0;
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  const cover = (img, a, zoom) => { if (!img || !img.complete || !img.naturalWidth) return;
    const W = cv.width, H = cv.height, s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom, w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.globalAlpha = a; ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); };
  const draw = () => { const n = URLS.length, f = prog * (n - 1), i = Math.floor(f), t = f - i;
    ctx.globalAlpha = 1; ctx.fillStyle = '#111'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (!CROSSFADE) { cover(imgs[Math.round(f)] || imgs[0], 1, 1); return; }
    const e = t < .5 ? 0 : (t - .5) * 2;
    cover(imgs[i], 1, 1.08 - t * .08); if (i + 1 < n && e > 0) cover(imgs[i + 1], e, 1.12 - e * .04); };
  const size = () => { cv.width = cv.clientWidth * DPR; cv.height = cv.clientHeight * DPR; draw(); };
  const load = i => { const im = new Image(); im.decoding = 'async'; im.onload = draw; im.src = URLS[i]; imgs[i] = im; };
  load(0); size(); addEventListener('resize', size);
  if (!G || RM || MOBILE) return;                             // first frame only
  ScrollTrigger.create({ trigger: '.seq', start: 'top 200%', once: true, onEnter: () => URLS.forEach((_, i) => i && load(i)) });
  ScrollTrigger.create({ trigger: '.seq', start: 'top top', end: '+=' + URLS.length * 70 + '%', pin: true, scrub: true, onUpdate: s => { prog = s.progress; draw(); } });
})();
```
**Mobile:** show a swipe row of the same images instead (template 06 `.rooms-swipe`), or only the first frame.
**Reduced motion:** first frame only. Frames: WebP, 1280 px wide, ~40 KB each; 90 frames ≈ 3.6 MB, so
load them only when the section is near (as above) and never on mobile data.

---

## R11 · Scroll zoom-through (small frame grows to full screen)

```html
<section class="zoom"><h1 class="zoom-title">Project name</h1><div class="frame"><img src="hero.jpg" alt=""></div><div class="over"><h2>Homes that hold the light.</h2></div></section>
```

```css
.zoom{position:relative;height:100svh;overflow:hidden}
.zoom-title{position:absolute;top:14vh;left:0;right:0;text-align:center;font-size:11vw}
.frame{position:absolute;inset:0;--t:31%;--r:36%;--b:12%;--l:36%;--rad:999px;clip-path:inset(var(--t) var(--r) var(--b) var(--l) round var(--rad) var(--rad) 0 0)}
.frame img{width:100%;height:100%;object-fit:cover;transform:scale(1.25)}
.over{position:absolute;left:6vw;bottom:8vh;color:#fff;opacity:0}
@media(max-width:700px){.frame{--t:34%;--r:14%;--b:14%;--l:14%}}
.final-state .frame{--t:0%;--r:0%;--b:0%;--l:0%;--rad:0px}.final-state .frame img{transform:none}.final-state .over{opacity:1}.final-state .zoom-title{opacity:0}
```

```js
if (!G || RM) document.body.classList.add('final-state');
else gsap.timeline({ scrollTrigger: { trigger: '.zoom', start: 'top top', end: MOBILE ? '+=110%' : '+=160%', pin: true, scrub: .8 } })
  .to('.frame', { '--t': '0%', '--r': '0%', '--b': '0%', '--l': '0%', '--rad': '0px', ease: 'power2.inOut', duration: 1 }, 0)
  .to('.frame img', { scale: 1, ease: 'none', duration: 1 }, 0)
  .to('.zoom-title', { yPercent: -20, autoAlpha: 0, duration: .5 }, 0)
  .to('.over', { autoAlpha: 1, duration: .4 }, .7);
```
Why CSS variables: browsers rewrite clip-path values (`inset(31% 36% 12% 36%)` comes back as
`inset(31% 36% 12%)`), so tweening the clip-path string directly can jump or break. Tween the numbers. **Mobile:** same effect, shorter scroll. **Reduced motion:** final full-image state.

---

## R12 · Film grain / noise overlay

```html
<div class="grain" aria-hidden="true"></div>
```

```css
.grain{position:fixed;inset:-50%;z-index:60;pointer-events:none;opacity:.07;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  animation:grain 1.2s steps(6) infinite}
@keyframes grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-2%)}60%{transform:translate(-2%,-4%)}80%{transform:translate(4%,2%)}}
@media(max-width:700px){.grain{opacity:.05}}
```
Zero network cost (inline SVG). **Reduced motion:** grain stays but stops moving. Use 0.04 to 0.08 opacity; higher looks dirty.

---

## R13 · Magnetic buttons (desktop only)

```js
if (G && !RM && FINE) $$('.magnetic').forEach(b => {
  const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .3); y((e.clientY - r.top - r.height / 2) * .4); });
  b.addEventListener('mouseleave', () => { x(0); y(0); });
});
```
**Mobile:** nothing (touch has no hover). **Reduced motion:** nothing.

---

## R14 · Custom cursor (desktop only)

```html
<div class="cursor" aria-hidden="true"></div>
```

```css
.cursor{position:fixed;left:0;top:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#C8A27C;pointer-events:none;z-index:90;mix-blend-mode:difference;display:none;opacity:0;transition:width .25s,height .25s,margin .25s}
.cursor.live{opacity:1}
.cursor.big{width:56px;height:56px;margin:-28px 0 0 -28px}
@media(hover:hover) and (pointer:fine){.has-cursor .cursor{display:block}}
```

```js
if (G && !RM && FINE) {
  document.body.classList.add('has-cursor');
  const c = $('.cursor'), cx = gsap.quickTo(c, 'x', { duration: .2 }), cy = gsap.quickTo(c, 'y', { duration: .2 });
  addEventListener('mousemove', e => { c.classList.add('live'); cx(e.clientX); cy(e.clientY); });
  $$('a,button,input,summary').forEach(a => { a.addEventListener('mouseenter', () => c.classList.add('big')); a.addEventListener('mouseleave', () => c.classList.remove('big')); });
}
```
Never hide the real cursor (`cursor:none`): it hurts usability. The dot follows alongside it.
**Mobile/Reduced motion:** not shown.

---

## R15 · Before/after slider (works without GSAP)

```html
<div class="ba" id="ba">
  <img class="after" src="after.jpg" alt="After">
  <img class="before" src="before.jpg" alt="Before">
  <div class="ba-handle" aria-hidden="true"></div>
  <input type="range" min="0" max="100" value="50" aria-label="Compare before and after">
</div>
```

```css
.ba{position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:20px;--pos:50%;touch-action:pan-y;user-select:none}
.ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ba .before{clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
.ba-handle{position:absolute;top:0;bottom:0;left:var(--pos);width:2px;background:#fff;transform:translateX(-1px)}
.ba-handle::after{content:"⟷";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;display:grid;place-items:center}
.ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}
@media(max-width:700px){.ba{aspect-ratio:4/5}}
```

```js
const ba = $('#ba');
if (ba) { const r = $('input', ba); r.addEventListener('input', () => ba.style.setProperty('--pos', r.value + '%')); }
```
The range input gives keyboard and screen-reader support for free. Use only real, consented photos;
label demo images "Illustrative" until the client sends theirs.

---

## R16 · Counters (count up once)

```html
<b data-count="1200">1200</b>
```

```js
if (G && !RM) $$('[data-count]').forEach(el => {
  const end = parseFloat(el.dataset.count); if (isNaN(end)) return;
  const o = { v: 0 };
  gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-IN') });
});
```
The real number is in the HTML, so no-JS, reduced motion and Google all see it. Indian grouping via `en-IN`.

---

## R17 · Sticky stacking cards

```html
<div class="stack"><article class="scard">…</article><article class="scard">…</article><article class="scard">…</article></div>
```

```css
.stack{display:grid;gap:22px}
.scard{position:sticky;top:12vh;min-height:50vh;border-radius:28px;padding:40px;background:#15151c;transform-origin:50% 0;overflow:hidden}
.scard::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--dim,0);pointer-events:none}
@media(max-width:900px){.scard{position:relative;top:auto;min-height:0}}
```

```js
if (G && !RM) gsap.matchMedia().add('(min-width: 901px)', () => {
  const cards = $$('.scard');
  cards.forEach((c, i) => { if (i === cards.length - 1) return;
    gsap.to(c, { scale: .92, '--dim': .6, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }); });
});
```
Dim with an overlay (`--dim`), not `opacity`, or the card underneath shows through.
**Mobile:** normal stacked cards. **Reduced motion:** sticky stack without scaling (still readable).

---

## R18 · SVG line drawing (logos, blueprints, mehendi, maps)

```html
<svg class="draw" viewBox="0 0 400 200" fill="none" stroke="#9C7A4E" stroke-width="2"><path d="M10 190 L10 80 L200 10 L390 80 L390 190 Z"/><path d="M160 190 V120 H240 V190"/></svg>
```

```js
if (G && !RM) $$('svg.draw').forEach(svg => {
  const paths = $$('path,line,polyline,circle,rect', svg);
  paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  gsap.to(paths, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', stagger: .15, scrollTrigger: { trigger: svg, start: 'top 80%', once: true } });
});
```
**Mobile:** same (cheap). **Reduced motion:** drawing shown complete.

---

## R19 · Split-flap / flip board (results, "today's bake", countdowns)

```html
<div class="flap" data-text="AIR 128"></div>
```

```css
.flap{display:flex;gap:4px;font:700 clamp(28px,5vw,64px)/1 ui-monospace,monospace}
.flap span{display:inline-grid;place-items:center;width:1.1ch;height:1.4em;background:#1b1b1b;color:#ffd23f;border-radius:6px}
```

```js
$$('.flap').forEach(el => {
  const target = el.dataset.text.toUpperCase(), chars = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  el.setAttribute('aria-label', target);
  el.innerHTML = [...target].map(() => '<span aria-hidden="true"> </span>').join('');
  const cells = $$('span', el);
  if (RM) { cells.forEach((c, i) => c.textContent = target[i]); return; }
  cells.forEach((c, i) => { let n = 0; const steps = 8 + i * 3;
    const id = setInterval(() => { c.textContent = n >= steps ? target[i] : chars[Math.random() * chars.length | 0]; if (n++ >= steps) clearInterval(id); }, 45); });
});
```
Use only true data (e.g., real selections with year). **Reduced motion:** final text immediately.

---

## R20 · Page preloader (once per session, max ~1.6 s)

```html
<!-- in <head>, before CSS: decides early so there is no flash -->
<script>try{if(!sessionStorage.getItem('seenPre')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-pre')}catch(e){}</script>
<div class="pre" aria-hidden="true"><span>Brand Name</span></div>
```

```css
.pre{position:fixed;inset:0;z-index:150;background:#23140F;color:#F4EEE6;display:none;place-items:center}
.js-pre .pre{display:grid;animation:preOut .3s 4s forwards}   /* safety net if JS/CDN fails */
@keyframes preOut{to{opacity:0;visibility:hidden}}
.pre span{font-size:8vw;overflow:hidden;display:block}
.pre i{display:inline-block;font-style:normal}
```

```js
const pre = $('.pre');
if (pre && document.documentElement.classList.contains('js-pre') && G) {
  try { sessionStorage.setItem('seenPre', 1); } catch (e) {}
  const s = $('span', pre); s.innerHTML = [...s.textContent].map(c => `<i>${c === ' ' ? '&nbsp;' : c.replace(/[<&]/g, '')}</i>`).join('');
  gsap.set(pre, { animation: 'none' });
  gsap.timeline({ onComplete: () => pre.remove() })
    .from('.pre i', { yPercent: 110, duration: .7, stagger: .025, ease: 'power3.out' })
    .to('.pre i', { yPercent: -110, duration: .5, stagger: .015, ease: 'power3.in' }, '+=.25')
    .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'expo.inOut' }, '-=.15');
} else if (pre) pre.remove();
```
Preloaders hurt real-world speed scores if they hide content long. Keep it under 1.6 s, once per session,
and never on a page whose main job is a quick call/WhatsApp action unless the brand truly needs it.

---

## R21 · Glassmorphism cards

```css
.glass{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:22px;
  backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 20px 60px rgba(0,0,0,.35)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:rgba(20,20,24,.85)}}
@media(max-width:700px){.glass{backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}}
```
Glass only works over something colourful (video, shader, photo). On flat backgrounds it just looks grey.
Keep text contrast ≥ 4.5:1: add `background:rgba(0,0,0,.35)` under small text if needed.
Blur is expensive on low-end Android: use it on a few cards, not on a 20-item grid.

---

## R22 · Form → WhatsApp (no backend)

```html
<form id="waForm"><label>Name<input name="name" required></label><label>Date<input name="date" type="date"></label><button type="submit">Send on WhatsApp →</button></form>
```

```js
const WA = '919000000000';                      // country code + number, digits only
$$('[data-wa]').forEach(a => a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`);
const form = $('#waForm');
if (form) form.addEventListener('submit', e => { e.preventDefault(); const f = new FormData(form);
  const msg = `Hi! I'd like to book.\nName: ${f.get('name')}\nDate: ${f.get('date') || 'flexible'}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener'); });
```
Say under the button that it opens WhatsApp and nothing is stored on the site.

---

## Test note
How these were tested (December 2026): every `html`/`css`/`js` block of R0 plus one recipe was put into
its own page and loaded in headless Chromium at 1440 px desktop, 390 px mobile, and desktop with reduced
motion. The page was scrolled top to bottom. All 23 pages (R1 to R22 and R2-3D) logged zero console
errors. The template using R1 was also checked for real playback (the Pexels clip played in Chromium).
What that test cannot prove: smoothness on a real low-end phone, and Safari/iOS quirks.
If you change a recipe, re-check it: open the page, open the browser console, scroll top to bottom, and
look for red errors.
