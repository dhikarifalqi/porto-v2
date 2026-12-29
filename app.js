'use strict';
const $ = selector => document.querySelector(selector);
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);
const id = query.get('id');
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const img = (src, alt, eager = false, label = alt) => `<img src="assets/${escapeHTML(src)}" alt="${escapeHTML(alt)}" data-fallback="${escapeHTML(label)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const paths = {
  research:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0zM7 10h6m-3-3v6',
  design:'M3 3l5 16 8 2 5-5-2-8L3 3zm1 1 8 8m1-1a2 2 0 1 0 .01 4 2 2 0 0 0-.01-4zM15 22l7-7',
  web:'M7 6l-5 6 5 6m10-12 5 6-5 6m-3-15-4 18',
  ops:'M2 7h20v14H2zM8 7V3h8v4M2 12h20m-12 0v2h4v-2',
  right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',
  copy:'M8 8h13v14H8zM5 17H3V3h13v2',link:'M9 15l6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3m-6 6a5 5 0 0 1-7-7l3-3m4 10 2-2',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M4 4l16 16M4 20 20 4'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
const external = (url, title, cls='') => /^https:\/\//.test(url)
  ? `<a class="${cls}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(title)}</a>` : '';

// Gunakan alamat halaman yang dibuka, kecuali saat paket rilis sudah memiliki domain resmi.
for (const el of document.querySelectorAll('meta[property="og:url"],meta[property="og:image"]')) {
  el.content = new URL(el.content, document.baseURI).href;
}
function updateMeta(title, summary, path) {
  document.title = title + ' — Ade Ridwanul Hamdi';
  const canonical = $('link[rel="canonical"]');
  canonical.href = new URL(path,canonical.href).href;
  $('meta[name="description"]').content = summary;
  $('meta[property="og:description"]').content = summary;
  $('meta[property="og:title"]').content = document.title;
  $('meta[property="og:url"]').content = canonical.href;
  $('meta[property="og:type"]').content = 'article';
}

const projectURL = item => 'case-study.html?id=' + encodeURIComponent(item.id);
const noteURL = item => 'catatan.html?id=' + encodeURIComponent(item.id);
const month = date => /^\d{4}$/.test(date) ? escapeHTML(date) :
  new Date(date + '-01T12:00:00Z').toLocaleDateString('id-ID', {month:'long',year:'numeric',timeZone:'UTC'});
const accent = (text, last = text.split(' ').pop()) => text.endsWith(last)
  ? escapeHTML(text.slice(0,-last.length)) + '<em>' + escapeHTML(last) + '</em>' : escapeHTML(text);
