const body = document.body;

// ---- Language toggle -------------------------------------------------------
const langToggle = document.getElementById('lang-toggle');
const esBtn = langToggle.querySelector('.es-btn');
const enBtn = langToggle.querySelector('.en-btn');

// Cada obra vive solo en index.html; scripts/publicar.py añade tarjetas allí.
const WORKS = Array.from(document.querySelectorAll('.work-link'), (el) => ({
  src: el.querySelector('img').getAttribute('src'),
  es: el.querySelector('.title .es').textContent,
  en: el.querySelector('.title .en').textContent,
  descEs: el.dataset.descEs || '',
  descEn: el.dataset.descEn || '',
}));

const navToggle = document.getElementById('navToggle');
const isEn = () => body.classList.contains('lang-en');

// aria-label del toggle del menú: depende de idioma y de aria-expanded.
function navLabel() {
  const open = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-label', isEn() ? (open ? 'Close menu' : 'Open menu') : (open ? 'Cerrar menú' : 'Abrir menú'));
}

// Los aria-label fijos en español se leen del HTML (guardados en data-es) y se les añade el EN.
function setLabels() {
  const en = isEn();
  const set = (el, enText) => {
    if (!el) return;
    el.dataset.es ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', en ? enText : el.dataset.es);
  };
  document.querySelectorAll('.work-link').forEach((el, i) => set(el, 'View ' + WORKS[i].en));
  set(document.getElementById('lbClose'), 'Close');
  set(document.getElementById('lbPrev'), 'Previous');
  set(document.getElementById('lbNext'), 'Next');
  navLabel();
}

function setLang(lang) {
  body.classList.toggle('lang-en', lang === 'en');
  esBtn.classList.toggle('on', lang === 'es');
  enBtn.classList.toggle('on', lang === 'en');
  esBtn.setAttribute('aria-pressed', lang === 'es');
  enBtn.setAttribute('aria-pressed', lang === 'en');
  try { localStorage.setItem('eem-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  setLabels();
}

esBtn.addEventListener('click', () => setLang('es'));
enBtn.addEventListener('click', () => setLang('en'));

let savedLang = 'es';
try { savedLang = localStorage.getItem('eem-lang') || 'es'; } catch (e) {}
setLang(savedLang);

// ---- Nav pill toggle --------------------------------------------------------
(function nav() {
  const pill = document.getElementById('navPill');
  const toggle = navToggle;
  let override = null; // null = follow scroll, true/false = user override
  let scrolled = false;

  function isOpen() {
    return override !== null ? override : scrolled;
  }

  function render() {
    pill.classList.toggle('is-open', isOpen());
    toggle.setAttribute('aria-expanded', isOpen());
    navLabel();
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
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function heroSlideshow() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (!slides.length) return;
  let idx = 0;
  slides[0].classList.add('active');
  if (reduceMotion) return;

  let timer = null;
  let heroVisible = true;
  // Sin timer en segundo plano ni fuera de pantalla: no gasta CPU ni acumula saltos al volver.
  function sync() {
    const run = heroVisible && !document.hidden;
    if (run && timer === null) {
      timer = setInterval(() => {
        slides[idx].classList.remove('active');
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add('active');
      }, 7000);
    } else if (!run && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); })
    .observe(slides[0].parentElement);
  document.addEventListener('visibilitychange', sync);
  sync();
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

// ---- Scroll effects: work-image parallax + info-band image scale ---------------
(function scrollFx() {
  const works = Array.from(document.querySelectorAll('.work-img'))
    .map((img) => ({ img, box: img.parentElement }));
  const svcs = Array.from(document.querySelectorAll('.svc-section'))
    .map((sec) => ({ svc: true, box: sec, img: sec.querySelector('.svc-img') }))
    .filter((s) => s.img);

  // La CSS deja .svc-img en scale(.5); con reduced-motion se fija a none y no hay efectos.
  if (reduceMotion) {
    svcs.forEach((s) => { s.img.style.transform = 'none'; });
    return;
  }

  const items = [...works, ...svcs];
  if (!items.length) return;

  const byBox = new Map(items.map((it) => [it.box, it]));
  const visible = new Set();
  const dirty = new Set(); // los que acaban de salir necesitan un último cálculo (scroll rápido)
  let ticking = false;

  function update() {
    ticking = false;
    const vh = window.innerHeight;
    const todo = new Set([...visible, ...dirty]);
    dirty.clear();
    // Todas las lecturas primero, luego las escrituras: evita layout thrashing.
    const writes = [];
    todo.forEach((it) => {
      const rect = it.box.getBoundingClientRect();
      let value;
      if (it.svc) {
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));
        value = `scale(${0.5 + 0.5 * progress})`;
      } else {
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        value = `translateY(${rect.height * 0.1 * (0.5 - progress)}px)`;
      }
      writes.push([it.img, value]);
    });
    writes.forEach(([img, value]) => { img.style.transform = value; });
  }

  function schedule() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const it = byBox.get(e.target);
      if (e.isIntersecting) visible.add(it); else visible.delete(it);
      dirty.add(it);
    });
    schedule();
  }, { rootMargin: '100px 0px' });
  items.forEach((it) => io.observe(it.box));

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
})();

// ---- Lightbox -----------------------------------------------------------------
(function lightbox() {
  const lb = document.getElementById('lightbox');
  const figure = document.getElementById('lbFigure');
  const lbImg = document.getElementById('lbImg');
  const lbNum = document.getElementById('lbNum');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const triggers = Array.from(document.querySelectorAll('.work-link'));
  if (!lb || !triggers.length) return;

  let current = -1;
  let lastFocus = null;

  function fill(i) {
    const w = WORKS[i];
    const lang = body.classList.contains('lang-en') ? 'en' : 'es';
    lbImg.src = w.src;
    // Precarga vecinas para que prev/next no esperen a la red.
    [i - 1, i + 1].forEach((n) => { new Image().src = WORKS[(n + WORKS.length) % WORKS.length].src; });
    lbImg.alt = w[lang];
    lbTitle.textContent = w[lang];
    lbDesc.textContent = lang === 'en' ? w.descEn : w.descEs;
    figure.classList.toggle('has-desc', lbDesc.textContent !== '');
    lbNum.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(WORKS.length).padStart(2, '0');
  }

  function open(i) {
    current = i;
    fill(i);
    lastFocus = document.activeElement;
    Array.from(body.children).forEach((el) => { if (el !== lb && el.tagName !== 'SCRIPT') el.inert = true; });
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
    Array.from(body.children).forEach((el) => { el.inert = false; });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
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
    if (e.key === 'Tab') {
      const btns = Array.from(lb.querySelectorAll('button'));
      const first = btns[0], last = btns[btns.length - 1];
      if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    else if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') swap((current - 1 + WORKS.length) % WORKS.length);
    else if (e.key === 'ArrowRight') swap((current + 1) % WORKS.length);
  });
})();
