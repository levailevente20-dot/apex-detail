# 🎬 ANIMÁCIÓ UPGRADE PROMPT — APEX DETAIL WEBOLDAL
## A meglévő oldalt alakítsd át Awwwards-szintű, scroll-driven animációs élménnyé

---

## HELYZET

Van egy kész `index.html` + `style.css` + `main.js` fájl (az autokozmetika/ mappában).
Az oldal vizuálisan jó — sötét, arany akcentek, jó tipográfia.
**DE: nincs érdemi animáció.** Az oldal statikusan scrollozható, semmi sem mozog.

A cél: olyan animációs élmény mint ezeken az oldalakon:
- oryzo.co — scroll-driven 3D object animation, pinned sections
- sondaven.com — cinematic reveal, huge type animation, parallax depth
- awwwards díjas agency oldalak általában

---

## FELADAT

**Cseréld ki a teljes `main.js` fájlt**, és **egészítsd ki a `style.css`-t** a következő
animációkkal. A HTML struktúrát NE változtasd meg — csak JS és CSS módosítás.

Használd a **GSAP + ScrollTrigger** library-t CDN-ről:
```html
<!-- Ezt add hozzá az index.html <head> részébe, a többi script elé -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollToPlugin.min.js"></script>
```

---

## 1. PRELOADER — SPLIT SCREEN REVEAL

Az oldal betöltésekor:

```javascript
// 1. Fekete fullscreen overlay jelenik meg (már létezik vagy létre kell hozni)
// 2. Középen az "APEX DETAIL" szöveg stroke-animációval rajzolódik ki (SVG path vagy
//    letter-spacing 0 → normal + opacity 0 → 1), 1.2s alatt
// 3. Alatta számláló: 0% → 100%, 1.8s alatt, arany színnel
// 4. Amikor eléri 100%-ot: a preloader div két félre csúszik
//    - bal fél: translateX(-100%), 0.8s ease-in-out
//    - jobb fél: translateX(+100%), 0.8s ease-in-out
//    - GSAP timeline: gsap.to(".preloader-left", {x: "-100%", duration: 0.8})
//                     gsap.to(".preloader-right", {x: "100%", duration: 0.8}, "<")
// 5. Majd a hero szöveg animálódik be (lásd lent)

// HTML amit adj hozzá az index.html body elejéhez:
// <div class="preloader">
//   <div class="preloader-left"></div>
//   <div class="preloader-right"></div>
//   <div class="preloader-content">
//     <div class="preloader-logo">APEX DETAIL</div>
//     <div class="preloader-counter">0%</div>
//   </div>
// </div>
```

CSS a preloaderhez:
```css
.preloader { position: fixed; inset: 0; z-index: 9999; pointer-events: all; }
.preloader-left, .preloader-right {
  position: absolute; top: 0; width: 50%; height: 100%; background: #080808;
}
.preloader-left { left: 0; }
.preloader-right { right: 0; }
.preloader-content {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; z-index: 10;
}
.preloader-logo {
  font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 5vw, 5rem);
  color: #C9A96E; letter-spacing: 0.5em; opacity: 0;
}
.preloader-counter {
  font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
  color: rgba(255,255,255,0.4); letter-spacing: 0.3em; margin-top: 1rem;
}
```

---

## 2. HERO SZÖVEG — SORONKÉNTI REVEAL

A hero szekcióban a "RAGYOGJ", "MINDEN", "UTÓN." szavak külön-külön úsznak be
**alulról felfelé**, egymás után, staggerrel:

