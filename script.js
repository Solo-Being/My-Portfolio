// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');

if (cursor && cursorRing) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .skillcard, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '6px';
      cursor.style.height = '6px';
      cursorRing.style.width = '50px';
      cursorRing.style.height = '50px';
      cursorRing.style.opacity = '1';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
      cursorRing.style.width = '34px';
      cursorRing.style.height = '34px';
      cursorRing.style.opacity = '0.6';
    });
  });
}

// ===== MOBILE MENU =====
const menuu = document.querySelector('.menuu');
function menu_drop() {
  if (menuu) menuu.classList.toggle('open');
}
// Close menu when a link is clicked
document.querySelectorAll('.menuu_items a').forEach(a => {
  a.addEventListener('click', () => menuu && menuu.classList.remove('open'));
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== SKILL BAR ANIMATION =====
const skillCards = document.querySelectorAll('.skillcard');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
skillCards.forEach(c => skillObserver.observe(c));

// ===== ANIMATED NUMBER COUNTER =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.count').forEach(animateCounter);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.hero-stats').forEach(el => statObserver.observe(el));

// ===== TYPED TEXT EFFECT =====
const typedEl = document.querySelector('.typed-text');
if (typedEl) {
  const phrases = ['Web Developer', 'Designer', 'Data Enthusiast', 'Problem Solver'];
  let phraseIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const current = phrases[phraseIdx];
    if (deleting) {
      typedEl.textContent = current.substring(0, charIdx--);
    } else {
      typedEl.textContent = current.substring(0, charIdx++);
    }
    if (!deleting && charIdx > current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
    if (deleting && charIdx < 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
    setTimeout(type, deleting ? 50 : 85);
  }
  type();
}

// ===== CONTACT FORM =====
const form = document.querySelector('.contact-form-wrap form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.submitbtn');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#22c55e';
    btn.style.boxShadow = '0 12px 30px rgba(34,197,94,0.4)';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.boxShadow = '';
      form.reset();
    }, 3000);
  });
}

// ===== NAVBAR SCROLL EFFECT =====
const navi = document.querySelector('.navi');
window.addEventListener('scroll', () => {
  if (navi) {
    navi.style.borderBottomColor = window.scrollY > 20
      ? 'rgba(255,255,255,0.07)'
      : 'transparent';
  }
});
