/* main.js — ООО «ЭлитПоставка» */

// ── Header scroll state ──────────────────────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ── Burger menu ──────────────────────────────────────────────
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    // Animate spans
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  // Close on nav link click
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => {
        s.style.transform = ''; s.style.opacity = '';
      });
    });
  });
}

// ── Scroll fade-in ───────────────────────────────────────────
const fadeEls = document.querySelectorAll(
  '.product-card, .why-card, .value-item, .pla-item, .catalog-item, ' +
  '.accent-card, .contact-card, .order-step, .stat'
);

fadeEls.forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ── Order form pre-fill from URL ─────────────────────────────
const productSelect = document.getElementById('product');
if (productSelect) {
  const params = new URLSearchParams(window.location.search);
  const p = params.get('product');
  if (p) {
    const opt = productSelect.querySelector(`option[value="${p}"]`);
    if (opt) opt.selected = true;
  }
}

// ── Order form submit ─────────────────────────────────────────
const orderForm = document.getElementById('orderForm');
const successOverlay = document.getElementById('successOverlay');
if (orderForm && successOverlay) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    let valid = true;
    orderForm.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#e84040';
        valid = false;
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });
    if (!valid) return;
    // Show success
    successOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
}

// ── Phone input formatting ────────────────────────────────────
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (!v.startsWith('7')) v = '7' + v;
    v = v.slice(0, 11);
    let formatted = '+7';
    if (v.length > 1) formatted += ' (' + v.slice(1, 4);
    if (v.length >= 4) formatted += ') ' + v.slice(4, 7);
    if (v.length >= 7) formatted += '-' + v.slice(7, 9);
    if (v.length >= 9) formatted += '-' + v.slice(9, 11);
    e.target.value = formatted;
  });
}

// ── Smooth anchor scroll ──────────────────────────────────────
document.querySelectorAll('a[href*="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    const hash = href.includes('#') ? href.split('#')[1] : null;
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target) return;
    // Only prevent default if same page
    const targetPage = href.split('#')[0];
    if (targetPage && targetPage !== '' && !window.location.pathname.endsWith(targetPage)) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
