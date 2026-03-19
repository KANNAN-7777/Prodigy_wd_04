/* =============================================
   PROJECT 4 — PERSONAL PORTFOLIO
   script.js
   ============================================= */

// ── DOM ELEMENTS ──
const navbar    = document.getElementById('navbar');
const progBar   = document.getElementById('progBar');
const backTop   = document.getElementById('backTop');
const hamburger = document.getElementById('hamburger');
const mobMenu   = document.getElementById('mobMenu');
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

// ── SCROLL HANDLER ──
window.addEventListener('scroll', () => {
  const y   = window.scrollY;
  const max = document.body.scrollHeight - window.innerHeight;

  // Navbar glass effect
  navbar.classList.toggle('scrolled', y > 60);

  // Scroll progress
  progBar.style.width = (y / max * 100) + '%';

  // Back-to-top visibility
  backTop.classList.toggle('show', y > 400);

  // Active nav link
  let current = '';
  sections.forEach(s => {
    if (y >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ── HAMBURGER MENU ──
hamburger.addEventListener('click', toggleMenu);

function toggleMenu() {
  hamburger.classList.toggle('open');
  mobMenu.classList.toggle('open');
}

function closeMenu() {
  hamburger.classList.remove('open');
  mobMenu.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobMenu.contains(e.target)) closeMenu();
});

// ── BACK TO TOP ──
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── SKILL BARS (trigger when visible) ──
const skillsEl  = document.getElementById('skillsEl');
const skillsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.sk-fill').forEach(el => {
      el.style.width = el.dataset.w;
    });
    skillsObs.disconnect();
  }
}, { threshold: 0.3 });

if (skillsEl) skillsObs.observe(skillsEl);

// ── FADE-UP ANIMATIONS ──
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.08 + 's';
  fadeObs.observe(el);
});

// ── CONTACT FORM ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.f-btn');
    btn.textContent = '✓ Sent!';
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.style.color = '';
    }, 3500);
  });
}
