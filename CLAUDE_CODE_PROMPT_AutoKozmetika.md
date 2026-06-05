# 🚗 CLAUDE CODE PROMPT — LUXE AUTO KOZMETIKA WEBOLDAL

> **Skill referencia (kötelező elolvasni első lépésként):**
> ```
> Read /mnt/skills/public/frontend-design/SKILL.md before writing any code.
> ```

---

## 🎯 FELADAT ÖSSZEFOGLALÁS

Készíts egy **egyoldalas, teljesen animált, Awwwards-szintű prémium weboldalt** egy autókozmetikai stúdiónak. A stílus neve: **Dark Cinematic Immersive Web** — sötét, filmszerű, scroll-triggered animációkkal, brutális display tipográfiával, parallax effektekkel és luxury editorial vizualitással. Pontosan olyan hatást kell keltenie, mint az `oryzo.co`, `sondaven.com` vagy hasonló Awwwards díjas weboldalak.

---

## 🏗️ PROJEKT STRUKTÚRA

```
autokozmetika/
├── index.html
├── style.css
├── main.js
├── assets/
│   ├── hero-bg.jpg          ← TE BIZTOSÍTOD (lásd lent)
│   ├── service-1.jpg        ← TE BIZTOSÍTOD
│   ├── service-2.jpg        ← TE BIZTOSÍTOD
│   ├── service-3.jpg        ← TE BIZTOSÍTOD
│   ├── gallery-1.jpg        ← TE BIZTOSÍTOD
│   ├── gallery-2.jpg        ← TE BIZTOSÍTOD
│   ├── gallery-3.jpg        ← TE BIZTOSÍTOD
│   └── logo.svg             ← generáld SVG-ben
```

---

## 🎨 DESIGN IRÁNY — DARK CINEMATIC IMMERSIVE

### Stílus neve iparágban:
**"Awwwards Dark Editorial / Luxury Immersive Scroll"**
- Hasonló referenciák: awwwards.com legjobb díjas oldalai, agency portfóliók
- Kulcsszavak: `scroll-driven`, `cinematic`, `dark luxury`, `brutalist typography`, `parallax depth`

### Kötelező vizuális elemek:
- **Háttér:** `#080808` — szinte teljesen fekete, nem szürke
- **Fő akcentszín:** `#C9A96E` — champagne arany (luxus autó + prémium érzet)
- **Másodlagos:** `#FFFFFF` — tiszta fehér szövegekhez
- **Textúra:** CSS-ben generált `noise/grain overlay` az egész oldalon (opacity: 0.04)
- **Tipográfia:** 
  - Display: `'Playfair Display'` vagy `'Cormorant Garamond'` (Google Fonts) — nagybetűs hero szövegekhez
  - Body: `'DM Sans'` vagy `'Outfit'` — olvasható, modern
- **Cursor:** Custom cursor — fehér kör, ami a linkek felett arannyá válik és kinyílik
- **Scrollbar:** Elrejtve, de müxik

### Kötelező animációk és effektek:

#### 1. PRELOADER (2-3 másodperc)
```
- Fekete képernyő
- Középen a logó animálva jelenik meg stroke-draw animációval (SVG)
- Számláló: 0% → 100% töltés
- Majd a screen két félre csúszik (split reveal) és megjelenik az oldal
```

#### 2. CUSTOM CURSOR
```javascript
// Kövesd az egér mozgását 80ms lag-gel (smooth lerp)
// Alap: 12px fehér kör, outline: 1px arany
// Linken/gombon: kinyúlik 40px-re, arany kitöltés, 0.4s ease
// Kattintáskor: összenyomódik 6px-re
```

#### 3. HERO SZEKCIÓ — Fullscreen
```
- Fullscreen video VAGY kép háttér parallax-szal
- Nagy szöveg: "RAGYOGJ" / "MINDEN KILOMÉTER UTÁN" — két sor, staggered reveal
- Betűk alulról felfelé csúsznak be (transform: translateY(120px) → 0), 0.8s cubic-bezier
- Scroll indicator: animált vonal lefele + "SCROLL" felirat
- Overlay: linear-gradient(to bottom, transparent 40%, #080808 100%)
```

