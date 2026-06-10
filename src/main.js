const panels  = Array.from(document.querySelectorAll('section.panel'));
const imgs    = Array.from(document.querySelectorAll('.pin-img'));
const hero    = document.querySelector('.hero');
const about   = document.querySelector('.about');
const outro   = document.querySelector('.outro');
const body    = document.body;
const stage   = document.querySelector('.pin-stage');
const caption = document.getElementById('pin-caption');

const CAPTIONS = [
  { es: '01 · El Rostro',          en: '01 · The Face' },
  { es: '02 · Frente a Frente',    en: '02 · Face to Face' },
  { es: '03 · Verde sobre Rojo',   en: '03 · Green over Red' },
  { es: '04 · En Punta',           en: '04 · On Point' },
  { es: '05 · Después de Picasso', en: '05 · After Picasso' },
];

// ---- Scroll update -------------------------------------------------------
let activeIdx = -1;

function setCaption(idx) {
  if (body.classList.contains('scanning')) return;
  if (idx === activeIdx) return;
  activeIdx = idx;
  if (idx < 0) { caption.style.opacity = '0'; return; }
  const lang = body.classList.contains('lang-en') ? 'en' : 'es';
  caption.textContent = CAPTIONS[idx][lang];
  caption.style.opacity = '1';
}

