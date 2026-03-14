/* ============================================================
   SAIF SUFIAN TONMOY — DEVELOPER PORTFOLIO
   script.js — Interactions & Animations
   ============================================================ */

'use strict';

/* ============================================================
   1. LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero animations after load
    triggerHeroAnimations();
  }, 1600);
});

document.body.style.overflow = 'hidden'; // prevent scroll during load

/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth cursor follower via rAF
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on interactive elements
document.querySelectorAll('a, button, .project-card, .achievement-card, .testimonial-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    cursor.style.opacity   = '0.5';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.opacity   = '1';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

/* ============================================================
   3. NAVBAR — Scroll behavior, active links, progress bar
   ============================================================ */
const navbar      = document.getElementById('navbar');
const navProgress = document.getElementById('navProgress');
const navLinks    = document.querySelectorAll('.nav-link');
const sections    = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Progress bar
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled     = (window.scrollY / docHeight) * 100;
  navProgress.style.width = scrolled + '%';

  // Active nav link highlighting
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

/* ============================================================
   4. HAMBURGER MENU
   ============================================================ */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksEl.classList.toggle('open');
});

// Close on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksEl.classList.remove('open');
  });
});

/* ============================================================
   5. BACK TO TOP
   ============================================================ */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   6. SCROLL REVEAL ANIMATIONS
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars when about section is visible
      if (entry.target.closest('.about')) {
        animateSkillBars();
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

// Apply reveal classes to elements
function initRevealElements() {
  const revealSelectors = [
    '.project-card',
    '.testimonial-card',
    '.achievement-card',
    '.section-header',
    '.about-content',
    '.about-img-col',
    '.featured-content',
    '.featured-img-col',
    '.contact-info-col',
    '.contact-form-col',
    '.hero-content',
    '.hero-image-wrapper',
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.08) + 's';
      revealObserver.observe(el);
    });
  });

  // Special left/right reveals
  document.querySelector('.about-img-col')?.classList.add('reveal-left');
  document.querySelector('.about-content')?.classList.add('reveal-right');
  document.querySelector('.featured-content')?.classList.add('reveal-left');
  document.querySelector('.featured-img-col')?.classList.add('reveal-right');
}

initRevealElements();

/* ============================================================
   7. SKILL BAR ANIMATION
   ============================================================ */
let skillBarsAnimated = false;

function animateSkillBars() {
  if (skillBarsAnimated) return;
  skillBarsAnimated = true;
  document.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
    const targetWidth = bar.getAttribute('data-width');
    setTimeout(() => {
      bar.style.width = targetWidth + '%';
    }, i * 200);
  });
}

/* ============================================================
   8. HERO PARTICLE SYSTEM
   ============================================================ */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 40;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(34, 197, 94, ${Math.random() * 0.5 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 10 + 8}s linear infinite;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(particle);
  }

  // Inject keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { transform: translateY(-120px) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random() * 80)}px) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

createParticles();

/* ============================================================
   9. HERO ENTRANCE ANIMATIONS
   ============================================================ */
function triggerHeroAnimations() {
  const heroContent = document.querySelector('.hero-content');
  const heroImage   = document.querySelector('.hero-image-wrapper');

  if (heroContent) {
    heroContent.style.opacity   = '0';
    heroContent.style.transform = 'translateX(-40px)';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
      heroContent.style.opacity   = '1';
      heroContent.style.transform = 'none';
    }, 100);
  }

  if (heroImage) {
    heroImage.style.opacity   = '0';
    heroImage.style.transform = 'translateX(40px)';
    setTimeout(() => {
      heroImage.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
      heroImage.style.opacity   = '1';
      heroImage.style.transform = 'none';
    }, 300);
  }
}

/* ============================================================
   10. CONTACT FORM
   ============================================================ */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const btn     = this.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');
  const originalText = btn.innerHTML;

  // Loading state
  btn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite">
      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/>
      <path d="M21 12a9 9 0 01-9 9"/>
    </svg>
    Sending...
  `;
  btn.disabled = true;

  // Add spin keyframe if not added
  if (!document.getElementById('spinStyle')) {
    const spinStyle = document.createElement('style');
    spinStyle.id = 'spinStyle';
    spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(spinStyle);
  }

  // Simulate send
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled  = false;
    success.classList.add('show');
    this.reset();

    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1800);
});

/* ============================================================
   11. SMOOTH SCROLLING for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   12. TILT EFFECT on project cards
   ============================================================ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

/* ============================================================
   13. TYPING EFFECT on hero greeting
   ============================================================ */
function typeText(element, text, speed = 80) {
  element.textContent = '';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      element.textContent += text[i];
      i++;
      setTimeout(type, speed);
    }
  };
  setTimeout(type, 1800); // wait for loader
}

const greetingSpan = document.querySelector('.hero-greeting span:last-child');
if (greetingSpan) {
  const original = greetingSpan.textContent;
  typeText(greetingSpan, original);
}

/* ============================================================
   14. GLOWING NEON TEXT effect on hover for section titles
   ============================================================ */
document.querySelectorAll('.section-title .highlight').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.textShadow = '0 0 20px rgba(34,197,94,0.8), 0 0 60px rgba(34,197,94,0.4)';
  });
  el.addEventListener('mouseleave', () => {
    el.style.textShadow = '';
  });
});

/* ============================================================
   15. COUNTER ANIMATION (for any stat numbers if added later)
   ============================================================ */
function animateCounter(el, end, duration = 1500) {
  let start = 0;
  const step = end / (duration / 16);
  const update = () => {
    start = Math.min(start + step, end);
    el.textContent = Math.floor(start);
    if (start < end) requestAnimationFrame(update);
  };
  update();
}

/* ============================================================
   16. DYNAMIC YEAR in footer
   ============================================================ */
document.querySelectorAll('.footer-bottom p').forEach(p => {
  p.innerHTML = p.innerHTML.replace('2025', new Date().getFullYear());
});

/* ============================================================
   17. ACHIEVEMENT CARD — Accent card confetti on hover
   ============================================================ */
const accentCard = document.querySelector('.achievement-card--accent');
if (accentCard) {
  accentCard.addEventListener('mouseenter', () => {
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement('div');
      const angle = (i / 8) * 360;
      const dist  = 50 + Math.random() * 30;
      dot.style.cssText = `
        position: absolute;
        width: 6px; height: 6px;
        background: #0f172a;
        border-radius: 50%;
        top: 50%; left: 50%;
        pointer-events: none;
        z-index: 10;
        animation: burst 0.6s ease forwards;
        transform: translate(-50%, -50%);
        --dx: ${Math.cos(angle * Math.PI / 180) * dist}px;
        --dy: ${Math.sin(angle * Math.PI / 180) * dist}px;
      `;
      accentCard.style.position = 'relative';
      accentCard.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    }
  });

  const burstStyle = document.createElement('style');
  burstStyle.textContent = `
    @keyframes burst {
      0%   { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(burstStyle);
}

/* ============================================================
   18. ACTIVE SECTION highlight background shimmer
   ============================================================ */
// Subtle shimmer on nav logo on scroll to top
window.addEventListener('scroll', () => {
  const logo = document.querySelector('.nav-logo');
  if (window.scrollY < 100) {
    logo.style.textShadow = '0 0 20px rgba(34,197,94,0.4)';
  } else {
    logo.style.textShadow = '';
  }
});

console.log(
  '%c👋 Hey there, developer!\n%cPortfolio built by Saif Sufian Tonmoy — CSE Student @ DIU',
  'color: #22c55e; font-size: 18px; font-weight: bold;',
  'color: #94a3b8; font-size: 12px;'
);