#### 4. SCROLL-TRIGGERED REVEAL — Minden szekciónál
```javascript
// IntersectionObserver minden .reveal elemre
// threshold: 0.15
// animáció: opacity 0→1, translateY 60px→0, 0.7s ease
// stagger: minden gyerek elem 0.1s késéssel
```

#### 5. HORIZONTÁLIS SCROLL GALÉRIA
```
- Pinned container, ahol az elemek horizontálisan scrolloznak
- GSAP ScrollTrigger NÉLKÜL: pure CSS scroll-snap + JS scroll mapping
- 4-6 autó előtte/utána kép egymás mellett
```

#### 6. SZÁMLÁLÓ ANIMÁCIÓ
```javascript
// Amikor a statisztika szekció láthatóvá válik:
// 0 → 847 (elvégzett kezelés), 0 → 12 (év tapasztalat), 0 → 4.9 (értékelés)
// Easing: easeOutExpo, 2 másodperc
```

#### 7. MARQUEE SZALAG
```css
/* Végtelen futó szöveg: "CERAMIC COATING • PAINT PROTECTION FILM • RÉSZLETES TISZTÍTÁS • POLÍROZÁS • " */
/* Két sor, ellentétes irányban */
/* CSS-only animation, 20s linear infinite */
```

#### 8. MAGNETIC BUTTON EFFECT
```javascript
// A CTA gomb vonzza a kurzort 80px sugarú körben
// mousemove eseményre: a gomb enyhén követi az egeret (max 15px offset)
// mouseleave: spring animációval visszaugrik
```

---

## 📄 BLOKKOK TARTALMA (SZÖVEG)

### NAVBAR
```
Logo: "APEX DETAIL" (SVG, arany)
Menüpontok: Szolgáltatások | Munkáink | Rólunk | Kapcsolat
CTA gomb: "IDŐPONTFOGLALÁS" — arany border, hover: arany fill
```

### HERO SZEKCIÓ
```
Felső felirat (kicsi, arany, letter-spacing: 0.4em): "PRÉMIUM AUTÓKOZMETIKA • BUDAPEST"

Főcím (display, fehér, 9-12vw):
RAGYOGJ
MINDEN UTÓN.

Alcím (body, fehér 60% opacity, max-width: 500px):
"Az Apex Detail nem csupán tisztít — újjászül. 
Kézzel végzett kezelések, profi anyagok, tökéletes eredmény."

CTA gomb: "IDŐPONTOT FOGLALOK" + "MUNKÁINK MEGTEKINTÉSE"

Adat-trio (bal alul, kis betűk):
847+ elvégzett kezelés | 12 év tapasztalat | 4.9★ értékelés
```

### SERVICES SZEKCIÓ
```
Felső felirat: "SZOLGÁLTATÁSAINK"
Főcím: "Minden autó egy történet. Mi szépítjük a folytatást."

KÁRTYA 1 — EXTERIOR DETAIL
Ár: 35.000 Ft-tól
Szöveg: "Teljes külső tisztítás, kézi polímervédelem, üvegbehandzsanolás, 
gumi- és műanyagápolás. Az első benyomás számít — tegyük emlékezetessé."
Badge: "LEGNÉPSZERŰBB"

KÁRTYA 2 — CERAMIC COATING
Ár: 120.000 Ft-tól  
Szöveg: "9H keménységű kerámia réteg, amely 2-5 évig védi a fényezést. 
Vízlepergető, karcálló, UV-védő. Egyszer befektetés, évekig eredmény."
Badge: "PRÉMIUM"

KÁRTYA 3 — PAINT CORRECTION
Ár: 80.000 Ft-tól
Szöveg: "Gépi polírozással eltávolítjuk a karcokat, örvény-jeleket és 
fényezéskárosodást. Az eredmény: gyárihoz közeli, tükörfényes felület."
Badge: "SZAKÉRTŐI"

KÁRTYA 4 — INTERIOR DETAIL
Ár: 25.000 Ft-tól
Szöveg: "Mélytisztítás, szagtalanítás, bőrápolás, plasztik restauráció. 
A belső tér, ahol napjaid teled — legyen méltó hozzád."
Badge: "TELJES KÖRŰ"

KÁRTYA 5 — PPF FÓLIÁZÁS
Ár: 180.000 Ft-tól
Szöveg: "Paint Protection Film — láthatatlan, öngyógyító fólia, amely 
megvédi a karosszériát a kőfelcsapódásoktól és a karcoktól. Életfogytig tartó befektetés."
Badge: "ULTIMATE"

KÁRTYA 6 — HEADLIGHT RESTORATION
Ár: 15.000 Ft-tól
Szöveg: "Sárgult, elhomályosult fényszórók visszaállítása az eredeti 
átlátszóságra. Biztonságosabb éjszakai látás, frissebb megjelenés."
Badge: "GYORS"
```