const topLink = `<a href="#atas">Kembali ke atas</a>`;
const backProjects = `<a href="index.html#proyek">${icon('left')} Semua proyek</a>`;
const cv = `<a href="assets/cv.pdf" target="_blank" rel="noopener noreferrer">Lihat CV</a>`;
const share = `<button data-copy="url">Salin tautan ${icon('link')}</button>`;
const bar = (back, action=cv) => `<nav class="bar" aria-label="Navigasi halaman">${back}<a class="brand" href="index.html">Ade Ridwanul <em>Hamdi</em></a>${action}</nav>`;
const bottom = back => `<div class="row end">${back}${topLink}</div>`;
const metrics = items => items ? `<dl class="metrics">${items.map(([v,k]) => `<div><dt>${escapeHTML(k)}</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl>` : '';
let projects, notes, gallery = [];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const fineDesktop = matchMedia('(min-width: 960px) and (pointer: fine)');
const motionEnabled = () => document.documentElement.classList.contains('js-motion') && !reduceMotion.matches;

function tagReveal(el, type = 'fade-up', delay = 0) {
  if (!el || el.classList.contains('is-visible')) return;
  el.dataset.reveal = type;
  if (delay) el.style.setProperty('--d', delay + 'ms');
  else el.style.removeProperty('--d');
}

function parseMetric(raw) {
  const m = String(raw ?? '').trim().match(/^([^0-9-]*)(-?\d{1,3}(?:\.\d{3})+|-?\d+)(?:,(\d+))?(.*)$/);
  if (!m) return null;
  const [, prefix, intPart, decPart, suffix] = m;
  const hasThousandDot = intPart.includes('.');
  const decimals = decPart ? decPart.length : 0;
  const target = parseFloat(intPart.replace(/\./g, '') + (decPart ? '.' + decPart : ''));
  if (!Number.isFinite(target)) return null;
  return { prefix, target, decimals, hasThousandDot, suffix, raw: String(raw).trim() };
}

function formatMetric(val, meta) {
  const fixed = val.toFixed(meta.decimals);
  let [intStr, decStr] = fixed.split('.');
  if (meta.hasThousandDot) intStr = intStr.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return meta.prefix + intStr + (decStr !== undefined ? ',' + decStr : '') + meta.suffix;
}

function animateCountUp(el) {
  if (!el || el.dataset.counted) return;
  const meta = parseMetric(el.dataset.countTarget || el.textContent);
  if (!meta) return;
  el.dataset.counted = '1';
  if (!motionEnabled()) {
    el.textContent = meta.raw;
    return;
  }
  const dur = 850;
  const start = performance.now();
  const easeExpoOut = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = t >= 1 ? meta.raw : formatMetric(meta.target * easeExpoOut(t), meta);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

let revealObserver = null;
function revealEl(el) {
  if (!el || el.classList.contains('is-visible')) return;
  el.classList.add('is-visible');
  revealObserver?.unobserve(el);
  const type = el.dataset.reveal;
  const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
  const dur = (type === 'mask' || type === 'veil' || type === 'polaroid' || type === 'curtain') ? 980 : 600;
  setTimeout(() => {
    el.classList.add('is-settled');
    if (type === 'veil' || type === 'polaroid') el.classList.add('is-parallax-ready');
  }, delay + dur);
  const metricVal = el.matches?.('.metrics > div') ? el.querySelector('dd') : null;
  if (metricVal) {
    if (delay) setTimeout(() => animateCountUp(metricVal), delay);
    else animateCountUp(metricVal);
  }
}

function getRevealObserver() {
  if (revealObserver || !('IntersectionObserver' in window)) return revealObserver;
  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting || entry.boundingClientRect.bottom <= innerHeight * 0.92) {
        revealEl(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  return revealObserver;
}

function revealInView(scope = document, includeAboveFold = false) {
  const candidates = scope.querySelectorAll('[data-reveal]:not(.is-visible), .block:not(.is-visible), .end:not(.is-visible), .process:not(.is-visible)');
  if (!candidates.length) return;
  const nearBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 36;
  if (!motionEnabled() || nearBottom) {
    candidates.forEach(revealEl);
    return;
  }
  const triggerLine = includeAboveFold ? innerHeight * 0.98 : innerHeight * 0.92;
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    const isDivider = el.matches('.block, .end, .process');
    const isHidden = r.width === 0 && r.height === 0;
    if (isHidden || r.bottom <= innerHeight || (isDivider && r.top <= triggerLine) || r.top <= triggerLine) {
      revealEl(el);
    }
  }
}

function observeReveals(scope = document, forceVisibleInView = false) {
  const targets = scope.querySelectorAll('[data-reveal]:not(.is-visible), .block:not(.is-visible), .end:not(.is-visible), .process:not(.is-visible)');
  if (!targets.length) return;
  if (!motionEnabled()) {
    targets.forEach(revealEl);
    return;
  }
  const io = getRevealObserver();
  for (const el of targets) {
    if (io) io.observe(el);
    else revealEl(el);
  }
  if (forceVisibleInView) {
    requestAnimationFrame(() => requestAnimationFrame(() => revealInView(scope, true)));
  } else {
    requestAnimationFrame(() => revealInView(scope, true));
  }
}

function mountMagnetic(scope = document) {
  if (!fineDesktop.matches || !motionEnabled()) return;
  const els = scope.querySelectorAll('.primary, .filters button');
  for (const el of els) {
    if (el.closest('.related') || el.dataset.magnetBound) continue;
    el.dataset.magnetBound = '1';
    el.setAttribute('data-magnet', '');
    let resetTimer = null;
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || !fineDesktop.matches || reduceMotion.matches) return;
      clearTimeout(resetTimer);
      const r = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      el.classList.remove('is-magnet-reset');
      el.classList.add('is-magnet');
      el.style.setProperty('--mx', (nx * 5).toFixed(2) + 'px');
      el.style.setProperty('--my', (ny * 5).toFixed(2) + 'px');
    });
    const reset = () => {
      el.classList.remove('is-magnet');
      el.classList.add('is-magnet-reset');
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => el.classList.remove('is-magnet-reset'), 480);
    };
    el.addEventListener('pointerleave', reset);
    el.addEventListener('blur', reset);
  }
}

function mountPolaroidTilt(scope = document) {
  if (!fineDesktop.matches || !motionEnabled()) return;
  const polaroid = scope.querySelector?.('.about > img');
  if (!polaroid || polaroid.dataset.tiltBound) return;
  polaroid.dataset.tiltBound = '1';
  let resetTimer = null;
  polaroid.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !fineDesktop.matches || reduceMotion.matches) return;
    if (!polaroid.classList.contains('is-parallax-ready')) return;
    clearTimeout(resetTimer);
    const r = polaroid.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    polaroid.classList.remove('is-tilt-reset');
    polaroid.classList.add('is-tilting');
    polaroid.style.setProperty('--rx', (-ny * 3).toFixed(2) + 'deg');
    polaroid.style.setProperty('--ry', (nx * 3).toFixed(2) + 'deg');
  });
  const reset = () => {
    polaroid.classList.remove('is-tilting');
    polaroid.classList.add('is-tilt-reset');
    polaroid.style.setProperty('--rx', '0deg');
    polaroid.style.setProperty('--ry', '0deg');
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => polaroid.classList.remove('is-tilt-reset'), 650);
  };
  polaroid.addEventListener('pointerleave', reset);
}

function setupChoreography(scope = document) {
  // Hero beranda: masked title -> curtain portrait -> stagger 90ms
  const hero = scope.querySelector?.('.hero');
  if (hero) {
    tagReveal(hero.querySelector('.intro .status'), 'fade-up', 30);
    tagReveal(hero.querySelector('.intro h1'), 'mask', 80);
    tagReveal(hero.querySelector('.portrait'), 'veil', 110);
    tagReveal(hero.querySelector('.intro > p:not(.summary)'), 'fade-up', 240);
    tagReveal(hero.querySelector('.intro .summary'), 'fade-up', 330);
    tagReveal(hero.querySelector('.intro .primary'), 'fade-up', 420);
    tagReveal(hero.querySelector('.social'), 'fade-up', 510);
  }
  // Header halaman detail & arsip
  const cover = scope.querySelector?.('.cover');
  if (cover) {
    tagReveal(cover.querySelector(':scope > img'), 'veil', 80);
    tagReveal(cover.querySelector('.eyebrow'), 'fade-up', 40);
    tagReveal(cover.querySelector('h1'), 'mask', 100);
    tagReveal(cover.querySelector('p'), 'fade-up', 230);
    tagReveal(cover.querySelector('.actions'), 'fade-up', 320);
  }
  const journalEl = scope.querySelector?.('.journal');
  if (journalEl) {
    tagReveal(journalEl.querySelector('.eyebrow'), 'fade-up', 40);
    tagReveal(journalEl.querySelector('h1'), 'mask', 100);
    tagReveal(journalEl.querySelector('.lead'), 'fade-up', 230);
    tagReveal(journalEl.querySelector('.views'), 'fade-up', 310);
    tagReveal(journalEl.querySelector('.figure'), 'fade-up', 390);
  }
  const archiveEl = scope.querySelector?.('.archive');
  if (archiveEl) {
    tagReveal(archiveEl.querySelector('h1'), 'mask', 80);
    tagReveal(archiveEl.querySelector('.filters'), 'fade-up', 190);
  }
  // Section headings & Tentang Saya / Polaroid / Cara kerja / Toolkit
  scope.querySelectorAll?.('section.block > h2, section.block > .row > h2, .about > h2, #kontak > h2').forEach(h => tagReveal(h, 'mask', 0));
  const polaroid = scope.querySelector?.('.about > img');
  if (polaroid) tagReveal(polaroid, 'polaroid', 80);
  scope.querySelectorAll?.('.about > div > p, .about > div > strong').forEach((el, i) => tagReveal(el, 'fade-up', i * 90));
  scope.querySelectorAll?.('.bio > div').forEach((el, i) => tagReveal(el, 'fade-up', 100 + i * 90));
  scope.querySelectorAll?.('.process-steps .step').forEach((el, i) => tagReveal(el, 'fade-up', i * 90));
  const compactProc = scope.querySelector?.('.process .compact');
  if (compactProc) tagReveal(compactProc, 'fade-up', 60);
  scope.querySelectorAll?.('dl.tools > div').forEach((el, i) => tagReveal(el, 'fade-up', i * 85));
  // Kartu proyek (Editorial Curtain Wipe + teks menyusul)
  scope.querySelectorAll?.('.project').forEach((card, i) => {
    const base = i * 95;
    tagReveal(card.querySelector('.photo'), 'curtain', base);
    tagReveal(card.querySelector('.project-copy'), 'fade-up', base + 110);
    tagReveal(card.querySelector('.live'), 'fade-up', base + 160);
  });
  // Baris Catatan kerja
  scope.querySelectorAll?.('.entry').forEach((el, i) => tagReveal(el, 'fade-up', i * 85));
  const allLink = scope.querySelector?.('#catatan .all');
  if (allLink) tagReveal(allLink, 'fade-up', 120);
  // Detail blocks di case-study & catatan
  scope.querySelectorAll?.('.facts > div').forEach((el, i) => tagReveal(el, 'fade-up', i * 70));
  scope.querySelectorAll?.('.pair > section, .pair > div').forEach((el, i) => tagReveal(el, 'fade-up', i * 95));
  scope.querySelectorAll?.('.preview').forEach((el, i) => tagReveal(el, 'fade-up', i * 90));
  scope.querySelectorAll?.('.choices li').forEach((el, i) => tagReveal(el, 'fade-up', i * 90));
  scope.querySelectorAll?.('.findings dl > div, .findings tbody tr').forEach((el, i) => tagReveal(el, 'fade-up', i * 65));
  scope.querySelectorAll?.('.metrics > div').forEach((el, i) => {
    tagReveal(el, 'fade-up', i * 100);
    const dd = el.querySelector('dd');
    if (dd && !dd.dataset.countTarget) dd.dataset.countTarget = dd.textContent.trim();
  });
  scope.querySelectorAll?.('.walkthrough, .scope, .links, .next, .related, .note-nav, #kontak > .row').forEach(el => tagReveal(el, 'fade-up', 60));

  mountMagnetic(scope);
  mountPolaroidTilt(scope);
}

let scrollRuntimeStarted = false;
function startScrollRuntime() {
  if (scrollRuntimeStarted) return;
  scrollRuntimeStarted = true;

  // Garis reading progress ultra-tipis 1.5px di tepi paling atas
  let barEl = null;
  if (page !== '404') {
    barEl = document.createElement('div');
    barEl.className = 'scroll-progress';
    barEl.setAttribute('aria-hidden', 'true');
    document.body.prepend(barEl);
  }

  let queued = false;
  function update() {
    queued = false;
    // 1. Reading progress
    if (barEl && !reduceMotion.matches) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
      barEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    // 2. Subpage frosted bar > 24px
    const subBar = $('.bar');
    if (subBar) subBar.classList.toggle('scrolled', scrollY > 24);
    // 3. Reveal failsafe on scroll
    revealInView();
    // 4. Micro-parallax halus (+-14px, khusus desktop pointer:fine >= 960px)
    const portrait = $('.hero .portrait');
    const polaroid = $('.about > img');
    if (fineDesktop.matches && !reduceMotion.matches) {
      if (portrait) {
        const heroH = Math.max(1, $('.hero').offsetHeight);
        const prog = Math.max(-1, Math.min(1, scrollY / heroH));
        portrait.style.setProperty('--py', (-prog * 14).toFixed(2) + 'px');
      }
      if (polaroid) {
        const r = polaroid.getBoundingClientRect();
        const mid = (r.top + r.height / 2 - innerHeight / 2) / Math.max(1, innerHeight);
        const clamped = Math.max(-1, Math.min(1, mid));
        polaroid.style.setProperty('--py', (clamped * 14).toFixed(2) + 'px');
      }
    } else {
      if (portrait) portrait.style.setProperty('--py', '0px');
      if (polaroid) polaroid.style.setProperty('--py', '0px');
    }
  }
  function schedule() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
  schedule();
}

function mountPageTransitions() {
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-leaving');
    revealInView();
  });
  document.addEventListener('click', e => {
    if (!motionEnabled() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    const rawHref = a.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    let url;
    try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = url.href; }, 180);
  });
}

function enableMenu() {
  const toggle = $('#toggle');
  const close = () => toggle.setAttribute('aria-expanded','false');
  toggle.onclick = () => {
    const expand = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', expand);
    if (expand) $('#menu a').focus({preventScroll:true});
  };
  document.addEventListener('click', e => { if (!toggle.contains(e.target)) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
  $('.mast').addEventListener('focusout', e => { if (!$('.mast').contains(e.relatedTarget)) close(); });
}

function trackDesktopSection() {
  const desktop = matchMedia('(min-width:960px)');
  const header = $('.mast');
  const menu = $('#menu');
  const links = Array.from(document.querySelectorAll('#menu a[href^="#"]'));
  const sections = links.map(a => document.getElementById(a.hash.slice(1)));
  let spyBar = null;
  if (menu && motionEnabled()) {
    menu.classList.add('has-spy');
    spyBar = document.createElement('span');
    spyBar.className = 'menu-indicator';
    spyBar.setAttribute('aria-hidden', 'true');
    menu.append(spyBar);
  }
  let queued = false;
  function refresh() {
    queued = false;
    const scrolling = desktop.matches && scrollY > 24;
    const atEnd = scrolling && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const limit = header.offsetHeight + Math.min(180, innerHeight * 0.24);
    let active = -1;
    if (scrolling) sections.forEach((el,i) => {
      if (el && el.getBoundingClientRect().top <= limit) active = i;
    });
    if (atEnd) active = links.length - 1;
    if (atEnd && location.hash === '#tentang' && $('#tentang').getBoundingClientRect().top >= header.offsetHeight - 2)
      active = links.findIndex(a=>a.hash==='#tentang');
    header.classList.toggle('scrolled', scrolling);
    links.forEach((a,i) => {
      if (i === active) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    if (spyBar) {
      const target = active >= 0 && desktop.matches ? links[active] : null;
      if (target) {
        spyBar.style.transform = `translate3d(${target.offsetLeft}px, 0, 0) scaleX(${target.offsetWidth})`;
        spyBar.classList.add('is-active');
      } else {
        spyBar.classList.remove('is-active');
      }
    }
  }
  function schedule() {
    if (!queued && (desktop.matches || header.classList.contains('scrolled'))) {
      queued = true;
      requestAnimationFrame(refresh);
    }
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('pageshow',schedule);
  window.addEventListener('hashchange',schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
  refresh();
}

function filterList(options, render) {
  const group = $('.filters');
  group.innerHTML = ['Semua', ...new Set(options)].map(label => `<button>${escapeHTML(label)}</button>`).join('');
  let indicator = null;
  if (motionEnabled()) {
    group.classList.add('has-indicator');
    indicator = document.createElement('span');
    indicator.className = 'filter-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    group.append(indicator);
  }
  function moveIndicator(btn) {
    if (!indicator || !btn) return;
    const x = btn.offsetLeft;
    const y = btn.offsetTop + btn.offsetHeight - 4;
    const w = btn.offsetWidth;
    indicator.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${w})`;
    indicator.classList.add('is-ready');
  }
  let initialized = false;
  function select(value) {
    let activeBtn = null;
    for (const btn of group.querySelectorAll('button')) {
      const isMatch = btn.textContent === value;
      btn.setAttribute('aria-pressed', isMatch);
      if (isMatch) activeBtn = btn;
    }
    render(value, initialized);
    requestAnimationFrame(() => moveIndicator(activeBtn));
    initialized = true;
  }
  group.onclick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (location.protocol.startsWith('http')) history.replaceState({...history.state, filter:btn.textContent}, '');
    select(btn.textContent);
  };
  window.addEventListener('resize', () => moveIndicator(group.querySelector('button[aria-pressed="true"]')));
  mountMagnetic(group);
  select(options.includes(history.state?.filter) ? history.state.filter : 'Semua');
}