function update() {
  const cy = window.innerHeight / 2;
  const stageRect = stage.getBoundingClientRect();
  const imgTop = stageRect.top;
  const imgBot = stageRect.bottom;
  const imgH   = imgBot - imgTop;

  let centredIdx = -1;
  panels.forEach((panel, idx) => {
    const r   = panel.getBoundingClientRect();
    const top = Math.max(imgTop, r.top);
    const bot = Math.min(imgBot, r.bottom);
    const img = imgs[idx];
    if (!img) return;
    if (bot <= top) {
      img.style.clipPath = 'inset(50% 0 50% 0)';
    } else {
      const ct = ((top - imgTop) / imgH) * 100;
      const cb = ((imgBot - bot)  / imgH) * 100;
      img.style.clipPath = `inset(${ct}% 0 ${cb}% 0)`;
    }
    if (r.top <= cy && r.bottom >= cy) centredIdx = idx;
  });

  setCaption(centredIdx);
  stage.dataset.work = centredIdx;

  const heroR  = hero.getBoundingClientRect();
  const aboutR = about.getBoundingClientRect();
  const outroR = outro.getBoundingClientRect();
  body.classList.toggle('in-hero',  heroR.bottom  > cy && heroR.top  <= cy);
  body.classList.toggle('in-about', aboutR.top    < cy && aboutR.bottom >= cy);
  body.classList.toggle('in-outro', outroR.top    < cy && outroR.bottom >= cy);
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  update();
  requestAnimationFrame(() => { ticking = false; });
  setTimeout(() => { ticking = false; }, 32);
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', update);

// ---- Language toggle -----------------------------------------------------
const langToggle = document.getElementById('lang-toggle');

function setLang(lang) {
  body.classList.toggle('lang-en', lang === 'en');
  langToggle.querySelector('.es-b').classList.toggle('on', lang === 'es');
  langToggle.querySelector('.en-b').classList.toggle('on', lang === 'en');
  try { localStorage.setItem('eem-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  const i = activeIdx; activeIdx = -1; setCaption(i);
}

langToggle.addEventListener('click', () => {
  setLang(body.classList.contains('lang-en') ? 'es' : 'en');
});

let savedLang = 'es';
try { savedLang = localStorage.getItem('eem-lang') || 'es'; } catch (e) {}
setLang(savedLang);

// ---- Init ----------------------------------------------------------------
update();
setTimeout(update, 50);
setTimeout(update, 250);
window.addEventListener('load', update);

function fireReady() { requestAnimationFrame(() => body.classList.add('ready')); }
if (document.readyState === 'complete') fireReady();
else window.addEventListener('load', fireReady);
setTimeout(fireReady, 1200);

// ---- Lightbox with FLIP zoom ---------------------------------------------
(function lightbox() {
  const lb      = document.getElementById('lightbox');
  const figure  = document.getElementById('lbFigure');
  const lbImg   = document.getElementById('lbImg');
  const lbNum   = document.getElementById('lbNum');
  const lbTitle = document.getElementById('lbTitle');
  const stageEl = document.querySelector('.pin-stage');
  const expand  = document.getElementById('pinExpand');
  if (!lb || !stageEl) return;

  const WORKS = [
    { src: 'images/macetero-rostro.jpg',    es: 'El Rostro',          en: 'The Face' },
    { src: 'images/dibujo-perfiles.jpg',    es: 'Frente a Frente',    en: 'Face to Face' },
    { src: 'images/macetero-suculenta.jpg', es: 'Verde sobre Rojo',   en: 'Green over Red' },
    { src: 'images/dibujo-bailarina.jpg',   es: 'En Punta',           en: 'On Point' },
    { src: 'images/dibujo-guernica.jpg',    es: 'Después de Picasso', en: 'After Picasso' },
  ];

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1, animating = false;

  const activeWork = () => {
    const v = parseInt(stageEl.dataset.work || '-1', 10);
    return (v >= 0 && v < WORKS.length) ? v : 0;
  };

  const sourceRect = (i) => {
    const el = document.querySelector(`.pin-img[data-i="${i}"] img`);
    return el ? el.getBoundingClientRect() : stageEl.getBoundingClientRect();
  };

  function targetRect(natW, natH) {
    const m    = Math.min(window.innerWidth, window.innerHeight) * 0.12;
    const maxW = window.innerWidth  - m * 2;
    const maxH = window.innerHeight - m * 2 - 40;
    const ar   = (natW && natH) ? natW / natH : 0.78;
    let w = maxW, h = w / ar;
    if (h > maxH) { h = maxH; w = h * ar; }
    return { w, h, left: (window.innerWidth - w) / 2, top: (window.innerHeight - h) / 2 };
  }

  function place(r) {
    figure.style.width  = r.w    + 'px';
    figure.style.height = r.h    + 'px';
    figure.style.left   = r.left + 'px';
    figure.style.top    = r.top  + 'px';
  }

  function fill(i) {
    const w    = WORKS[i];
    const lang = body.classList.contains('lang-en') ? 'en' : 'es';
    lbImg.src = w.src; lbImg.alt = w[lang];
    lbTitle.textContent = w[lang];
    lbNum.textContent   = String(i + 1).padStart(2, '0') + ' / ' + String(WORKS.length).padStart(2, '0');
  }

  function open(i) {
    if (animating || lb.classList.contains('open')) return;
    current = i;
    fill(i);
    const from = sourceRect(i);
    lb.classList.add('open');
    body.classList.add('lb-open');
    place({ w: from.width, h: from.height, left: from.left, top: from.top });
    figure.style.transform = 'none';

    const finish = () => {
      const tgt = targetRect(lbImg.naturalWidth, lbImg.naturalHeight);
      if (reduce) { place(tgt); lb.classList.add('shown'); return; }
      animating = true;
      figure.style.transition = 'none';
      requestAnimationFrame(() => {
        figure.style.transition = 'left .5s cubic-bezier(.2,.7,.2,1), top .5s cubic-bezier(.2,.7,.2,1), width .5s cubic-bezier(.2,.7,.2,1), height .5s cubic-bezier(.2,.7,.2,1)';
        place(tgt);
        lb.classList.add('shown');
      });
      setTimeout(() => { animating = false; }, 520);
    };

    if (lbImg.complete && lbImg.naturalWidth) finish();
    else lbImg.onload = finish;
    document.getElementById('lbClose').focus();
  }

  function swap(i) {
    if (animating) return;
    current = i;
    figure.style.opacity = '0';
    setTimeout(() => {
      fill(i);
      const apply = () => {
        figure.style.transition = 'left .35s ease, top .35s ease, width .35s ease, height .35s ease';
        place(targetRect(lbImg.naturalWidth, lbImg.naturalHeight));
        figure.style.opacity = '1';
      };
      if (lbImg.complete && lbImg.naturalWidth) apply(); else lbImg.onload = apply;
    }, 150);
  }

  function close() {
    if (current < 0 || animating) {
      lb.classList.remove('open', 'shown');
      body.classList.remove('lb-open');
      return;
    }
    const to = sourceRect(current);
    const restore = () => {
      lb.classList.remove('open', 'shown');
      body.classList.remove('lb-open');
      figure.style.transition = 'none'; figure.style.opacity = '1';
      current = -1;
    };
    if (reduce) { restore(); return; }
    animating = true;
    figure.style.transition = 'left .42s cubic-bezier(.4,0,.2,1), top .42s cubic-bezier(.4,0,.2,1), width .42s cubic-bezier(.4,0,.2,1), height .42s cubic-bezier(.4,0,.2,1), opacity .42s ease';
    place({ w: to.width, h: to.height, left: to.left, top: to.top });
    lb.classList.remove('shown');
    setTimeout(() => { restore(); animating = false; }, 440);
  }

  stageEl.addEventListener('click', () => open(activeWork()));
  if (expand) expand.addEventListener('click', () => open(activeWork()));
  lb.querySelectorAll('[data-lb-close]').forEach(el => el.addEventListener('click', close));
  document.getElementById('lbPrev').addEventListener('click', () => swap((current - 1 + WORKS.length) % WORKS.length));
  document.getElementById('lbNext').addEventListener('click', () => swap((current + 1) % WORKS.length));
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    else if (e.key === 'ArrowLeft')  swap((current - 1 + WORKS.length) % WORKS.length);
    else if (e.key === 'ArrowRight') swap((current + 1) % WORKS.length);
  });
  window.addEventListener('resize', () => {
    if (lb.classList.contains('shown') && !animating)
      place(targetRect(lbImg.naturalWidth, lbImg.naturalHeight));
  });
})();

// ---- Side index ----------------------------------------------------------
const links = document.querySelectorAll('.side-index a');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const i = panels.indexOf(e.target);
      links.forEach((l, j) => l.classList.toggle('is-active', j === i));
    }
  });
}, { threshold: 0.55 });
panels.forEach(s => io.observe(s));

