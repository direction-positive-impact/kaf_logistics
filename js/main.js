/* =========================================
   KAF LOGISTICS — main.js
   Slider · Scroll · Animations · Theme · Mobile Menu
   ========================================= */

/* ===== THEME ===== */
let isDark = true;

function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = isDark ? '🌙' : '☀️';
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
   ======================================================= */
const SLIDES = [
  { url: 'images/slide1.jpg', accent: '#D4A843', icon: '🚛', captionKey: 'slide1' },
  { url: 'images/slide2.jpg', accent: '#C8943A', icon: '🏗️', captionKey: 'slide2' },
  { url: 'images/gomme.jpeg', accent: '#B8854A', icon: '🌿', captionKey: 'slide3' },
  { url: 'images/arachide.jpeg', accent: '#C9903A', icon: '🥜', captionKey: 'slide4' },
  { url: 'images/sesame.jpeg', accent: '#D4A843', icon: '🌾', captionKey: 'slide5' },
  { url: 'images/slide3.jpg', accent: '#A87E2A', icon: '🌍', captionKey: 'slide6' },
  { url: 'images/slide4.jpg', accent: '#C08030', icon: '🧹', captionKey: 'slide7' },
  { url: 'images/slide5.jpg', accent: '#B89040', icon: '🌱', captionKey: 'slide8' }
];

let currentSlide = 0;
let slideTimer = null;
let slideEls = [];
let dotEls = [];
let isAnimating = false;

function buildSlideshow() {
  const container = document.querySelector('.hero-slideshow');
  const dotsEl = document.querySelector('.slide-dots');
  if (!container || !dotsEl) return;

  SLIDES.forEach((s, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
    slide.style.background = `linear-gradient(135deg, #0A0A0A 0%, ${s.accent}20 50%, #0A0A0A 100%)`;

    const iconEl = document.createElement('div');
    iconEl.className = 'slide-fallback-icon';
    iconEl.textContent = s.icon;
    slide.appendChild(iconEl);

    const img = new Image();
    img.onload = () => {
      slide.style.backgroundImage = `url(${s.url})`;
      slide.style.backgroundSize = 'cover';
      slide.style.backgroundPosition = 'center';
      iconEl.style.display = 'none';
    };
    img.onerror = () => console.warn('Slide image failed to load:', s.url);
    img.src = s.url;

    container.appendChild(slide);
    slideEls.push(slide);

    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
    dotEls.push(dot);
  });

  updateSlideCaption(0);
  startSlideTimer();
  buildParticles();
}

function goToSlide(n) {
  if (isAnimating || n === currentSlide) return;
  isAnimating = true;

  slideEls[currentSlide].classList.remove('active');
  dotEls[currentSlide].classList.remove('active');

  currentSlide = ((n % SLIDES.length) + SLIDES.length) % SLIDES.length;

  slideEls[currentSlide].classList.add('active');
  dotEls[currentSlide].classList.add('active');

  updateSlideCaption(currentSlide);

  clearInterval(slideTimer);
  startSlideTimer();

  setTimeout(() => { isAnimating = false; }, 1300);
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startSlideTimer() {
  slideTimer = setInterval(nextSlide, 5500);
}

function updateSlideCaption(idx) {
  const caption = document.querySelector('.slide-caption');
  if (!caption) return;

  caption.classList.remove('visible');
  setTimeout(() => {
    const key = SLIDES[idx].captionKey;
    const titleEl = caption.querySelector('.slide-caption-title');
    const subEl = caption.querySelector('.slide-caption-sub');
    if (titleEl) titleEl.textContent = t ? t(key + '_title') : '';
    if (subEl) subEl.textContent = t ? t(key + '_sub') : '';
    caption.classList.add('visible');
  }, 250);
}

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

/* ===== MOBILE NAVIGATION ===== */
function toggleMenu() {
  const mobileNav = document.getElementById('mobile-nav');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobile-overlay');
  
  if (!mobileNav) return;
  
  mobileNav.classList.toggle('active');
  if (hamburger) hamburger.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
  
  // Empêcher le scroll du body quand le menu est ouvert
  document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
}

function closeMobileNav() {
  const mobileNav = document.getElementById('mobile-nav');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobile-overlay');
  
  if (mobileNav) mobileNav.classList.remove('active');
  if (hamburger) hamburger.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Dans DOMContentLoaded, assurez-vous que l'overlay est créé
document.addEventListener('DOMContentLoaded', () => {
  // ... autres initialisations ...
  
  // Créer l'overlay s'il n'existe pas
  if (!document.getElementById('mobile-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'mobile-overlay';
    overlay.className = 'mobile-overlay';
    overlay.onclick = closeMobileNav;
    document.body.appendChild(overlay);
  }
  
  // Fermer le menu lors du redimensionnement
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileNav();
    }
  });
});

function closeMobileNav() {
  const mobileNav = document.getElementById('mobile-nav');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobile-overlay');
  
  if (mobileNav) mobileNav.classList.remove('active');
  if (hamburger) hamburger.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ===== NAVBAR SCROLL ===== */
function initNavbarScroll() {
  window.addEventListener('scroll', onScroll, { passive: true });
}

function onScroll() {
  const nav = document.getElementById('navbar');
  const top = document.getElementById('scroll-top');

  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  if (top) top.classList.toggle('visible', window.scrollY > 350);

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
    if (href === '#' + current) {
      a.classList.add('nav-active');
    } else {
      a.classList.remove('nav-active');
    }
  });
}

/* ===== STATS COUNTER ===== */
function animateCounter(el, target, isYear) {
  const duration = 1600;
  const steps = 80;
  const inc = target / steps;
  let frame = 0;

  const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  const timer = setInterval(() => {
    frame++;
    const progress = ease(frame / steps);
    let current = target * progress;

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

/* ===== SLIDER CONTROLS ===== */
function initSliderControls() {
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });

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
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      dx > 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });

  hero.addEventListener('mouseenter', () => clearInterval(slideTimer));
  hero.addEventListener('mouseleave', () => startSlideTimer());
}

/* ===== INJECT STYLES ===== */
(function injectStyles() {
  const s = document.createElement('style');
  s.textContent = `
    .nav-links a.nav-active { color: var(--gold) !important; }
    .nav-links a.nav-active::after { transform: scaleX(1) !important; }
  `;
  document.head.appendChild(s);
})();

/* ===== INITIALIZATION ===== */
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  buildSlideshow();
  initNavbarScroll();
  initCounters();
  initStagger();
  initSliderControls();

  // Create overlay if it doesn't exist
  if (!document.getElementById('mobile-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'mobile-overlay';
    overlay.className = 'mobile-overlay';
    overlay.onclick = closeMobileNav;
    document.body.appendChild(overlay);
  }

  // Close mobile nav when clicking on links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', closeMobileNav);
  });

  // Close mobile nav on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileNav();
    }
  });

  setTimeout(triggerReveal, 300);
});



// Expose functions globally
window.toggleTheme = toggleTheme;
window.toggleMenu = toggleMenu;
window.closeMobileNav = closeMobileNav;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;

// Ajoutez ce code à la fin de main.js pour les fonctions globales
window.openServiceModal = function() {
  const modal = document.getElementById('service-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeServiceModal = function() {
  const modal = document.getElementById('service-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};