let noteSwapSeq = 0;
function listNotes(items, animateNow = false) {
  const container = $('#updates');
  const paint = () => {
    container.innerHTML = items.map(n => `
      <a class="entry" href="${noteURL(n)}">
        <span class="entry-art">${img(n.image,'',false,n.title)}</span>
        <time datetime="${escapeHTML(n.month)}">${month(n.month)}${page==='catatan' && n.tag ? '<small>'+escapeHTML(n.tag)+'</small>' : ''}</time>
        <div><h3><span class="entry-title">${escapeHTML(n.title)}</span></h3><p>${escapeHTML(n.summary)}</p></div><span class="entry-cue" aria-hidden="true">Baca</span>
      </a>`).join('') || '<p>Belum ada catatan.</p>';
    setupChoreography(container);
    observeReveals(container, animateNow);
  };
  if (animateNow && motionEnabled()) {
    const seq = ++noteSwapSeq;
    container.classList.add('is-filtering');
    setTimeout(() => {
      if (seq !== noteSwapSeq) return;
      paint();
      requestAnimationFrame(() => container.classList.remove('is-filtering'));
    }, 150);
  } else {
    container.classList.remove('is-filtering');
    paint();
  }
}

function home() {
  const categories = projects.map(x => x.category).sort((a,b) => a.localeCompare(b));
  let filterSeq = 0;
  filterList(categories, (category, isSwitch) => {
    const shown = projects.filter(p => category === 'Semua' || p.category === category);
    const grid = $('#projects');
    const paint = () => {
      grid.dataset.count = shown.length;
      grid.innerHTML = shown.map(p => `
        <article class="project" data-project="${escapeHTML(p.id)}">
          <a class="project-link" href="${projectURL(p)}">
          <div class="photo">${img(p.cover, '', false, p.title)}</div>
          <div class="project-copy"><small><span>${escapeHTML(p.category)}${p.badge ? ' · '+escapeHTML(p.badge) : ''}</span>${p.year ? '<span class="year">'+escapeHTML(p.year)+'</span>' : ''}</small>
          <h3><span class="title-line">${escapeHTML(p.title)}</span></h3><p>${escapeHTML(p.summary)}</p>
          ${p.highlight ? '<span class="highlight">'+escapeHTML(p.highlight)+'</span>' : ''}
          <span class="read-case">Baca studi kasus</span></div>
          </a>
          ${p.url && p.quickLink ? external(p.url,p.quickLink,'live') : ''}
        </article>`).join('') || '<p>Belum ada proyek.</p>';
      setupChoreography(grid);
      observeReveals(grid, isSwitch);
    };
    if (isSwitch && motionEnabled()) {
      const seq = ++filterSeq;
      grid.classList.add('is-filtering');
      setTimeout(() => {
        if (seq !== filterSeq) return;
        paint();
        requestAnimationFrame(() => grid.classList.remove('is-filtering'));
      }, 150);
    } else {
      grid.classList.remove('is-filtering');
      paint();
    }
  });
  listNotes(notes.slice(0,3));
  trackDesktopSection();
}

