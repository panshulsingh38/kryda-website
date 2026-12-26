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
