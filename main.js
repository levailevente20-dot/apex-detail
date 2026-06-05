/* ============================================
   APEX DETAIL — main.js — GSAP + Lenis
   ============================================ */

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ============================================
   1. LENIS SMOOTH SCROLL
   ============================================ */
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ============================================
   2. PRELOADER
   ============================================ */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counter   = document.getElementById('preloaderCount');
  if (!preloader || !counter) return;

  document.body.style.overflow = 'hidden';

  const tl = gsap.timeline();

  // Logo fade + letter-spacing reveal
  tl.to('.preloader-logo', {
    opacity: 1,
    letterSpacing: '0.5em',
    duration: 1.2,
    ease: 'power3.out',
  }, 0.3);

  // Counter 0 → 100%
  tl.to({ val: 0 }, {
    val: 100,
    duration: 1.8,
    ease: 'power1.inOut',
    onUpdate: function () {
      counter.textContent = Math.round(this.targets()[0].val) + '%';
    },
  }, 0.3);

  // Split screen exit
  tl.to('.preloader-left',  { x: '-100%', duration: 0.8, ease: 'power3.inOut' }, '+=0.2')
    .to('.preloader-right', { x: '100%',  duration: 0.8, ease: 'power3.inOut' }, '<')
    .to('.preloader-content', { opacity: 0, duration: 0.3 }, '<');

  tl.call(() => {
    preloader.style.pointerEvents = 'none';
    document.body.style.overflow  = '';
    setTimeout(() => { preloader.style.display = 'none'; }, 100);
    initHeroAnimations();
    ScrollTrigger.refresh();
  });
})();

/* ============================================
   3. HERO ANIMATIONS (after preloader)
   ============================================ */
function initHeroAnimations() {
  // Lines: clip reveal from bottom
  gsap.set('.hero .line', { yPercent: 110 });
  gsap.to('.hero .line', {
    yPercent: 0,
    duration: 1.2,
    stagger: 0.14,
    ease: 'power4.out',
  });

  // Eyebrow
  gsap.set('.hero__eyebrow', { opacity: 0, y: 20 });
  gsap.to('.hero__eyebrow', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out',
    delay: 0.3,
  });

  // Subtitle, CTAs, stats, scroll indicator
  const fadeEls = ['.hero__subtitle', '.hero__ctas', '.hero__stats', '.hero__scroll-indicator'];
  gsap.set(fadeEls, { opacity: 0, y: 30 });
  gsap.to(fadeEls, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.14,
    ease: 'power3.out',
    delay: 0.6,
  });
}

/* ============================================
   4. HERO PARALLAX
   ============================================ */
gsap.to('.hero__bg', {
  yPercent: 28,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
});

/* ============================================
   5. NAVBAR BEHAVIOR
   ============================================ */
(function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;

  ScrollTrigger.create({
    start: 'top -80',
    onEnter:     () => gsap.to(nav, { backgroundColor: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(20px)', duration: 0.4 }),
    onLeaveBack: () => gsap.to(nav, { backgroundColor: 'transparent',       backdropFilter: 'blur(0px)',  duration: 0.4 }),
  });

  let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    if (scroll > lastY && scroll > 200) {
      gsap.to(nav, { yPercent: -100, duration: 0.4, ease: 'power2.inOut' });
    } else {
      gsap.to(nav, { yPercent: 0, duration: 0.4, ease: 'power2.inOut' });
    }
    lastY = scroll;
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      hamburger.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
})();

/* ============================================
   6. SECTION TITLE SPLIT — EVERY H2 / H3
   ============================================ */
document.querySelectorAll('section h2, section h3').forEach(heading => {
  // skip hero (already done) and cta-title (char-split below)
  if (heading.closest('.hero') || heading.classList.contains('cta-title')) return;

  const parts = heading.innerHTML.includes('<br>')
    ? heading.innerHTML.split('<br>')
    : [heading.innerHTML];

  heading.innerHTML = parts.map(p =>
    `<span class="line-wrapper"><span class="line">${p}</span></span>`
  ).join('');

  gsap.from(heading.querySelectorAll('.line'), {
    yPercent: 100,
    duration: 1,
    stagger: 0.1,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: heading,
      start: 'top 88%',
    },
  });
});

/* ============================================
   7. GENERIC FADE-UP REVEALS (eyebrows, subtitles, paras)
   ============================================ */
gsap.utils.toArray('.eyebrow, .section-subtitle, .about__para, .contact__detail, .footer__tagline').forEach(el => {
  gsap.from(el, {
    opacity: 0,
    y: 30,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 90%',
    },
  });
});

/* ============================================
   8. SERVICES — STAGGERED CARD REVEAL
   ============================================ */
