/* =============================================
   Google I/O 2026 — script.js
   Scroll animations, nav interactions
   ============================================= */

// --- Fade-up on scroll (IntersectionObserver) ---
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target); // animate once
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));


// --- Reading progress bar ---
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);


// --- Active nav link on scroll ---
const sections    = document.querySelectorAll('section[id]');
const navLinkEls  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.25 });

sections.forEach(s => sectionObserver.observe(s));


// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('nav-open');
  navToggle.classList.toggle('active');
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('nav-open');
    navToggle.classList.remove('active');
  });
});


// --- Stagger delay for grids (add inline delay per item) ---
function applyStagger(selector, baseDelay = 0.07) {
  const groups = {};
  document.querySelectorAll(selector).forEach(el => {
    const parent = el.parentElement;
    if (!groups[parent]) groups[parent] = [];
    groups[parent].push(el);
  });
  Object.values(groups).forEach(items => {
    items.forEach((el, i) => {
      // Only stagger if more than 1 sibling
      if (items.length > 1) {
        el.style.transitionDelay = `${i * baseDelay}s`;
      }
    });
  });
}

applyStagger('.concept-card', 0.05);
applyStagger('.proj-card', 0.06);
applyStagger('.diag-card', 0.07);
applyStagger('.tool-card', 0.05);
applyStagger('.source-card', 0.05);


// --- Subtle card tilt on pointer devices ---
const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (motionAllowed && canHover) {
  document
    .querySelectorAll('.keynote-card, .concept-card, .tool-card, .proj-card, .source-card')
    .forEach(card => {
      card.classList.add('tilt-ready');

      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-3px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
}


// --- Session accordion ---
document.querySelectorAll('.sess-toggle').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = btn.closest('.sess-item');
    const isExpanded = item.classList.contains('expanded');

    // Close all others
    document.querySelectorAll('.sess-item.expanded').forEach(open => {
      if (open !== item) {
        open.classList.remove('expanded');
        open.querySelector('.sess-toggle').setAttribute('aria-expanded', 'false');
        open.querySelector('.sess-toggle').textContent = '+';
      }
    });

    // Toggle current
    item.classList.toggle('expanded', !isExpanded);
    btn.setAttribute('aria-expanded', String(!isExpanded));
    btn.textContent = isExpanded ? '+' : '+'; // rotated via CSS
  });
});

// Also allow clicking the header row to toggle
document.querySelectorAll('.sess-header').forEach(header => {
  header.addEventListener('click', (e) => {
    if (!e.target.closest('.sess-toggle')) {
      header.querySelector('.sess-toggle').click();
    }
  });
});
