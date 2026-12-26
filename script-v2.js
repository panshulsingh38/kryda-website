// ============================================================================
// GAMEBILLER BOOKING LINKS
// Paste your public GameBiller URL(s) below.
// Any slot left empty ('') automatically hides "Book Now" and keeps WhatsApp "Enquire" only.
// ============================================================================
const GAMEBILLER_LINKS = {
  header: '',     // Main booking portal URL for the header "Book Now" button
  badminton: '',  // Badminton booking URL (or leave '' for WhatsApp only)
  pickleball: '', // Pickleball booking URL (or leave '' for WhatsApp only)
  snooker: '',    // Snooker booking URL (or leave '' for WhatsApp only)
  gaming: '',     // Gaming booking URL (or leave '' for WhatsApp only)
  gym: '',        // Gym booking URL (or leave '' for WhatsApp only)
  skating: '',    // Skating booking URL (or leave '' for WhatsApp only)
};

function applyBookingLinks() {
  document.querySelectorAll('[data-book-slot]').forEach(el => {
    const slot = el.getAttribute('data-book-slot');
    const url = (GAMEBILLER_LINKS[slot] || '').trim();
    if (/^https?:\/\//i.test(url)) {
      el.href = url;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
}
applyBookingLinks();

// ============================================================================
// GOOGLE SHEETS LIVE CONFIG (Public non-private data ONLY)
// Paste the published CSV link for each tab (File -> Share -> Publish to web -> CSV).
// Leave blank or if a sheet fails to load, the built-in backup data stays visible.
// ============================================================================
const SHEET_URLS = {
  prices: '',   // e.g. 'https://docs.google.com/spreadsheets/d/e/.../pub?gid=0&single=true&output=csv'
  offers: '',   // e.g. 'https://docs.google.com/spreadsheets/d/e/.../pub?gid=1&single=true&output=csv'
  coaching: '', // e.g. 'https://docs.google.com/spreadsheets/d/e/.../pub?gid=2&single=true&output=csv'
};

// Built-in backup offers (matches sheet-templates/offers.csv)
const BACKUP_OFFERS = [
  {
    title: 'Happy Hours: Play 2 hrs get 1 free',
    description: 'Mon–Fri, 11 AM–4 PM',
    applies_to: 'Badminton, Pickleball, PS5, Semi-English & French snooker',
    start_date: '2026-01-01',
    end_date: '',
    active: 'yes',
  },
  {
    title: 'Launch offers on court slots & packs',
    description: 'Badminton from ₹350/hr · Pickleball from ₹400/hr',
    applies_to: 'Badminton & Pickleball',
    start_date: '2026-01-01',
    end_date: '',
    active: 'yes',
  },
  {
    title: 'Skating batch early spots',
    description: 'First 5 at ₹2,000 · Next 10 at ₹2,200 (regular ₹2,500)',
    applies_to: 'Skating (5–6 PM)',
    start_date: '2026-01-01',
    end_date: '',
    active: 'yes',
  },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// RFC-4180 CSV parser (handles quoted commas, newlines, BOM)
function parseCSV(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && clean[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some(cell => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some(cell => cell !== '')) rows.push(row);
  if (rows.length < 2) return [];

  const headers = rows[0].map(h => h.toLowerCase().trim().replace(/\s+/g, '_'));
  return rows.slice(1).map(cols => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = (cols[idx] ?? '').trim(); });
    return obj;
  });
}

function isRowActive(val) {
  if (!val) return true;
  return !['no', 'false', '0', 'off', 'hidden'].includes(String(val).trim().toLowerCase());
}

function localTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidIsoDate(s) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s || '');
}