### MARQUEE SZALAG (SERVICES UTÁN)
```
CERAMIC COATING • PAINT CORRECTION • INTERIOR DETAIL • PPF FÓLIÁZÁS • EXTERIOR WASH • POLÍROZÁS • ÜVEGBEVONAT • KARCELTÁVOLÍTÁS • 
```

### MUNKÁINK SZEKCIÓ (GALÉRIA)
```
Felső felirat: "MUNKÁINK"
Főcím: "Előtte. Utána. Különbség."
Alcím: "Minden kép valódi ügyfél, valódi eredmény. Nem szűrő, nem photoshop — csak munka."

[Horizontális scroll galéria — TE BIZTOSÍTOD A KÉPEKET]
Képek aránya: 16:9 landscape
Minden kép alá: autó típusa + elvégzett kezelés neve
```

### RÓLUNK SZEKCIÓ
```
Bal oldal (szöveg):
Felső felirat: "AZ APEX DETAIL STORY"
Főcím: "Nem azért csináljuk, mert kötelező. Azért, mert szeretjük."

Szöveg 1:
"2012-ben két autórajongó döntötte el, hogy a szenvedélyből hivatást csinál. 
Azóta több mint 847 autón hagytuk rajta a kezünket — és mindig ugyanolyan 
alapossággal, mint az elsőn."

Szöveg 2:
"Csak professzionális, márkaneves termékeket használunk: Koch Chemie, 
Gyeon, Gtechniq. Mert az autód megérdemli a legjobbat."

Statisztikák:
847+ | Elvégzett kezelés
12 ÉV | Tapasztalat  
4.9★ | Google értékelés
100% | Elégedett ügyfél

Jobb oldal: [KÉP a műhelyről — TE BIZTOSÍTOD]
```

### PROCESS / HOGYAN DOLGOZUNK SZEKCIÓ
```
Főcím: "Az Apex Detail módszer"
Alcím: "Négy lépés a tökéletes eredményhez"

LÉPÉS 1: KONZULTÁCIÓ
"Felmérjük az autó állapotát, megismerjük az elvárásokat. 
Nincs rejtett költség, nincs meglepetés."

LÉPÉS 2: ELŐKÉSZÍTÉS  
"Mélytisztítás, kémiai dekontamináció, clay bar kezelés. 
Az alap, amin minden más múlik."

LÉPÉS 3: KEZELÉS
"Kézzel, aprólékosan, türelemmel. Minden részlet számít — 
a küszöbtől a tetőig."

LÉPÉS 4: MINŐSÉGELLENŐRZÉS
"LED-es fényes vizsgálat, részletes dokumentáció, ügyfélátadás. 
Addig nem adjuk ki, amíg mi magunk nem vagyunk elégedettek."
```