function overview(p) {
  if (!p.comparison) return '';
  const items = p.comparison.items.filter(([i])=>gallery[i]);
  if (items.length < 2) return '';
  return `<section class="block compare" id="perbandingan">
    <h2>${escapeHTML(p.comparison.title)}</h2>
    <div class="tiles group-${items.length}">${items.map(([i,label,detail],j)=>`
      <button class="preview" data-show="${i}">
        <span class="photo">${img(gallery[i][0],'',false,label)}<span class="magnify">${icon('expand')}</span></span>
        <strong><i>0${j+1}</i> ${escapeHTML(label)}</strong><span>${escapeHTML(detail)}</span>
      </button>`).join('')}</div>
  </section>`;
}

function findings(data) {
  if (!data) return '';
  const [head,...rows] = data.table || [];
  return `<section class="block findings" id="proses">
    <h2>${escapeHTML(data.title)}</h2>
    ${data.lead ? '<p>'+escapeHTML(data.lead)+'</p>' : ''}
    ${data.rows ? '<dl>'+data.rows.map(([k,v])=>'<div><dt>'+escapeHTML(k)+'</dt><dd>'+escapeHTML(v)+'</dd></div>').join('')+'</dl>' : ''}
    ${head ? `<table aria-label="${escapeHTML(data.title)}"><thead><tr>${head.map(t=>'<th scope="col">'+escapeHTML(t)+'</th>').join('')}</tr></thead>
      <tbody>${rows.map(([k,t,v])=>`<tr><th scope="row">${escapeHTML(k)}</th><td>${escapeHTML(t)}</td><td>${escapeHTML(v)}</td></tr>`).join('')}</tbody></table>` : ''}
    ${data.source ? '<small>'+escapeHTML(data.source)+'</small>' : ''}
  </section>`;
}