// ---- Hanging contact drawings reveal -------------------------------------
(function hangReveal() {
  const outroEl = document.getElementById('talk');
  if (!outroEl) return;
  const ho = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { body.classList.add('hang-in'); ho.disconnect(); }
    });
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
  ho.observe(outroEl);
})();

// ---- Custom cursor -------------------------------------------------------
(function customCursor() {
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const dot    = document.querySelector('.cursor-dot');
  const ring   = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;
  const reduce  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const linkSel = 'a, button, .lang-toggle, .side-index a, input, label';
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    if (reduce) ring.style.transform = dot.style.transform;
    if (!body.classList.contains('has-cursor')) body.classList.add('has-cursor');
  }, { passive: true });

  document.addEventListener('mouseleave', () => body.classList.remove('has-cursor'));
  document.addEventListener('mouseenter', () => body.classList.add('has-cursor'));
  window.addEventListener('blur', () => body.classList.remove('has-cursor'));

  document.addEventListener('pointerover', (e) => {
    const onTitle = !!(e.target.closest && e.target.closest('.title'));
    const onLink  = !onTitle && !!(e.target.closest && e.target.closest(linkSel));
    body.classList.toggle('cursor-target', onTitle);
    body.classList.toggle('cursor-link',   onLink);
  }, { passive: true });

  if (!reduce) {
    const ease = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(ease);
    };
    requestAnimationFrame(ease);
  }
})();

// ---- Duotone on work-title hover -----------------------------------------
const SCAN_TERMS = [
  { es: 'SPECT · perfusión',  en: 'SPECT · perfusion' },
  { es: 'PET · coincidencia', en: 'PET · coincidence' },
  { es: 'Captación',          en: 'Uptake' },
  { es: 'Foco hipercaptante', en: 'Hot focus' },
  { es: 'Reconstrucción',     en: 'Reconstruction' },
];

panels.forEach((panel, idx) => {
  const title = panel.querySelector('.title');
  if (!title) return;
  title.addEventListener('mouseenter', () => {
    body.classList.add('scanning');
    const lang = body.classList.contains('lang-en') ? 'en' : 'es';
    caption.textContent = SCAN_TERMS[idx][lang];
    caption.style.opacity = '1';
  });
  title.addEventListener('mouseleave', () => {
    body.classList.remove('scanning');
    activeIdx = -1; update();
  });
});