### VÉLEMÉNYEK SZEKCIÓ
```
Főcím: "Amit ügyfeleink mondanak"

VÉLEMÉNY 1 — Kovács Ábrahám, BMW M5 tulajdonos:
★★★★★
"Már három éve az Apex Detail kezeli az autómat. 
Ceramic coating után az autóm egy éve néz ki, mint új. 
Semmi más nem is jön szóba többé."

VÉLEMÉNY 2 — Balogh Petra, Porsche 911 tulajdonos:
★★★★★
"PPF fóliázásra vittem be, és lenyűgözött a precizitás. 
Minden szál hajszálon pontos. Igazi profik."

VÉLEMÉNY 3 — Tóth Gergely, Tesla Model S tulajdonos:
★★★★★
"Paint correction után nem ismertem rá az autómra. 
Azt hittem, el kell fényeztetni — ehelyett alig többe 
került, és gyárhoz közeli az eredmény."
```

### CONTACT / CTA SZEKCIÓ
```
Háttér: fullscreen kép VAGY sötét gradient

Főcím (nagy, display): 
"KÉSZEN ÁLLSZ,
HOGY ÚJJÁSZÜLESSÉK?"

Alcím:
"Foglalj időpontot még ma — az első konzultáció díjmentes."

KAPCSOLAT ADATOK:
📍 Budapest, XIV. kerület, Mexikói út 14.
📞 +36 30 123 4567
📧 hello@apexdetail.hu
⏰ H-P: 8:00–18:00 | Szo: 9:00–14:00

FORM:
- Név mező
- Telefonszám mező
- Autó típusa mező
- Kívánt szolgáltatás (dropdown)
- Üzenet (textarea)
- KÜLDÉS gomb (arany, magnetic effect)

Google Maps embed (sötét stílusú)
```

### FOOTER
```
Logo: APEX DETAIL
Tagline: "Prémium autókozmetika Budapest szívében"

Linkek: Szolgáltatások | Munkáink | Rólunk | ÁSZF | Adatkezelés

Social: Instagram | Facebook | TikTok (ikonok, hover arany)

Copyright: © 2025 Apex Detail. Minden jog fenntartva.
```

---

## ⚙️ TECHNIKAI SPECIFIKÁCIÓ

### Függőségek (CDN-ről, NPM tilos):
```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">

<!-- Semmi más külső library! Pure vanilla JS + CSS -->
```

### CSS Architektúra:
```css
/* CSS Custom Properties */
:root {
  --black: #080808;
  --gold: #C9A96E;
  --gold-light: #E8C98A;
  --white: #FFFFFF;
  --white-60: rgba(255,255,255,0.6);
  --white-20: rgba(255,255,255,0.2);
  
  /* Typography scale */
  --display: clamp(4rem, 9vw, 12rem);
  --h2: clamp(2.5rem, 5vw, 6rem);
  --h3: clamp(1.5rem, 2.5vw, 2.5rem);
  --body: clamp(1rem, 1.2vw, 1.2rem);
  
  /* Spacing */
  --section-padding: clamp(6rem, 12vw, 14rem);
}
```

### JavaScript modulok (egy fájlban, IIFE pattern):
```javascript
// 1. Preloader
// 2. Custom Cursor
// 3. Smooth Scroll (natív CSS scroll-behavior: smooth + JS tweaks)
// 4. IntersectionObserver reveal animációk
// 5. Parallax (requestAnimationFrame alapú, gyengébb gépekre is)
// 6. Számlálók animációja
// 7. Horizontal gallery scroll mapping
// 8. Magnetic button
// 9. Navbar scroll behavior (transparent → solid)
// 10. Form validation és küldés
```

### Performance:
- `will-change: transform` csak aktív animációkon
- Képek: `loading="lazy"`, `decoding="async"`
- `prefers-reduced-motion` media query: minden animáció kikapcsol
- Mobile: parallax kikapcsol, egyszerűsített animációk

### Responsive:
- Desktop-first design
- Breakpoints: 1200px | 900px | 600px
- Mobile-on: hamburger menü, egyszerűsített layout, nincs horizontal scroll

---