gsap.from('.service-card', {
  opacity: 0,
  y: 80,
  duration: 0.9,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.services__grid',
    start: 'top 82%',
  },
});

document.querySelectorAll('.service-card').forEach(card => {
  const img = card.querySelector('img');
  if (!img) return;
  card.addEventListener('mouseenter', () => gsap.to(img, { scale: 1.08, duration: 0.6, ease: 'power2.out' }));
  card.addEventListener('mouseleave', () => gsap.to(img, { scale: 1,    duration: 0.6, ease: 'power2.out' }));
});

/* ============================================
   9. HORIZONTAL GALLERY — SCROLL-DRIVEN PIN
   ============================================ */
(function initGallery() {
  const track   = document.querySelector('.gallery-track');
  const section = document.querySelector('.gallery-section');
  if (!track || !section) return;

  const isMobile = window.innerWidth < 768;
  if (isMobile) {
    // Mobile: simple horizontal snap
    track.style.overflowX = 'auto';
    track.style.scrollSnapType = 'x mandatory';
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.style.scrollSnapAlign = 'start';
    });
    return;
  }

  // Wait for layout
  requestAnimationFrame(() => {
    const totalWidth = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        id: 'gallery-pin',
        trigger: section,
        start: 'top top',
        end: () => `+=${totalWidth + 200}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Gallery items subtle scale-in as they enter
    document.querySelectorAll('.gallery-item').forEach(item => {
      gsap.from(item, {
        scale: 0.92,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          containerAnimation: ScrollTrigger.getById('gallery-pin'),
          start: 'left right',
          end: 'left center',
          scrub: true,
        },
      });
    });
  });
})();

/* ============================================
   10. ABOUT — PARALLAX IMAGE + STATS SLIDE-IN
   ============================================ */
gsap.from('.about__image', {
  yPercent: -12,
  ease: 'none',
  scrollTrigger: {
    trigger: '.about',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,
  },
});

gsap.from('.about__stat', {
  opacity: 0,
  x: -40,
  duration: 0.7,
  stagger: 0.14,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.about__stats',
    start: 'top 82%',
  },
});

/* ---- Counters ---- */
document.querySelectorAll('.counter-item').forEach(el => {
  const target    = parseFloat(el.dataset.target);
  const suffix    = el.dataset.suffix || '';
  const decimal   = parseInt(el.dataset.decimal || '0', 10);
  const numEl     = el.querySelector('.about__stat-num');
  if (!numEl) return;

  ScrollTrigger.create({
    trigger: el,
    start: 'top 86%',
    once: true,
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () {
          numEl.textContent = this.targets()[0].val.toFixed(decimal) + suffix;
        },
        onComplete: () => {
          numEl.textContent = target.toFixed(decimal) + suffix;
        },
      });
    },
  });
});

/* ============================================
   11. PROCESS — LEFT/RIGHT STAGGER
   ============================================ */
gsap.from('.process__step', {
  opacity: 0,
  x: (i) => i % 2 === 0 ? -60 : 60,
  duration: 0.9,
  stagger: 0.18,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.process__grid',
    start: 'top 78%',
  },
});

/* ============================================
   12. TESTIMONIALS — FADE CAROUSEL
   ============================================ */
(function initTestimonials() {
  const items = document.querySelectorAll('.testimonial-item');
  if (items.length < 2) return;

  let current = 0;
  let timer = null;

  function next() {
    gsap.to(items[current], { opacity: 0.3, scale: 0.97, duration: 0.5, ease: 'power2.out' });
    current = (current + 1) % items.length;
    gsap.to(items[current], { opacity: 1,   scale: 1,    duration: 0.5, ease: 'power2.out' });
  }

  function startCarousel() {
    gsap.set(items,     { opacity: 0.3, scale: 0.97 });
    gsap.set(items[0],  { opacity: 1,   scale: 1    });
    timer = setInterval(next, 4200);
  }

  items.forEach(item => {
    item.addEventListener('mouseenter', () => clearInterval(timer));
    item.addEventListener('mouseleave', () => { timer = setInterval(next, 4200); });
    item.addEventListener('click', () => {
      const idx = Array.from(items).indexOf(item);
      if (idx === current) return;
      gsap.to(items[current], { opacity: 0.3, scale: 0.97, duration: 0.4 });
      current = idx;
      gsap.to(items[current], { opacity: 1, scale: 1, duration: 0.4 });
    });
  });

  // Grid fades in first, carousel starts only after animation completes
  gsap.from('.testimonials__grid', {
    opacity: 0,
    y: 50,
    duration: 0.9,
    ease: 'power3.out',
    onComplete: startCarousel,
    scrollTrigger: { trigger: '.testimonials__grid', start: 'top 82%', once: true },
  });
})();

/* ============================================
   13. CONTACT — CHAR SPLIT + PARALLAX BG
   ============================================ */
(function initContact() {
  const title = document.querySelector('.cta-title');
  if (title) {
    const parts = title.innerHTML.split('<br>');
    title.innerHTML = parts.map(p => {
      const chars = p.split('').map(c =>
        c.trim() === '' ? ' ' : `<span class="char">${c}</span>`
      ).join('');
      return `<span class="line-wrapper" style="display:block">${chars}</span>`;
    }).join('');

    gsap.from('.cta-title .char', {
      opacity: 0,
      y: 45,
      rotateX: -80,
      stagger: 0.025,
      duration: 0.55,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '.cta-section',
        start: 'top 72%',
      },
    });
  }

  gsap.to('.cta-bg', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Form reveal
  gsap.from('.contact__form .form-group, .contact__form .btn', {
    opacity: 0,
    y: 25,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__form', start: 'top 82%' },
  });

  gsap.from('.contact__info .contact__detail, .contact__map', {
    opacity: 0,
    x: -30,
    stagger: 0.1,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__info', start: 'top 82%' },
  });
})();

/* ============================================
   14. FOOTER — BIG LOGO PARALLAX SCROLL
   ============================================ */
gsap.to('.footer__big-logo', {
  xPercent: -18,
  ease: 'none',
  scrollTrigger: {
    trigger: 'footer',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,
  },
});

/* ============================================
   15. CUSTOM CURSOR
   ============================================ */
(function initCursor() {
  const cursor    = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor-dot');
  if (!cursor || !cursorDot) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  // Init: position off-screen, centered via xPercent/yPercent
  gsap.set(cursor,    { xPercent: -50, yPercent: -50, x: -100, y: -100 });
  gsap.set(cursorDot, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

  let mX = -100, mY = -100;
  let cX = -100, cY = -100;

  document.addEventListener('mousemove', e => {
    mX = e.clientX;
    mY = e.clientY;
    // Dot follows immediately
    gsap.set(cursorDot, { x: mX, y: mY });
  });

  // Lagging circle via ticker
  gsap.ticker.add(() => {
    cX += (mX - cX) * 0.1;
    cY += (mY - cY) * 0.1;
    gsap.set(cursor, { x: cX, y: cY });
  });

  const hoverEls = document.querySelectorAll('a, button, .service-card, .gallery-item, input, select, textarea, .testimonial-item');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2.8, backgroundColor: 'rgba(184,150,90,0.18)', duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1,   backgroundColor: 'transparent',            duration: 0.3 }));
  });

  document.addEventListener('mousedown', () => gsap.to(cursor, { scale: 0.7, duration: 0.15 }));
  document.addEventListener('mouseup',   () => gsap.to(cursor, { scale: 1,   duration: 0.15 }));
})();

/* ============================================
   16. MAGNETIC BUTTONS
   ============================================ */
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  const R = 90, S = 0.38;
  btn.addEventListener('mousemove', e => {
    const r  = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width  / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    if (Math.hypot(dx, dy) < R) {
      gsap.to(btn, { x: dx * S, y: dy * S, duration: 0.4, ease: 'power2.out' });
    }
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});

/* ============================================
   17. SMOOTH ANCHOR SCROLL (via Lenis)
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -80, duration: 1.6 });
  });
});

/* ============================================
   18. FORM
   ============================================ */
(function initForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submit  = document.getElementById('submitBtn');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let ok = true;
    required.forEach(f => {
      if (!f.value.trim()) {
        ok = false;
        gsap.to(f, { borderColor: '#e05555', duration: 0.2, yoyo: true, repeat: 3,
          onComplete: () => gsap.set(f, { borderColor: '' }) });
      }
    });
    if (!ok) {
      if (success) { success.textContent = 'Kérjük, töltse ki a kötelező mezőket.'; }
      setTimeout(() => { if (success) success.textContent = ''; }, 3000);
      return;
    }

    const span = submit.querySelector('span') || submit;
    span.textContent = 'KÜLDÉS...';
    submit.disabled  = true;

    setTimeout(() => {
      span.textContent = 'ELKÜLDVE ✓';
      if (success) success.textContent = 'Köszönjük! Hamarosan felvesszük Önnel a kapcsolatot.';
      form.reset();
      setTimeout(() => {
        span.textContent = 'IDŐPONTOT FOGLALOK';
        submit.disabled  = false;
        if (success) success.textContent = '';
      }, 4000);
    }, 1400);
  });
})();

/* ============================================
   19. PREFERS REDUCED MOTION
   ============================================ */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(100);
  ScrollTrigger.getAll().forEach(st => st.kill());
}

const yearEl = document.getElementById('copyrightYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();
