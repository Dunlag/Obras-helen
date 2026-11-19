const body = document.body;

// ---- Language toggle -------------------------------------------------------
const langToggle = document.getElementById('lang-toggle');
const esBtn = langToggle.querySelector('.es-btn');
const enBtn = langToggle.querySelector('.en-btn');

function setLang(lang) {
  body.classList.toggle('lang-en', lang === 'en');
  esBtn.classList.toggle('on', lang === 'es');
  enBtn.classList.toggle('on', lang === 'en');
  try { localStorage.setItem('eem-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
}

esBtn.addEventListener('click', () => setLang('es'));
enBtn.addEventListener('click', () => setLang('en'));

let savedLang = 'es';
try { savedLang = localStorage.getItem('eem-lang') || 'es'; } catch (e) {}
setLang(savedLang);

// ---- Nav pill toggle --------------------------------------------------------
(function nav() {
  const pill = document.getElementById('navPill');
  const toggle = document.getElementById('navToggle');
  let override = null; // null = follow scroll, true/false = user override
  let scrolled = false;

  function isOpen() {
    return override !== null ? override : scrolled;
  }

  function render() {
    pill.classList.toggle('is-open', isOpen());
  }

  toggle.addEventListener('click', () => {
    override = !isOpen();
    render();
  });

  window.addEventListener('scroll', () => {
    const next = window.scrollY > 80;
    if (next !== scrolled) {
      scrolled = next;
      if (!scrolled) override = null;
      render();
    }
  }, { passive: true });

  render();
})();

// ---- Hero slideshow ---------------------------------------------------------
(function heroSlideshow() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (!slides.length) return;
  let idx = 0;
  slides[0].classList.add('active');
  setInterval(() => {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 7000);
})();

// ---- Reveal on scroll ---------------------------------------------------------
(function reveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  targets.forEach((t) => io.observe(t));
})();

// ---- Work image parallax -----------------------------------------------------
(function workParallax() {
  const imgs = Array.from(document.querySelectorAll('.work-img'));
  if (!imgs.length) return;

  function update() {
    const vh = window.innerHeight;
    imgs.forEach((img) => {
      const rect = img.parentElement.getBoundingClientRect();
      let progress = (vh - rect.top) / (vh + rect.height);
      progress = Math.max(0, Math.min(1, progress));
      const maxShift = rect.height * 0.1;
      const shift = maxShift * (0.5 - progress);
      img.style.transform = `translateY(${shift}px)`;
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// ---- Sticky info-band image scale --------------------------------------------
(function svcScale() {
  const sections = Array.from(document.querySelectorAll('.svc-section'));
  if (!sections.length) return;

  function update() {
    const vh = window.innerHeight;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      let progress = (vh - rect.top) / (vh * 0.65);
      progress = Math.max(0, Math.min(1, progress));
      const scale = 0.5 + 0.5 * progress;
      const img = sec.querySelector('.svc-img');
      if (img) img.style.transform = `scale(${scale})`;
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// ---- Lightbox -----------------------------------------------------------------
(function lightbox() {
  const lb = document.getElementById('lightbox');
  const figure = document.getElementById('lbFigure');
  const lbImg = document.getElementById('lbImg');
  const lbNum = document.getElementById('lbNum');
  const lbTitle = document.getElementById('lbTitle');
  const triggers = Array.from(document.querySelectorAll('.work-link'));
  if (!lb || !triggers.length) return;

  const WORKS = [
    { src: 'images/macetero-rostro_1920.webp',    es: 'el rostro',           en: 'the face' },
    { src: 'images/dibujo-perfiles_1920.webp',    es: 'frente a frente',     en: 'face to face' },
    { src: 'images/macetero-suculenta_1920.webp', es: 'verde sobre rojo',    en: 'green over red' },
    { src: 'images/dibujo-bailarina_1920.webp',   es: 'en punta',            en: 'on point' },
    { src: 'images/dibujo-guernica_1920.webp',    es: 'después de picasso', en: 'after picasso' },
  ];

  let current = -1;

  function fill(i) {
    const w = WORKS[i];
    const lang = body.classList.contains('lang-en') ? 'en' : 'es';
    lbImg.src = w.src;
    lbImg.alt = w[lang];
    lbTitle.textContent = w[lang];
    lbNum.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(WORKS.length).padStart(2, '0');
  }

  function open(i) {
    current = i;
    fill(i);
    lb.classList.add('open');
    body.classList.add('lb-open');
    requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('shown')));
    document.getElementById('lbClose').focus();
  }

  function swap(i) {
    current = i;
    fill(i);
  }

  function close() {
    lb.classList.remove('shown');
    body.classList.remove('lb-open');
    setTimeout(() => { lb.classList.remove('open'); current = -1; }, 350);
  }

  triggers.forEach((el, i) => el.addEventListener('click', () => open(i)));
  lb.querySelectorAll('[data-lb-close]').forEach((el) => el.addEventListener('click', close));
  document.getElementById('lbPrev').addEventListener('click', () => swap((current - 1 + WORKS.length) % WORKS.length));
  document.getElementById('lbNext').addEventListener('click', () => swap((current + 1) % WORKS.length));

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') swap((current - 1 + WORKS.length) % WORKS.length);
    else if (e.key === 'ArrowRight') swap((current + 1) % WORKS.length);
  });
})();