function formatShortDate(iso) {
  if (!isValidIsoDate(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function isOfferLive(offer, todayIso) {
  if (!isRowActive(offer.active)) return false;
  if (!offer.title) return false;
  if (isValidIsoDate(offer.start_date) && todayIso < offer.start_date) return false;
  if (isValidIsoDate(offer.end_date) && todayIso > offer.end_date) return false;
  return true;
}

function formatRupee(val) {
  const s = String(val ?? '').trim();
  if (!s) return '';
  const digits = s.replace(/[₹,\s]/g, '');
  if (/^\d+$/.test(digits)) return `₹${Number(digits).toLocaleString('en-IN')}`;
  return s.startsWith('₹') ? s : `₹${s}`;
}

function renderPriceValue(regular, offer, badge, isGym) {
  const reg = formatRupee(regular);
  const off = formatRupee(offer);
  const hasStrike = reg && off && reg !== off;
  const strongCls = isGym && String(regular || '').toLowerCase().includes('annual') ? ' class="gym-accent"' : '';
  let out = '';
  if (hasStrike) out += `<del>${escapeHtml(reg)}</del> `;
  if (off) out += `<strong${strongCls}>${escapeHtml(off)}</strong>`;
  else if (reg) out += `<strong>${escapeHtml(reg)}</strong>`;
  if (badge) out += ` <em class="launch-tag">${escapeHtml(badge)}</em>`;
  return out;
}

function renderOffersStrip(offers) {
  const section = document.getElementById('whats-on');
  const container = document.getElementById('offers-list');
  if (!section || !container) return;

  const today = localTodayIso();
  const live = offers.filter(o => isOfferLive(o, today));
  if (!live.length) {
    section.hidden = true;
    container.innerHTML = '';
    return;
  }

  section.hidden = false;
  container.innerHTML = live.map(o => {
    const endText = isValidIsoDate(o.end_date) ? `<span class="offer-end">Ends ${escapeHtml(formatShortDate(o.end_date))}</span>` : '';
    const applies = o.applies_to ? `<span>${escapeHtml(o.applies_to)}</span>` : '';
    return `
      <article class="offer-card">
        <h3 class="offer-title">${escapeHtml(o.title)}</h3>
        ${o.description ? `<p class="offer-desc">${escapeHtml(o.description)}</p>` : ''}
        ${(applies || endText) ? `<div class="offer-meta">${applies}${endText}</div>` : ''}
      </article>
    `;
  }).join('');
}

function renderPricesFromRows(rows) {
  const activeRows = rows.filter(r => isRowActive(r.active) && r.category && r.item);
  if (!activeRows.length) return;

  const byCat = {};
  activeRows.forEach(r => {
    const cat = r.category.toLowerCase().trim();
    const grp = r.group || 'Rates';
    byCat[cat] = byCat[cat] || {};
    byCat[cat][grp] = byCat[cat][grp] || [];
    byCat[cat][grp].push(r);
  });

  ['badminton', 'pickleball', 'snooker', 'gaming', 'gym'].forEach(cat => {
    const panel = document.getElementById(`panel-${cat}`);
    if (!panel || !byCat[cat]) return;
    const colsEl = panel.querySelector('.price-columns');
    if (!colsEl) return;

    const isGym = cat === 'gym';
    const headingCls = isGym ? ' class="gym-accent"' : '';
    const groupsHtml = Object.entries(byCat[cat]).map(([groupName, items]) => `
      <div class="price-group">
        <h3${headingCls}>${escapeHtml(groupName)}</h3>
        <ul class="price-list">
          ${items.map(it => {
            const noteHtml = it.note ? ` <small>${escapeHtml(it.note)}</small>` : '';
            const priceHtml = renderPriceValue(it.regular_price, it.offer_price, it.badge, false);
            return `<li><span>${escapeHtml(it.item)}${noteHtml}</span><span class="price-val">${priceHtml}</span></li>`;
          }).join('')}
        </ul>
      </div>
    `).join('');

    if (isGym) {
      colsEl.innerHTML = `${groupsHtml}
        <div class="price-group">
          <h3 class="gym-accent">Included Access</h3>
          <ul class="feature-grid">
            <li>Strength</li>
            <li>Cardio</li>
            <li>Yoga</li>
            <li>Group classes</li>
            <li>Showers</li>
            <li>Changing rooms</li>
          </ul>
        </div>`;
    } else {
      colsEl.innerHTML = groupsHtml;
    }
  });
}

function renderCoachingFromRows(rows) {
  const activeRows = rows.filter(r => isRowActive(r.active) && r.section && r.item);
  if (!activeRows.length) return;

  const bySec = {};
  activeRows.forEach(r => {
    const sec = r.section.toLowerCase().trim();
    bySec[sec] = bySec[sec] || { meta: r, items: [] };
    bySec[sec].items.push(r);
  });

  const panel = document.getElementById('panel-coaching');
  if (panel) {
    const colsEl = panel.querySelector('.price-columns');
    if (colsEl) {
      colsEl.innerHTML = Object.entries(bySec).map(([sec, data]) => {
        const label = sec === 'badminton' ? 'Badminton Coaching' : sec === 'skating' ? 'Skating' : sec;
        const headText = data.meta.coach_name ? `${label} · ${data.meta.coach_name}` : label;
        const subMeta = [data.meta.credentials, data.meta.schedule].filter(Boolean).join(' · ');
        return `
          <div class="price-group">
            <h3>${escapeHtml(headText)}</h3>
            ${subMeta ? `<p class="price-note">${escapeHtml(subMeta)}</p>` : ''}
            <ul class="price-list">
              ${data.items.map(it => {
                const noteHtml = it.note ? ` <small>${escapeHtml(it.note)}</small>` : '';
                return `<li><span>${escapeHtml(it.item)}${noteHtml}</span><span class="price-val">${renderPriceValue(it.regular_price, it.offer_price, it.badge, false)}</span></li>`;
              }).join('')}
            </ul>
          </div>
        `;
      }).join('');
    }
  }
}

async function fetchSheetCSV(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}_=${Date.now()}`, { signal: ctrl.signal, cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (/^\s*<!doctype html/i.test(text) || /^\s*<html/i.test(text)) {
      throw new Error('Expected CSV, received HTML (publish the tab as CSV).');
    }
    return parseCSV(text);
  } finally {
    clearTimeout(timer);
  }
}

async function hydrateFromSheets() {
  // Always paint backup offers immediately (zero flash, auto-hides expired offers)
  renderOffersStrip(BACKUP_OFFERS);

  if (SHEET_URLS.offers) {
    try {
      const rows = await fetchSheetCSV(SHEET_URLS.offers);
      if (rows.length && 'title' in rows[0]) renderOffersStrip(rows);
    } catch (err) {
      console.info('[KRYDA] Using backup offers:', err.message);
    }
  }
  if (SHEET_URLS.prices) {
    try {
      const rows = await fetchSheetCSV(SHEET_URLS.prices);
      if (rows.length && 'category' in rows[0] && 'item' in rows[0]) renderPricesFromRows(rows);
    } catch (err) {
      console.info('[KRYDA] Using backup prices:', err.message);
    }
  }
  if (SHEET_URLS.coaching) {
    try {
      const rows = await fetchSheetCSV(SHEET_URLS.coaching);
      if (rows.length && 'section' in rows[0] && 'item' in rows[0]) renderCoachingFromRows(rows);
    } catch (err) {
      console.info('[KRYDA] Using backup coaching:', err.message);
    }
  }
}

hydrateFromSheets();

// 16 real venue photos ONLY (poster/banner artwork excluded: 04_kryda_info_banner, 10_badminton_smash_easel, 11_gym_reps_poster)
const PHOTOS = [
  { src: 'images/01_exterior_full_mural.webp', cat: 'outside', label: 'Outside', title: 'Building & sports mural', pos: 'center 48%', alt: 'Front building of KRYDA Arena and FT360 Fitness Club with the painted sports mural' },
  { src: 'images/02_kryda_3d_wall_logo.webp', cat: 'outside', label: 'Outside', title: 'KRYDA wall sign', pos: 'center 42%', alt: 'Red 3D KRYDA wall sign outside the entrance' },
  { src: 'images/05_floral_entrance_arch.webp', cat: 'outside', label: 'Outside', title: 'Entrance walkway', pos: 'center 40%', alt: 'Floral entrance arch leading into KRYDA Arena' },
  { src: 'images/06_kryda_red_backdrop_wall.webp', cat: 'outside', label: 'Outside', title: 'Red photo wall', pos: 'center 40%', alt: 'Red KRYDA photo wall inside the courtyard' },

  { src: 'images/09_badminton_courts_wide.webp', cat: 'badminton', label: 'Badminton', title: 'Indoor badminton courts', pos: 'center 54%', alt: 'Five indoor green badminton courts lit by overhead lights' },

  { src: 'images/07_pickleball_court_hero.webp', cat: 'pickleball', label: 'Pickleball', title: 'Outdoor court', pos: 'center 62%', alt: 'Outdoor terracotta and cream pickleball court under a blue sky' },
  { src: 'images/08_pickleball_court_net.webp', cat: 'pickleball', label: 'Pickleball', title: 'Court net & lines', pos: 'center 56%', alt: 'Low view down the pickleball net and crisp white lines' },

  { src: 'images/12_snooker_table_hero.webp', cat: 'snooker', label: 'Snooker', title: 'Table & cue rack', pos: 'center 52%', alt: 'Green snooker table with racked balls beneath pendant lamps' },
  { src: 'images/13_snooker_hall_wide.webp', cat: 'snooker', label: 'Snooker', title: 'Snooker room', pos: 'center 48%', alt: 'Wide look across the snooker room with multiple green tables' },
  { src: 'images/14_snooker_cue_rack.webp', cat: 'snooker', label: 'Snooker', title: 'Cue & ball display', pos: 'center 46%', alt: 'Backlit wooden wall rack holding snooker cues and balls' },

  { src: 'images/15_gaming_ps5_controllers.webp', cat: 'gaming', label: 'Gaming', title: 'PS5 & DualSense', pos: 'center 54%', alt: 'PlayStation 5 console with two white DualSense controllers' },
  { src: 'images/16_gaming_led_wall.webp', cat: 'gaming', label: 'Gaming', title: 'Dual-screen gaming wall', pos: 'center 50%', alt: 'Dark gaming wall with RGB lights and dual screens' },
  { src: 'images/17_gaming_lounge_seating.webp', cat: 'gaming', label: 'Gaming', title: 'Lounge sofa', pos: 'center 72%', alt: 'Dark sofa under PlayStation button wall plaques and air conditioning' },

  { src: 'images/03_ft360_fitness_club_sign.webp', cat: 'gym', label: 'Gym', title: 'FT360 storefront', pos: 'center 36%', alt: 'FT360 Fitness Club entrance storefront and sign' },

  { src: 'images/18_cafe_mural_lounge.webp', cat: 'cafe', label: 'Café', title: 'Mural & seating', pos: 'center 20%', alt: 'Café seating area with rattan chairs and painted wall mural' },
  { src: 'images/19_framed_gallery_wall.webp', cat: 'cafe', label: 'Café', title: 'Framed photo wall', pos: 'center 42%', alt: 'White wall with framed vintage photographs' },
];

const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = String(new Date().getFullYear());

const waFab = document.getElementById('wa-fab');

// Collapsible mobile menu
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  if (waFab) waFab.hidden = open;
}
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false);
  });
}

// Pricing Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
function activateTab(tabId) {
  const target = document.getElementById(tabId);
  if (!target) return;
  tabBtns.forEach(btn => {
    const active = btn.id === tabId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  tabPanels.forEach(panel => {
    panel.hidden = panel.getAttribute('aria-labelledby') !== tabId;
  });
}
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.id));
  btn.addEventListener('keydown', e => {
    const list = Array.from(tabBtns);
    const i = list.indexOf(btn);
    if (e.key === 'ArrowRight') {
      const next = list[(i + 1) % list.length];
      activateTab(next.id);
      next.focus();
    }
    if (e.key === 'ArrowLeft') {
      const prev = list[(i - 1 + list.length) % list.length];
      activateTab(prev.id);
      prev.focus();
    }
  });
});

// Jump links that open a specific pricing tab
document.querySelectorAll('[data-open-tab]').forEach(el => {
  el.addEventListener('click', () => {
    const tabId = el.getAttribute('data-open-tab');
    if (tabId) activateTab(tabId);
  });
});

// Pre-select interest from CTA buttons
document.querySelectorAll('[data-interest]').forEach(el => {
  el.addEventListener('click', () => {
    const sel = document.getElementById('v-interest');
    const val = el.getAttribute('data-interest');
    if (sel && val && Array.from(sel.options).some(o => o.value === val)) {
      sel.value = val;
    }
  });
});

// Gallery rendering & filter tabs
const grid = document.getElementById('gallery-grid');
const pills = document.querySelectorAll('.pill');
let visiblePhotos = PHOTOS;
let currentIdx = 0;
let lastTrigger = null;

function renderPhotos(filter = 'all') {
  visiblePhotos = filter === 'all' ? PHOTOS : PHOTOS.filter(p => p.cat === filter);
  if (!grid) return;
  grid.innerHTML = '';
  visiblePhotos.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'g-item';
    btn.setAttribute('aria-label', `View photo: ${p.title} (${p.label})`);
    btn.innerHTML = `
      <img src="${p.src}" alt="${p.alt}" loading="lazy" style="object-position: ${p.pos};" />
      <span class="g-cap"><small>${p.label}</small>${p.title}</span>
    `;
    btn.addEventListener('click', () => openLightbox(i, btn));
    grid.appendChild(btn);
  });
}

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => {
      p.classList.remove('active');
      p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');
    renderPhotos(pill.dataset.filter || 'all');
  });
});
renderPhotos('all');

// Full-screen lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbCount = document.getElementById('lb-count');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

function showSlide() {
  const p = visiblePhotos[currentIdx];
  if (!p || !lbImg || !lbTitle || !lbCount) return;
  lbImg.src = p.src;
  lbImg.alt = p.alt;
  lbTitle.textContent = `${p.title} (${p.label})`;
  lbCount.textContent = `${currentIdx + 1} / ${visiblePhotos.length}`;
}

function openLightbox(index, trigger) {
  if (!lb) return;
  lastTrigger = trigger || document.activeElement;
  currentIdx = index;
  showSlide();
  lb.hidden = false;
  if (waFab) waFab.hidden = true;
  document.body.style.overflow = 'hidden';
  const closeBtn = lb.querySelector('.lb-close');
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  if (!lb || lb.hidden) return;
  lb.hidden = true;
  if (waFab) waFab.hidden = false;
  document.body.style.overflow = '';
  if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
}

function moveSlide(step) {
  if (!visiblePhotos.length) return;
  currentIdx = (currentIdx + step + visiblePhotos.length) % visiblePhotos.length;
  showSlide();
}

if (lb) {
  lb.querySelectorAll('[data-close-lb]').forEach(el => el.addEventListener('click', closeLightbox));
  if (lbPrev) lbPrev.addEventListener('click', () => moveSlide(-1));
  if (lbNext) lbNext.addEventListener('click', () => moveSlide(1));

  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') moveSlide(-1);
    if (e.key === 'ArrowRight') moveSlide(1);
  });

  let touchX = 0;
  lb.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) moveSlide(dx < 0 ? 1 : -1);
  }, { passive: true });
}

// WhatsApp Enquiry Form
const WA_NUMBER = '918219220221';
const waForm = document.getElementById('wa-form');
const dateEl = document.getElementById('v-date');
if (dateEl) {
  const iso = new Date().toISOString().split('T')[0];
  dateEl.min = iso;
  if (!dateEl.value) dateEl.value = iso;
}

if (waForm) {
  waForm.addEventListener('submit', e => {
    e.preventDefault();
    const nameInput = document.getElementById('v-name');
    const phoneInput = document.getElementById('v-phone');
    const interestInput = document.getElementById('v-interest');
    const msgBox = document.getElementById('form-msg');

    const eName = document.getElementById('err-name');
    const ePhone = document.getElementById('err-phone');
    const eDate = document.getElementById('err-date');
    eName.textContent = '';
    ePhone.textContent = '';
    eDate.textContent = '';
    msgBox.textContent = '';

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const interest = interestInput.value;
    const date = dateEl.value;

    let ok = true;
    if (name.length < 2) { eName.textContent = 'Please add your name.'; ok = false; }
    if (phone.replace(/\D/g, '').length < 8) { ePhone.textContent = 'Please enter a valid phone number.'; ok = false; }
    if (!date) { eDate.textContent = 'Pick a day that works for you.'; ok = false; }
    if (!ok) return;

    const text = [
      'Hi KRYDA Arena,',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Interested in: ${interest}`,
      `Preferred day: ${date}`,
      'Please share availability and details.'
    ].join('\n');

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    msgBox.innerHTML = `Opening WhatsApp — <a class="inline-link" href="${waUrl}" target="_blank" rel="noopener noreferrer">tap here if it didn't open</a>.`;
  });
}
