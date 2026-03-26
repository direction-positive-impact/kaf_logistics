/* =========================================
   KAF LOGISTICS — main.js
   Slider · Scroll · Animations · Theme
   ========================================= */

/* ===== THEME ===== */
let isDark = true;

function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('theme-btn');
  btn.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('kaf-theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('kaf-theme');
  if (saved === 'light') {
    isDark = true;
    toggleTheme();
  }
}

/* =======================================================
   HERO SLIDESHOW
   Images en ligne Unsplash (haute qualité, libres)
   8 slides : Transport · Construction · Agriculture mixte
   ======================================================= */
const SLIDES = [
  {
    /* Slide 1 — Transport routier / camion */
    url: 'images/slide1.jpg',
    accent: '#D4A843',
    icon: '🚛',
    captionKey: 'slide1'
  },
  {
    /* Slide 2 — Chantier / construction bâtiment */
    url: 'images/slide2.jpg',
    accent: '#C8943A',
    icon: '🏗️',
    captionKey: 'slide2'
  },
  {
    /* Slide 3 — Gomme arabique / acacia sahélien */
    url: 'images/gomme.jpeg',
    accent: '#B8854A',
    icon: '🌿',
    captionKey: 'slide3'
  },
  {
    /* Slide 4 — Arachides / groundnuts */
    url: 'images/arachide.jpeg',
    accent: '#C9903A',
    icon: '🥜',
    captionKey: 'slide4'
  },
  {
    /* Slide 5 — Sésame / graines */
    url: 'images/sesame.jpeg',
    accent: '#D4A843',
    icon: '🌾',
    captionKey: 'slide5'
  },
  {
    /* Slide 6 — Commerce / négoce / port marchandises */
    url: 'images/slide3.jpg',
    accent: '#A87E2A',
    icon: '🌍',
    captionKey: 'slide6'
  },
  {
    /* Slide 7 — Nettoyage / entretien industriel */
    url: 'images/slide4.jpg',
    accent: '#C08030',
    icon: '🧹',
    captionKey: 'slide7'
  },
  {
    /* Slide 8 — Agriculture / récolte Afrique */
    url: 'images/slide5.jpg',
    accent: '#B89040',
    icon: '🌱',
    captionKey: 'slide8'
  }
];

let currentSlide = 0;
let slideTimer   = null;
let slideEls     = [];
let dotEls       = [];
let isAnimating  = false;

/* ----- Build the slideshow DOM ----- */
function buildSlideshow() {
  const container = document.querySelector('.hero-slideshow');
  const dotsEl    = document.querySelector('.slide-dots');
  if (!container || !dotsEl) return;

  SLIDES.forEach((s, i) => {
    /* --- Slide element --- */
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' active' : '');

    /* Fallback gradient while image loads */
    slide.style.background = buildFallbackGradient(s.accent);

    /* Fallback big icon */
    const iconEl = document.createElement('div');
    iconEl.className = 'slide-fallback-icon';
    iconEl.textContent = s.icon;
    slide.appendChild(iconEl);

    /* Load real image */
    const img = new Image();
    img.onload = () => {
      slide.style.backgroundImage = `url(${s.url})`;
      slide.style.backgroundSize  = 'cover';
      slide.style.backgroundPosition = 'center';
      iconEl.style.display = 'none'; /* hide icon once image loaded */
    };
    img.onerror = () => {
      /* Keep fallback gradient + icon */
      console.warn('Slide image failed to load:', s.url);
    };
    img.src = s.url;

    container.appendChild(slide);
    slideEls.push(slide);

    /* --- Dot --- */
    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
    dotEls.push(dot);
  });

  /* First caption */
  updateSlideCaption(0);
  startSlideTimer();
  buildParticles();
}

function buildFallbackGradient(accent) {
  /* Convert hex accent to subtle dark gradient */
  return `linear-gradient(135deg,
    #0A0A0A 0%,
    color-mix(in srgb, ${accent} 15%, #0A0A0A) 50%,
    color-mix(in srgb, ${accent} 8%, #0A0A0A) 100%)`;
}