```javascript
// Minden hero szöveg sort wrap-elj egy .line-wrapper div-be (overflow: hidden)
// A belső span-t animáld: translateY(110%) → translateY(0)

// HTML módosítás (index.html-ben keresd meg a hero h1-et és módosítsd):
// <h1>
//   <div class="line-wrapper"><span class="line">RAGYOGJ</span></div>
//   <div class="line-wrapper"><span class="line">MINDEN</span></div>
//   <div class="line-wrapper"><span class="line">UTÓN.</span></div>
// </h1>

gsap.from(".hero .line", {
  yPercent: 110,
  duration: 1.2,
  stagger: 0.15,
  ease: "power4.out",
  delay: 2.5  // preloader után
});

// Alcím és gombok fade-in + slideup
gsap.from(".hero-subtitle, .hero-cta, .hero-stats", {
  opacity: 0,
  y: 30,
  duration: 1,
  stagger: 0.15,
  ease: "power3.out",
  delay: 3.2
});
```

CSS:
```css
.line-wrapper { overflow: hidden; display: block; }
.line { display: block; }
```

---

## 3. HERO HÁTTÉR — PARALLAX

A hero háttérkép scrollra lassabban mozog mint az oldal:

```javascript
gsap.to(".hero-bg", {
  yPercent: 30,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});
```

```css
.hero { overflow: hidden; }
.hero-bg { transform-origin: center; will-change: transform; }
```

---

## 4. NAVBAR — SCROLL VISELKEDÉS

```javascript
// Transparent → solid fekete átmenet scrollra
ScrollTrigger.create({
  start: "top -80",
  onEnter: () => gsap.to("nav", { backgroundColor: "rgba(8,8,8,0.95)",
    backdropFilter: "blur(20px)", duration: 0.4 }),
  onLeaveBack: () => gsap.to("nav", { backgroundColor: "transparent",
    backdropFilter: "blur(0px)", duration: 0.4 })
});

// Navbar hide/show scrollirány alapján
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const current = window.scrollY;
  if (current > lastScroll && current > 200) {
    gsap.to("nav", { yPercent: -100, duration: 0.4, ease: "power2.inOut" });
  } else {
    gsap.to("nav", { yPercent: 0, duration: 0.4, ease: "power2.inOut" });
  }
  lastScroll = current;
});
```

---

## 5. SZOLGÁLTATÁS KÁRTYÁK — STAGGERED REVEAL

Amikor a services szekció láthatóvá válik, a kártyák egymás után csúsznak be:

```javascript
gsap.from(".service-card", {
  opacity: 0,
  y: 80,
  duration: 0.9,
  stagger: 0.12,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".services-grid",
    start: "top 80%",
  }
});

// Kártya hover: kép zoom + overlay darkening
document.querySelectorAll(".service-card").forEach(card => {
  const img = card.querySelector("img");
  card.addEventListener("mouseenter", () => {
    gsap.to(img, { scale: 1.08, duration: 0.6, ease: "power2.out" });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(img, { scale: 1, duration: 0.6, ease: "power2.out" });
  });
});
```

---

## 6. SZEKCIÓ TITLE-ÖK — SORONKÉNTI REVEAL MINDENHOL

Minden `h2` cím az oldalon ugyanúgy animálódjon mint a hero (alulról felfelé, soronként):

```javascript
// Minden h2-t és h3-at automatikusan wrap-elj .line-wrapper + .line struktúrába
// majd animáld ScrollTrigger-rel

document.querySelectorAll("section h2, section h3").forEach(heading => {
  // Split text soronként
  const lines = heading.innerHTML.split('<br>').length > 1
    ? heading.innerHTML.split('<br>')
    : [heading.innerHTML];

  heading.innerHTML = lines.map(line =>
    `<div class="line-wrapper"><span class="line">${line}</span></div>`
  ).join('');

  gsap.from(heading.querySelectorAll(".line"), {
    yPercent: 100,
    duration: 1,
    stagger: 0.1,
    ease: "power4.out",
    scrollTrigger: {
      trigger: heading,
      start: "top 85%",
    }
  });
});
```

---

## 7. RÓLUNK SZEKCIÓ — PINNED SCROLL PANEL

Ez a legfontosabb "wow" effekt. Görgetésre a kép és szöveg egymáshoz képest
különböző sebességgel mozog (parallax), és a statisztikák egyenként "kattannak" be:

