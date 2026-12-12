/* Apun Kilik — site behaviour. Settings live in config.js (load it first). */

const header = document.getElementById('header');
const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

/* ---------- mobile menu ---------- */
const setMenu = open => {
  menu.classList.toggle('open', open);
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------- header on scroll ---------- */
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.getElementById('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- routing between home and occasion pages ---------- */
const occIds = ['wedding', 'birthday', 'festive'];
const homeSections = document.querySelectorAll('.home');
const occPages = document.querySelectorAll('.occ-page');

const scrollToEl = el => {
  const y = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: y, behavior: 'instant' });
};
const showHome = targetId => {
  occPages.forEach(el => el.hidden = true);
  homeSections.forEach(el => el.hidden = false);
  const target = targetId ? document.getElementById(targetId) : null;
  requestAnimationFrame(() => {
    if (target) scrollToEl(target);
    else window.scrollTo({ top: 0, behavior: 'instant' });
  });
};
const showOcc = id => {
  homeSections.forEach(el => el.hidden = true);
  occPages.forEach(el => el.hidden = el.id !== id);
  window.scrollTo({ top: 0, behavior: 'instant' });
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
};
const route = () => {
  const id = location.hash.slice(1);
  if (occIds.includes(id)) showOcc(id);
  else showHome(id && id !== 'top' ? id : null);
};

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (occIds.includes(id)) {
      e.preventDefault();
      history.pushState(null, '', '#' + id);
      showOcc(id);
    } else if (occPages.length && [...occPages].some(p => !p.hidden)) {
      e.preventDefault();
      history.pushState(null, '', '#' + id);
      showHome(id);
    }
  });
});
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => {
  history.pushState(null, '', '#occasions');
  showHome('occasions');
}));
window.addEventListener('hashchange', route);
route();

/* ---------- order links ---------- */
const formHref = (levelKey, sampleIdx) => {
  if (CONFIG.forms[levelKey]) return CONFIG.forms[levelKey];
  const p = new URLSearchParams();
  p.append(CONFIG.forms.entryOption, `Option ${sampleIdx + 1}`);
  p.append(CONFIG.forms.entryPackage, CONFIG.levels[levelKey].formValue || CONFIG.levels[levelKey].label);
  return CONFIG.forms.base + '&' + p.toString();
};
const customWhatsApp = () =>
  'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(CONFIG.whatsappCustomMessage);

/* ---------- package samples ---------- */
const attr = u => String(u).replace(/"/g, '&quot;');

document.querySelectorAll('.pricing .price').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.level === 'custom') {
      window.open(customWhatsApp(), '_blank', 'noopener');
      return;
    }

    const page = btn.closest('.occ-page');
    const occ = page.dataset.occ;
    const levelKey = btn.dataset.level;
    const lvl = CONFIG.levels[levelKey];

    page.querySelectorAll('.price').forEach(b => {
      const on = b === btn;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('selected', on);
    });

    const panel = page.querySelector('.samples');
    const real = ((CONFIG.realSamples[occ] || {})[levelKey] || []).map(r => ({
      k: lvl.label, n: r.title, m: 'Live sample', d: '', v: '', url: r.url, img: r.img
    }));
    const count = Math.max(2, real.length);
    const fill = CONFIG.placeholderSamples[occ].slice(0, Math.max(0, count - real.length)).map(s => ({ ...s }));
    const items = real.concat(fill).slice(0, count);
    const usedPlaceholder = fill.length > 0;

    const cards = items.map((s, i) => `
      <figure class="sample">
        <div class="sample-card ${lvl.theme}${i === 1 ? ' alt' : ''}${s.img ? ' has-img' : ''}">
          ${s.img ? `<img class="sample-img" src="${attr(s.img)}" alt="${attr(s.n)} invitation">` : `
          <span class="k">${s.k}</span>
          <span class="n">${s.n}</span>
          <span class="m">${s.m}</span>
          <span class="d">${s.d}</span>
          <span class="m">${s.v}</span>`}
        </div>
        <figcaption class="sample-cap"><span>Sample ${i + 1}</span></figcaption>
        ${s.url ? `<a class="sample-open" href="${attr(s.url)}" target="_blank" rel="noopener">View live sample ↗</a>` : ''}
        <a class="sample-select" href="${formHref(levelKey, i)}" target="_blank" rel="noopener">Select this design</a>
      </figure>`).join('');

    panel.innerHTML = `
      <div class="samples-head">
        <h3>${lvl.label} samples</h3>
        <p>${usedPlaceholder
          ? `Sample invitations for the ${lvl.label} package. Names and dates on the other examples are placeholders.`
          : `Sample invitations for the ${lvl.label} package.`}</p>
      </div>
      <div class="sample-grid">${cards}</div>`;
    panel.hidden = false;
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});