function mountFlow(steps) {
  const panel = $('#simulation');
  if (!panel || !steps?.length || !steps.every(s=>gallery[s[1]])) return;
  panel.innerHTML = `<div class="walk-nav" role="group" aria-label="Tahap simulasi">${steps.map(([label],i)=>
    `<button aria-label="Langkah ${i+1} · ${escapeHTML(label)}" data-step="${i}"><i>0${i+1}</i> ${escapeHTML(label)}</button>`).join('')}</div>
    <div class="walk-body">
      <button class="walk-image" aria-label="Perbesar tampilan simulasi"><span class="snapshot"></span><span class="magnify">${icon('expand')}</span></button>
      <div class="walk-copy"><div role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="walk-controls"><button id="prev-step" aria-label="Langkah sebelumnya">${icon('left')}</button>
      <button class="primary" id="try"></button></div></div>
    </div>`;
  let step = 0, mounted = false;
  const prev = $('#prev-step'), next = $('#try');
  function animateFlow(el, cls) {
    if (!el || !motionEnabled()) return;
    el.classList.remove('flow-enter-next', 'flow-enter-prev');
    void el.offsetWidth;
    el.classList.add(cls);
  }
  function show(i) {
    const dir = i >= step ? 'flow-enter-next' : 'flow-enter-prev';
    step = i;
    const [name,index,description,cta] = steps[i];
    panel.dataset.stage = i;
    for (const button of panel.querySelectorAll('[data-step]')) button.setAttribute('aria-pressed',Number(button.dataset.step)===i);
    $('.walk-image').dataset.show = index;
    const snap = $('.snapshot');
    const copyStatus = $('.walk-copy [role=status]');
    snap.innerHTML = img(gallery[index][0],gallery[index][1],false,name);
    copyStatus.innerHTML = `<small>Langkah ${i+1} dari ${steps.length}</small><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description)}</p>`;
    if (mounted) {
      animateFlow(snap, dir);
      animateFlow(copyStatus, dir);
    }
    mounted = true;
    next.textContent = cta;
    prev.disabled = i===0;
  }
  panel.querySelector('.walk-nav').onclick = e => {
    const button = e.target.closest('[data-step]');
    if (button) show(Number(button.dataset.step));
  };
  next.onclick = () => show((step+1)%steps.length);
  prev.onclick = () => {if(step) show(step-1)};
  show(0);
}