```javascript
// A rólunk szekció képe parallax-szal mozog
gsap.from(".about-image", {
  yPercent: -15,
  ease: "none",
  scrollTrigger: {
    trigger: ".about",
    start: "top bottom",
    end: "bottom top",
    scrub: 1
  }
});

// Statisztikák egyenként slide-in balról
gsap.from(".stat-item", {
  opacity: 0,
  x: -40,
  duration: 0.7,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".stats-grid",
    start: "top 80%"
  }
});

// Számlálók animációja (0 → végérték)
document.querySelectorAll(".stat-number").forEach(el => {
  const target = parseFloat(el.textContent);
  const isDecimal = el.textContent.includes(".");
  ScrollTrigger.create({
    trigger: el,
    start: "top 85%",
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: function() {
          el.textContent = isDecimal
            ? this.targets()[0].val.toFixed(1)
            : Math.round(this.targets()[0].val) + (el.dataset.suffix || "");
        }
      });
    }
  });
});
```

---

## 8. HORIZONTÁLIS GALÉRIA — SCROLL-DRIVEN

A galéria szekció úgy működik, hogy amíg görgetünk, a képek horizontálisan csúsznak:

```javascript
// A galéria container legyen position: sticky
// A képsor vízszintesen scrollozódik a függőleges scroll alapján

const gallery = document.querySelector(".gallery-track");
const gallerySection = document.querySelector(".gallery-section");

if (gallery && gallerySection) {
  const totalWidth = gallery.scrollWidth - window.innerWidth;

  gsap.to(gallery, {
    x: -totalWidth,
    ease: "none",
    scrollTrigger: {
      trigger: gallerySection,
      start: "top top",
      end: () => `+=${totalWidth}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1
    }
  });
}
```

CSS:
```css
.gallery-section { overflow: hidden; }
.gallery-track {
  display: flex;
  gap: 2rem;
  width: max-content;
  padding: 0 5vw;
}
.gallery-item {
  width: 70vw;
  max-width: 900px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 4px;
}
.gallery-item img {
  width: 100%;
  height: 70vh;
  object-fit: cover;
}
```

---

## 9. PROCESS LÉPÉSEK — TIMELINE ANIMÁCIÓ

A "Hogyan dolgozunk" szekció lépései egymás után jelennek meg, bal-jobb felváltva:

```javascript
gsap.from(".process-step", {
  opacity: 0,
  x: (index) => index % 2 === 0 ? -60 : 60,
  duration: 0.9,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".process",
    start: "top 75%",
  }
});

// A összekötő vonal animálódik felülről lefelé
gsap.from(".process-line", {
  scaleY: 0,
  transformOrigin: "top center",
  duration: 1.5,
  ease: "power2.inOut",
  scrollTrigger: {
    trigger: ".process",
    start: "top 70%",
  }
});
```

---

## 10. VÉLEMÉNYEK — FADE CAROUSEL

```javascript
// Automatikus váltás 4 másodpercenként
// Aktív vélemény: opacity 1, scale 1
// Inaktív: opacity 0.3, scale 0.95
// Átmenet: GSAP crossfade, 0.6s

let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-item");

function nextTestimonial() {
  gsap.to(testimonials[currentTestimonial], { opacity: 0.3, scale: 0.97, duration: 0.5 });
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  gsap.to(testimonials[currentTestimonial], { opacity: 1, scale: 1, duration: 0.5 });
}

setInterval(nextTestimonial, 4000);
testimonials.forEach((t, i) => {
  gsap.set(t, { opacity: i === 0 ? 1 : 0.3, scale: i === 0 ? 1 : 0.97 });
});
```

---

## 11. CONTACT SZEKCIÓ — FULLSCREEN CINEMATIC CTA

```javascript
// A CTA főcím betűnként animálódik be (char split)
const ctaTitle = document.querySelector(".cta-title");
if (ctaTitle) {
  const chars = ctaTitle.textContent.split("");
  ctaTitle.innerHTML = chars.map(c =>
    c === " " ? " " : `<span class="char">${c}</span>`
  ).join("");

  gsap.from(".cta-title .char", {
    opacity: 0,
    y: 50,
    rotateX: -90,
    stagger: 0.03,
    duration: 0.6,
    ease: "back.out(1.5)",
    scrollTrigger: {
      trigger: ".cta-section",
      start: "top 70%"
    }
  });
}