/* ----- Navigate slides ----- */
function goToSlide(n) {
  if (isAnimating || n === currentSlide) return;
  isAnimating = true;

  /* Remove active from current */
  slideEls[currentSlide].classList.remove('active');
  dotEls[currentSlide].classList.remove('active');

  currentSlide = ((n % SLIDES.length) + SLIDES.length) % SLIDES.length;

  /* Add active to new */
  slideEls[currentSlide].classList.add('active');
  dotEls[currentSlide].classList.add('active');

  updateSlideCaption(currentSlide);

  /* Reset auto timer */
  clearInterval(slideTimer);
  startSlideTimer();

  /* Unlock after transition */
  setTimeout(() => { isAnimating = false; }, 1300);
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startSlideTimer() {
  slideTimer = setInterval(nextSlide, 5500);
}

/* ----- Caption update ----- */
function updateSlideCaption(idx) {
  const caption = document.querySelector('.slide-caption');
  if (!caption) return;

  caption.classList.remove('visible');

  setTimeout(() => {
    const key     = SLIDES[idx].captionKey;
    const titleEl = caption.querySelector('.slide-caption-title');
    const subEl   = caption.querySelector('.slide-caption-sub');

    if (titleEl) titleEl.textContent = t(key + '_title');
    if (subEl)   subEl.textContent   = t(key + '_sub');

    caption.classList.add('visible');
  }, 250);
}

/* ----- Progress bar on active dot ----- */
function startDotProgress() {
  /* Handled purely via CSS animation on .slide-dot.active */
}

/* ===== PARTICLES ===== */
function buildParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: ${8 + Math.random() * 35}%;
      animation-delay: ${Math.random() * 9}s;
      animation-duration: ${6 + Math.random() * 7}s;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.3 + Math.random() * 0.5};
    `;
    container.appendChild(p);
  }
}

/* ===== NAVBAR SCROLL ===== */
function initNavbarScroll() {
  window.addEventListener('scroll', onScroll, { passive: true });
}

function onScroll() {
  const nav = document.getElementById('navbar');
  const top = document.getElementById('scroll-top');

  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  if (top) top.classList.toggle('visible',  window.scrollY > 350);

  triggerReveal();
  updateActiveNavLink();
}

/* ===== SCROLL REVEAL ===== */
function triggerReveal() {
  const threshold = window.innerHeight * 0.88;
  document.querySelectorAll('.reveal, .stat-item, .service-card').forEach(el => {
    if (el.getBoundingClientRect().top < threshold) {
      el.classList.add('visible');
    }
  });
}

/* ===== ACTIVE NAV LINK ===== */
function updateActiveNavLink() {
  const sections = ['hero', 'services', 'about', 'contact'];
  let current = 'hero';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('nav-active', href === '#' + current);
  });
}

/* ===== STATS COUNTER ===== */
function animateCounter(el, target, isYear) {
  const duration = 1600;
  const steps    = 80;
  const inc      = target / steps;
  let   current  = 0;
  let   frame    = 0;

  const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; /* ease in-out */

  const timer = setInterval(() => {
    frame++;
    const progress = ease(frame / steps);
    current = target * progress;

    if (frame >= steps) {
      el.textContent = isYear ? target : target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, duration / steps);
}

function initCounters() {
  const bar = document.querySelector('.stats-bar');
  if (!bar) return;

  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    document.querySelectorAll('[data-count]').forEach(el => {
      animateCounter(
        el,
        parseInt(el.getAttribute('data-count')),
        el.getAttribute('data-year') === '1'
      );
    });
    obs.disconnect();
  }, { threshold: 0.3 });

  obs.observe(bar);
}

/* ===== STAGGER DELAYS ===== */
function initStagger() {
  document.querySelectorAll('.service-card').forEach((c, i) => {
    c.style.transitionDelay = (i * 0.09) + 's';
  });
  document.querySelectorAll('.stat-item').forEach((c, i) => {
    c.style.transitionDelay = (i * 0.13) + 's';
  });
}

/* ===== MOBILE NAV ===== */
function toggleMenu() {
  document.getElementById('mobile-nav').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ===== KEYBOARD & TOUCH SUPPORT ===== */
function initSliderControls() {
  /* Keyboard arrows */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });

  /* Touch / swipe */
  const hero = document.getElementById('hero');
  if (!hero) return;

  let touchStartX = 0;
  let touchStartY = 0;

  hero.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  hero.addEventListener('touchend', e => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    const dy = touchStartY - e.changedTouches[0].clientY;
    /* Only trigger if horizontal swipe dominates */
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      dx > 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });

  /* Pause on hover/focus */
  hero.addEventListener('mouseenter', () => clearInterval(slideTimer));
  hero.addEventListener('mouseleave', () => startSlideTimer());
}

/* ===== NAV ACTIVE CSS CLASS ===== */
(function injectNavActiveStyle() {
  const s = document.createElement('style');
  s.textContent = `
    .nav-links a.nav-active { color: var(--gold) !important; }
    .nav-links a.nav-active::after { transform: scaleX(1) !important; }

    /* Fallback icon for slides */
    .slide-fallback-icon {
      position: absolute;
      right: 8%; top: 50%;
      transform: translateY(-50%);
      font-size: clamp(90px, 18vw, 200px);
      opacity: 0.07;
      pointer-events: none;
      user-select: none;
      filter: grayscale(1);
      z-index: 0;
    }

    /* Dot progress bar animation */
    .slide-dot.active {
      position: relative;
      overflow: hidden;
    }
    .slide-dot.active::after {
      content: '';
      position: absolute;
      top: 0; left: 0; bottom: 0;
      width: 0%;
      background: rgba(255,255,255,0.5);
      animation: dot-progress 5.5s linear forwards;
      border-radius: 2px;
    }
    @keyframes dot-progress {
      from { width: 0%; }
      to   { width: 100%; }
    }

    /* Arrow pulse on hover */
    .slide-arrow {
      transition: all 0.25s ease;
    }
    .slide-arrow:hover {
      transform: translateY(-50%) scale(1.1);
    }
    .slide-arrow:active {
      transform: translateY(-50%) scale(0.95);
    }
  `;
  document.head.appendChild(s);
})();

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  buildSlideshow();
  initNavbarScroll();
  initCounters();
  initStagger();
  initSliderControls();

  /* Smooth close mobile nav on anchor click */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', closeMobileNav);
  });

  /* Initial reveal pass (after short delay for layout) */
  setTimeout(triggerReveal, 300);
});