function noteNav(i) {
  const link = (n,label,cls) => n
    ? `<a class="${cls}" href="${noteURL(n)}"><small>${label}</small>${escapeHTML(n.title)}</a>`
    : '<span aria-hidden="true"></span>';
  return `<nav class="note-nav" aria-label="Jelajahi catatan">
    ${link(notes[i+1],'← Catatan sebelumnya','prior')}
    <a href="catatan.html">Semua catatan</a>
    ${link(notes[i-1],'Catatan berikutnya →','following')}
  </nav>`;
}

function projectGallery(p) {
  if (!Array.isArray(gallery) || !gallery.length) return '';
  const preview = (p.preview || [0,1,2]).filter(i=>gallery[i]);
  return `
    <section class="block" id="galeri" data-kind="${escapeHTML(p.id)}">
      <div class="row"><h2>${escapeHTML(p.galleryTitle || 'Galeri')}</h2>
        <button data-show="0">Lihat galeri (${gallery.length})</button></div>
      <div class="tiles ${p.galleryFormat==='landscape'?'landscape':''}">
        ${preview.map(i => {const [src,title,desc] = gallery[i]; return `
          <button class="preview" data-show="${i}"><span class="photo">${img(src,'',false,title)}<span class="magnify">${icon('expand')}</span></span>
          <strong>${escapeHTML(title)}</strong><span>${escapeHTML(desc)}</span></button>`}).join('')}
      </div>
      ${p.galleryNote ? '<small>'+escapeHTML(p.galleryNote)+'</small>' : ''}
    </section>`;
}