// Háttérkép erőteljes parallax
gsap.to(".cta-bg", {
  yPercent: 20,
  ease: "none",
  scrollTrigger: {
    trigger: ".cta-section",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});
```

---

## 12. CUSTOM CURSOR UPGRADE

```javascript
const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

// Ha nem léteznek, hozd létre:
// <div class="cursor"></div>
// <div class="cursor-dot"></div>

let mouseX = 0, mouseY = 0;
let curX = 0, curY = 0;

document.addEventListener("mousemove", e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.1 });
});

// Lag-gel követő nagy kör
gsap.ticker.add(() => {
  curX += (mouseX - curX) * 0.1;
  curY += (mouseY - curY) * 0.1;
  gsap.set(cursor, { x: curX, y: curY });
});

// Hover state linkeken és gombokon
document.querySelectorAll("a, button, .service-card").forEach(el => {
  el.addEventListener("mouseenter", () => {
    gsap.to(cursor, { scale: 3, backgroundColor: "#C9A96E",
      opacity: 0.3, duration: 0.3 });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(cursor, { scale: 1, backgroundColor: "transparent",
      opacity: 1, duration: 0.3 });
  });
});
```

CSS:
```css
.cursor {
  position: fixed; width: 40px; height: 40px; border: 1px solid #C9A96E;
  border-radius: 50%; pointer-events: none; z-index: 9998;
  transform: translate(-50%, -50%); mix-blend-mode: difference;
}
.cursor-dot {
  position: fixed; width: 6px; height: 6px; background: #C9A96E;
  border-radius: 50%; pointer-events: none; z-index: 9999;
  transform: translate(-50%, -50%);
}
@media (hover: none) { .cursor, .cursor-dot { display: none; } }
```

---

## 13. SMOOTH SCROLL — LENIS

Add hozzá a Lenis smooth scroll library-t (ez adja az "olajos" görgetés érzetet):

```html
<script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>
```

```javascript
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

// GSAP ScrollTrigger + Lenis összekapcsolása
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

---

## 14. FOOTER — NAGY SZÖVEG SCROLL REVEAL

```javascript
// Footer logó nagy méretben, horizontálisan scroll-ra mozog
gsap.to(".footer-logo-large", {
  xPercent: -20,
  ease: "none",
  scrollTrigger: {
    trigger: "footer",
    start: "top bottom",
    end: "bottom top",
    scrub: 1
  }
});
```

---

## ÖSSZEFOGLALÁS — MIT KELL PONTOSAN CSINÁLNI

1. **index.html-be** add hozzá a `<head>`-be:
   - GSAP + ScrollTrigger + ScrollToPlugin CDN script tagek
   - Lenis CDN script tag
   - Preloader HTML (body elején)
   - Cursor div-ek (body elején)

2. **Cseréld ki teljesen a `main.js`-t** a fenti kódokkal (egyesítve, modulárisan)

3. **`style.css`-be** add hozzá:
   - Preloader stílusok
   - Cursor stílusok
   - `.line-wrapper` / `.line` stílusok
   - Gallery horizontal track stílusok
   - `html { scroll-behavior: auto; }` — mert a Lenis kezeli ezt

4. **Tesztelés után** ellenőrizd:
   - Preloader fut és eltűnik
   - Hero szövegek beanimálódnak
   - Scrollra minden szekció reveal-el
   - Horizontal galéria scroll-driven
   - Custom cursor követi az egeret
   - Lenis smooth scroll működik

**A végeredmény: az oldal scrollozásakor minden elem életre kel,
pont úgy mint az oryzo.co vagy sondaven.com oldalakon.**