## 🖼️ KÉPEK — AMIKET TE KELL BIZTOSÍTS

Az alábbi képeket Claude nem tudja legenerálni — ezeket neked kell elkészíteni vagy megvenni:

| Fájlnév | Leírás | Méret ajánlott | Forrás javaslat |
|---|---|---|---|
| `hero-bg.jpg` | Sötét tónusú autó (oldalnézet, stúdió fény) | 1920×1080px min | Saját fotó / Unsplash |
| `service-1.jpg` | Kéz polírozza az autót | 800×600px | Saját fotó |
| `service-2.jpg` | Ceramic coating felvitel | 800×600px | Saját fotó |
| `service-3.jpg` | Autó belső részletes tisztítás | 800×600px | Saját fotó |
| `gallery-1.jpg` … `gallery-6.jpg` | Előtte-utána vagy kész eredmény fotók | 1200×800px | Saját munkák fotói |
| `workshop.jpg` | A műhely belseje | 1200×800px | Saját fotó |
| `team.jpg` | Csapatfotó vagy munka közben | 800×800px | Saját fotó |

**Tipp a fotókhoz:**
- Világítás: oldalsó, sötét stúdió fény a legjobb hatáshoz
- Szín: sötét/fekete autók néznek ki legjobban ilyen oldalon
- Ha nincs saját fotód: `unsplash.com` keresési javaslat: `"car detailing dark studio"`, `"ceramic coating"`, `"car polish"`

---

## 🚀 AMIT CLAUDE CODE MAGÁTÓL MEGCSINÁL

- ✅ Teljes HTML struktúra szemantikusan
- ✅ Az összes CSS animáció és effekt
- ✅ Teljes JavaScript (preloader, cursor, parallax, stb.)
- ✅ Logo SVG generálva
- ✅ Placeholder képek `via.placeholder.com`-ról (majd cseréled le)
- ✅ Form validáció
- ✅ Teljes szöveg (fent leírva)
- ✅ Noise texture CSS-ben generálva (SVG filter)
- ✅ Google Maps embed (placeholder)
- ✅ Responsive design
- ✅ Meta tagek, OG tagek, favicon

---

## 📋 VÉGSŐ UTASÍTÁSOK CLAUDE CODE-NAK

```
1. Olvasd el először: /mnt/skills/public/frontend-design/SKILL.md

2. Hozz létre egy `autokozmetika/` mappát

3. Készítsd el az összes fájlt egy menetben:
   - index.html (teljes, production-ready)
   - style.css (minden animáció, minden effekt)
   - main.js (minden interakció, minden JS logika)

4. Használj kizárólag vanilla JS-t és CSS-t (sem jQuery, sem GSAP, sem más library)

5. A dizájnnak pontosan Dark Cinematic Immersive stílusúnak kell lennie:
   - Fekete háttér (#080808)
   - Champagne arany akcentek (#C9A96E)
   - Cormorant Garamond display betűtípus
   - Grain overlay textúra
   - Preloader split-screen reveal-lel
   - Custom cursor
   - Scroll-triggered animációk IntersectionObserver-rel
   - Magnetic CTA gomb
   - Végtelen marquee szalag
   - Horizontális scroll galéria
   - Számlálók animálva

6. Minden placeholder képet URL-ből tölts be (https://picsum.photos/...)
   úgy, hogy könnyen ki lehessen cserélni lokális képekre

7. Az oldal legyen teljesen működőképes, megnyitható egyszerű HTML fájlként
   (nincs szerver szükséges, nincs build step)

8. A kód legyen clean, kommentezett, és logikusan szervezett

9. Teszteld mentálisan minden animációt — ha nem tűnik "wow"-nak, javítsd
```

---

**Elkészítési idő becsült:** 15-25 perc Claude Code-dal  
**Végeredmény:** Egyetlen `autokozmetika/` mappa, amit bemásolsz a tárhelyedre és azonnal működik.

*Készítette: Claude Sonnet 4.6 — Apex Detail projekt, 2025*