function caseStudy(p) {
  const next = projects[(projects.indexOf(p)+1) % projects.length];
  const related = notes.filter(n => n.project === p.id);
  gallery = Array.isArray(p.gallery) ? p.gallery.filter(g => Array.isArray(g) && g[0] && g[1]) : [];
  const decisions = Array.isArray(p.decisions) && p.decisions.length;
  const targets = {galeri:gallery.length, hasil:p.result, keputusan:decisions, lingkup:p.limitations};
  const target = p.jumpTarget || 'galeri';
  const jump = p.jump && Object.hasOwn(targets,target) && targets[target]
    ? `<a href="#${target}">${escapeHTML(p.jump)}</a>` : '';
  updateMeta(p.title,p.summary,projectURL(p));
  $('#content').innerHTML = `
    ${bar(backProjects)}
    <article>
      <div class="cover" data-cover="${escapeHTML(p.id)}">
        ${img(p.hero || p.cover,p.heroAlt || p.title,true)}
        <div>
          <div class="eyebrow">${escapeHTML(p.category)} &nbsp; · &nbsp; ${escapeHTML(p.type)}</div>
          <h1>${accent(p.title)}</h1><p>${escapeHTML(p.intro)}</p>
          <div class="actions">${!p.url && p.action && gallery.length
            ? `<button class="primary" data-show="0">${escapeHTML(p.action)}</button>`
            : external(p.url,p.action,'primary')}
          ${jump}</div>
        </div>
      </div>
      <dl class="facts block">${Object.entries(p.facts || {}).map(([k,v]) => `<div><dt>${escapeHTML(k)}</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl>
      <div class="pair block">
        <section><h2>Tantangan</h2><p>${escapeHTML(p.challenge)}</p></section>
        <section><h2>Pendekatan</h2><p>${escapeHTML(p.approach)}</p></section>
      </div>
      ${overview(p)}
      ${projectGallery(p)}
      ${decisions ? `<section id="keputusan" class="block">
        <h2>Keputusan desain</h2><ol class="choices">${p.decisions.map(d => '<li>'+escapeHTML(d)+'</li>').join('')}</ol>
      </section>` : ''}
      ${findings(p.insights)}
      ${p.demo?.length ? `<section id="hasil" class="block walkthrough"><h2>${escapeHTML(p.result)}</h2><p>${escapeHTML(p.note)}</p><div id="simulation"></div></section>` : p.result ? `<section id="hasil" class="block">
        <h2>${escapeHTML(p.result)}</h2>
        <div class="pair"><div>${p.subtitle ? '<h3>'+escapeHTML(p.subtitle)+'</h3>' : ''}<p>${escapeHTML(p.note)}</p></div>
        ${metrics(p.metrics)}
        </div>
      </section>` : ''}
      ${p.limitations ? `<section id="lingkup" class="block scope"><h2>Ruang lingkup</h2><p>${escapeHTML(p.limitations)}</p></section>` : ''}
      <div class="links block">
        ${Object.entries(p.links || {}).map(([label,url]) => external(url,label)).join('')}
        ${related.map(n => `<a href="${noteURL(n)}">Baca catatan kerja${related.length>1?' · '+escapeHTML(n.title):''}</a>`).join('')}
        ${share}
      </div>
    </article>
    ${next!==p ? `<a class="next block" href="${projectURL(next)}">${img(next.hero || next.cover,'',false,next.title)}<div><small>Proyek berikutnya</small><h2><span class="title-line">${escapeHTML(next.title)}</span></h2></div></a>` : ''}
    ${bottom(backProjects)}`;
  mountFlow(p.demo);
}

function archive() {
  const years = notes.map(n => n.month.slice(0,4));
  const back = `<a href="index.html#catatan">${icon('left')} Beranda</a>`;
  $('#content').innerHTML = `${bar(back)}<div class="archive">
    <div class="row"><h1>Catatan <em>kerja</em></h1>
    <div class="filters" role="group" aria-label="Tahun terbit"></div></div>
    <div id="updates" aria-live="polite"></div></div>${bottom(back)}`;
  filterList(years, (year, isSwitch) => listNotes(notes.filter(n => year==='Semua'||n.month.startsWith(year)), isSwitch));
}

function journal(n) {
  const project = projects.find(p => p.id===n.project);
  const i = notes.indexOf(n);

  const back = `<a href="catatan.html">${icon('left')} Catatan kerja</a>`;
  const views = Array.isArray(n.views) ? n.views.filter(v=>v?.[0] && v[1] && v[2]) : [];
  gallery = views.length ? views.map(([,src,title])=>[src,title]) : [[n.image,n.caption]];
  updateMeta(n.title,n.summary,noteURL(n));
  $('#content').innerHTML = `
    ${bar(back,share)}
    <article class="journal">
      <div class="eyebrow">${month(n.month)} &nbsp; · &nbsp; ${escapeHTML(n.tag)}</div>
      <h1>${accent(n.title,n.accent)}</h1>
      <p class="lead">${escapeHTML(n.intro)}</p>
      ${views.length ? `<div class="filters views" role="group" aria-label="Tampilan rancangan">
        ${views.map(([label],j)=>`<button aria-pressed="${j===0}" data-view="${j}">${escapeHTML(label)}</button>`).join('')}
      </div>` : ''}
      <button class="figure" data-note="${escapeHTML(n.id)}" data-show="0"><span class="sheet">${img(gallery[0][0],'',true,gallery[0][1] || n.title)}</span>
        <span class="row"><span aria-live="polite">${escapeHTML(gallery[0][1])}</span><span>Perbesar ${icon('expand')}</span></span>
      </button>
      <div class="pair block">
        <section><h2>${escapeHTML(n.section)}</h2>${metrics(n.metrics)}
          ${n.steps ? `<ol>${n.steps.map(t=>'<li>'+escapeHTML(t)+'</li>').join('')}</ol>` : ''}
          <p>${escapeHTML(n.detail)}</p></section>
        <section><h2>Catatan saya</h2><p>${escapeHTML(n.reflection)}</p></section>
      </div>
    </article>
    ${project ? `<a class="related block" href="${projectURL(project)}">${img(project.cover,'',false,project.title)}
      <div><small>Proyek terkait</small><h2><span class="title-line">${escapeHTML(project.title)}</span></h2></div><span class="primary">Baca studi kasus</span></a>` : ''}
    ${noteNav(i)}
    <div class="row end note-end">${topLink}</div>`;
  if (views.length) $('.views').onclick = event => {
    const btn = event.target.closest('button[data-view]');
    if (!btn) return;
    const [src,title] = gallery[Number(btn.dataset.view)];
    for (const b of $('.views').children) b.setAttribute('aria-pressed', b===btn);
    $('.figure').dataset.show = btn.dataset.view;
    $('.figure .sheet').innerHTML = img(src,'',true,title);
    $('.figure [aria-live]').textContent = title;
  };
}

function openGallery(index, source) {
  if (!Array.isArray(gallery) || !gallery.length || !gallery[index]) return;
  const box = document.createElement('dialog');
  box.setAttribute('aria-label','Galeri gambar');
  box.innerHTML = `<div class="toolbar"><button id="zoom">Perbesar +</button>
      <small class="gallery-keys">← → Ganti gambar &nbsp; · &nbsp; Klik gambar untuk zoom &nbsp; · &nbsp; Esc Tutup</small>
      <button autofocus id="close">Tutup ${icon('close')}</button></div>
      <div class="viewport" tabindex="0" aria-label="Gambar galeri"></div><div class="controls">
      <button aria-label="Sebelumnya">${icon('left')}</button><div class="caption" aria-live="polite"><span></span><small></small></div>
      <button aria-label="Berikutnya">${icon('right')}</button></div>`;
  document.body.append(box);
  const view = $('.viewport');
  const [prev,next] = box.querySelectorAll('.controls button');
  const zoom = $('#zoom');
  function setZoom(state) {
    view.classList.toggle('zoom',state);
    $('.gallery-keys').textContent = state ? 'Gulir untuk melihat detail · Klik untuk memperkecil · Esc Tutup' : (gallery.length>1?'← → Ganti gambar · ':'')+'Klik gambar untuk memperbesar · Esc Tutup';
    zoom.textContent = state ? 'Perkecil −' : 'Perbesar +';
    view.scrollTo(0,0);
  }
  function move(by, isInitial = false) {
    index = (index+by+gallery.length)%gallery.length;
    zoom.disabled = false;
    const [src, title, description, kind] = gallery[index];
    view.innerHTML = img(src,title,true);
    const imgEl = view.querySelector('img');
    if (imgEl && motionEnabled()) {
      imgEl.classList.add(isInitial ? 'slide-open' : (by >= 0 ? 'slide-next' : 'slide-prev'));
    }
    setZoom(false);
    const cap = box.querySelector('.caption');
    cap.querySelector('span').textContent = (kind ? kind+' · ':'') + title + ' — ' + (index+1) + ' / ' + gallery.length;
    cap.querySelector('small').textContent = description || '';
    if (motionEnabled()) {
      cap.classList.remove('is-shifting');
      void cap.offsetWidth;
      cap.classList.add('is-shifting');
    }
  }
  let closing = false;
  function closeAnimated() {
    if (closing) return;
    if (!motionEnabled()) { box.close(); return; }
    closing = true;
    box.classList.remove('is-open');
    box.classList.add('is-closing');
    setTimeout(() => box.close(), 210);
  }
  prev.hidden = next.hidden = gallery.length===1;
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  zoom.onclick = () => setZoom(!view.classList.contains('zoom'));
  let start, didSwipe = false, timer;
  view.onclick = e => {
    if (didSwipe) return;
    if (e.target === view) closeAnimated();
    else if (e.target.tagName === 'IMG' && !zoom.disabled) zoom.click();
  };
  $('#close').onclick = closeAnimated;
  box.addEventListener('cancel', e => {
    if (motionEnabled() && !closing) {
      e.preventDefault();
      closeAnimated();
    }
  });
  box.onclose = () => { clearTimeout(timer); box.remove(); source.focus({preventScroll:true}); };
  box.onkeydown = e => {
    if (!view.classList.contains('zoom') && gallery.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key))
      { e.preventDefault(); move(e.key==='ArrowLeft'?-1:1); }
  };
  view.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !view.classList.contains('zoom') ? e.touches[0] : null;
  }, {passive:true});
  view.addEventListener('touchcancel', () => { start = null; });
  view.addEventListener('touchend', e => {
    if (!start) return;
    const origin = start;
    start = null;
    if (!e.changedTouches.length || gallery.length < 2 || view.classList.contains('zoom')) return;
    const dx = e.changedTouches[0].clientX - origin.clientX;
    const dy = e.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > Math.max(55, Math.abs(dy)*2)) {
      didSwipe = true;
      clearTimeout(timer);
      timer = setTimeout(() => { didSwipe = false; }, 400);
      move(dx>0 ? -1 : 1);
    }
  }, {passive:true});
  box.showModal();
  move(0, true);
  requestAnimationFrame(() => box.classList.add('is-open'));
}

async function copy(value) {
  const isURL = value==='url';
  const text = isURL ? location.href : value;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    input.style = 'position:fixed;left:-9999px';
    document.body.append(input);
    input.select();
    let ok;
    try { ok = document.execCommand('copy'); } catch { ok = false; } finally { input.remove(); }
    if (!ok) return window.prompt('Salin teks ini',text);
  }
  $('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role','status');
  toast.textContent = (isURL ? 'Tautan' : 'Email') + ' disalin';
  document.body.append(toast);
  requestAnimationFrame(() => toast.classList.add('is-shown'));
  setTimeout(() => {
    toast.classList.remove('is-shown');
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 240);
  }, 2200);
}

document.addEventListener('click', e=>{
  const btn = e.target.closest('button');
  if (btn?.hasAttribute('data-show')) openGallery(Number(btn.dataset.show), btn);
  if (btn?.dataset.copy) copy(btn.dataset.copy);
});
document.addEventListener('error',e=>{
  if (e.target.tagName==='IMG') {
    const fallback = document.createElement('span');
    fallback.className = 'fallback';
    const caption = e.target.dataset.fallback || e.target.alt;
    fallback.textContent = 'Gambar tidak tersedia' + (caption ? ' · ' + caption : '');
    const view = e.target.closest('.viewport');
    if (view) {
      view.classList.remove('zoom');
      $('#zoom').disabled = true;
      $('#zoom').textContent = 'Perbesar +';
    }
    e.target.replaceWith(fallback);
  }
},true);

function missing() {
  const robots = document.querySelector('meta[name="robots"]') || document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.append(robots);
  document.title = 'Halaman tidak ditemukan — Ade Ridwanul Hamdi';
  $('#content').innerHTML = `<div class="missing">${img('jalan-404.webp','Mobil klasik di jalan malam',true)}
    <div><h1>404</h1><h2>Halaman tidak ditemukan</h2>
    <a class="primary" href="index.html">${icon('left')} Kembali ke beranda</a></div></div>`;
}
async function loadData(file) {
  const response = await fetch('data/'+file+'.json');
  if (!response.ok) throw Error(file);
  return response.json();
}
async function init() {
  mountPageTransitions();
  if (page==='404') {
    missing();
    setupChoreography(document);
    observeReveals(document, true);
    return;
  }
  if (page==='home') enableMenu();
  try {
    [projects,notes] = await Promise.all(['projects','updates'].map(loadData));
    // Urutkan per tahun. Pertahankan urutan editorial jika ada bulan yang belum diketahui.
    const partialYears = new Set(notes.filter(n=>n.month.length===4).map(n=>n.month));
    notes.sort((a,b)=>{
      const yearA = a.month.slice(0,4), yearB = b.month.slice(0,4);
      return yearB.localeCompare(yearA) || (partialYears.has(yearA) ? 0 : b.month.localeCompare(a.month));
    });
    if (page==='home') home();
    else if (page==='catatan' && !id) archive();
    else {
      const item = (page==='catatan'?notes:projects).find(x=>x.id===id);
      if (!item) {
        missing();
        setupChoreography(document);
        observeReveals(document, true);
        return;
      }
      if (page==='catatan') journal(item);
      else caseStudy(item);
    }
    setupChoreography(document);
    observeReveals(document, true);
    startScrollRuntime();
    setTimeout(() => revealInView(document), 1100);
    const anchor = location.hash.slice(1);
    if (anchor && (!scrollY || performance.getEntriesByType('navigation')[0]?.type==='navigate')) {
      document.getElementById(anchor)?.scrollIntoView({behavior:'instant'});
      requestAnimationFrame(() => revealInView(document));
    }
  } catch(error) {
    console.error(error);
    document.documentElement.classList.remove('js-motion');
    const retry = `<p>Konten belum bisa dimuat. ${location.protocol==='file:'?'Buka folder melalui server lokal sesuai README.':''} <a href="">Coba lagi ↻</a></p>`;
    if (page==='home') $('#projects').innerHTML = $('#updates').innerHTML = retry;
    else $('#content').innerHTML = retry+'<a href="index.html">Kembali ke beranda</a>';
  }
}
init();
