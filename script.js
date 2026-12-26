// All 19 verified images in /images, grouped by facility with tuned object-position crops
const GALLERY_ITEMS = [
  { src: 'images/01_exterior_full_mural.webp', cat: 'exterior', label: 'Brand & Exterior', title: 'Full Exterior & Sports Mural', pos: 'center 46%', alt: 'Exterior of KRYDA Arena and FT 360 Fitness Club with full illustrated sports mural' },
  { src: 'images/02_kryda_3d_wall_logo.webp', cat: 'exterior', label: 'Brand & Exterior', title: 'KRYDA 3D Wall Logo', pos: 'center 42%', alt: 'Red 3D KRYDA wall logo framed by white flowers and green planters' },
  { src: 'images/04_kryda_info_banner.webp', cat: 'exterior', label: 'Brand & Exterior', title: 'Club Amenities Banner', pos: 'center 42%', alt: 'KRYDA Changing the Way You Play amenities banner listing phone number and Instagram' },
  { src: 'images/05_floral_entrance_arch.webp', cat: 'exterior', label: 'Brand & Exterior', title: 'Floral Entrance Arch', pos: 'center 40%', alt: 'Floral welcome entrance arch leading into KRYDA Arena' },
  { src: 'images/06_kryda_red_backdrop_wall.webp', cat: 'exterior', label: 'Brand & Exterior', title: 'Red KRYDA Backdrop Wall', pos: 'center 40%', alt: 'Red KRYDA step-and-repeat backdrop wall with yellow sports side panels' },

  { src: 'images/09_badminton_courts_wide.webp', cat: 'badminton', label: 'Badminton', title: 'Indoor Badminton Courts', pos: 'center 54%', alt: 'Wide view of five indoor green badminton courts with overhead LED lighting' },
  { src: 'images/10_badminton_smash_easel.webp', cat: 'badminton', label: 'Badminton', title: 'Smash Your Way In Easel', pos: 'center 34%', alt: 'Wooden easel displaying KRYDA Smash Your Way In shuttlecock sign' },

  { src: 'images/07_pickleball_court_hero.webp', cat: 'pickleball', label: 'Pickleball', title: 'Outdoor Pickleball Court', pos: 'center 62%', alt: 'Outdoor terracotta and cream pickleball court under a blue sky with clouds' },
  { src: 'images/08_pickleball_court_net.webp', cat: 'pickleball', label: 'Pickleball', title: 'Pickleball Net & Lines', pos: 'center 58%', alt: 'Low-angle shot of the pickleball net and white boundary lines' },

  { src: 'images/03_ft360_fitness_club_sign.webp', cat: 'gym', label: 'Gym (FT 360)', title: 'FT 360 Fitness Club Facade', pos: 'center 36%', alt: 'FT 360 Fitness Club exterior signage and clean glass facade' },
  { src: 'images/11_gym_reps_poster.webp', cat: 'gym', label: 'Gym (FT 360)', title: 'Start Counting The Reps Poster', pos: 'center 38%', alt: 'KRYDA gym promotional poster with dumbbell and kettlebell graphics' },

  { src: 'images/12_snooker_table_hero.webp', cat: 'snooker', label: 'Snooker & Pool', title: 'Snooker Table & Backlit Rack', pos: 'center 52%', alt: 'Emerald-green snooker table under pendant lamps with glowing cue rack behind' },
  { src: 'images/13_snooker_hall_wide.webp', cat: 'snooker', label: 'Snooker & Pool', title: 'Snooker Hall Wide View', pos: 'center 48%', alt: 'Wide view of the snooker hall with multiple green billiard tables' },
  { src: 'images/14_snooker_cue_rack.webp', cat: 'snooker', label: 'Snooker & Pool', title: 'LED-Backlit Cue & Ball Rack', pos: 'center 46%', alt: 'Warm LED-backlit rounded arch display holding snooker cues and billiard balls' },

  { src: 'images/15_gaming_ps5_controllers.webp', cat: 'gaming', label: 'Gaming Zone', title: 'PS5 & DualSense Controllers', pos: 'center 54%', alt: 'PlayStation 5 console with two white DualSense controllers' },
  { src: 'images/16_gaming_led_wall.webp', cat: 'gaming', label: 'Gaming Zone', title: 'RGB LED Gaming Wall', pos: 'center 52%', alt: 'Moody gaming wall with rainbow RGB LED backlighting and dual monitors' },
  { src: 'images/17_gaming_lounge_seating.webp', cat: 'gaming', label: 'Gaming Zone', title: 'PlayStation Lounge Seating', pos: 'center 44%', alt: 'Gaming lounge sofa beneath PlayStation symbol plaques and AC unit' },

  { src: 'images/18_cafe_mural_lounge.webp', cat: 'cafe', label: 'Café & Lounge', title: 'Mural & Café Seating', pos: 'center 22%', alt: 'Café lounge seating area with wooden rattan chairs and illustrated mural wall' },
  { src: 'images/19_framed_gallery_wall.webp', cat: 'cafe', label: 'Café & Lounge', title: 'Framed Photo Gallery Wall', pos: 'center 42%', alt: 'Clean gallery wall displaying fourteen framed vintage photographs' },
];

// Update year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Mobile menu drawer
const navToggle = document.querySelector('.nav-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
function setDrawer(open) {
  if (!navToggle || !mobileDrawer) return;
  navToggle.setAttribute('aria-expanded', String(open));
  mobileDrawer.hidden = !open;
}
if (navToggle && mobileDrawer) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });
  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setDrawer(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) setDrawer(false);
  });
}

// Pre-select interest in enquiry form from CTA buttons
document.querySelectorAll('[data-interest]').forEach(el => {
  el.addEventListener('click', () => {
    const select = document.getElementById('f-interest');
    const val = el.getAttribute('data-interest');
    if (select && val) {
      const opt = Array.from(select.options).find(o => o.value === val);
      if (opt) select.value = val;
    }
  });
});

// Gallery rendering & filtering
const galleryGrid = document.getElementById('gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
let currentList = GALLERY_ITEMS;
let activeIndex = 0;
let lastFocused = null;

function renderGallery(filter = 'all') {
  currentList = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(item => item.cat === filter);
  if (!galleryGrid) return;
  galleryGrid.innerHTML = '';
  currentList.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-item';
    btn.setAttribute('aria-label', `Open photo: ${item.title} (${item.label})`);
    btn.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" loading="lazy" style="object-position: ${item.pos};" />
      <span class="gallery-cap">
        <small>${item.label}</small>
        ${item.title}
      </span>
    `;
    btn.addEventListener('click', () => openLightbox(idx, btn));
    galleryGrid.appendChild(btn);
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderGallery(btn.dataset.filter || 'all');
  });
});

renderGallery('all');

// Full-screen lightbox viewer
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbCount = document.getElementById('lb-count');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

function updateLightbox() {
  const item = currentList[activeIndex];
  if (!item || !lbImg || !lbTitle || !lbCount) return;
  lbImg.src = item.src;
  lbImg.alt = item.alt;
  lbTitle.textContent = `${item.title} — ${item.label}`;
  lbCount.textContent = `${activeIndex + 1} / ${currentList.length}`;
}

function openLightbox(idx, trigger) {
  if (!lightbox) return;
  lastFocused = trigger || document.activeElement;
  activeIndex = idx;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = lightbox.querySelector('.lightbox-close');
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

function stepLightbox(dir) {
  if (!currentList.length) return;
  activeIndex = (activeIndex + dir + currentList.length) % currentList.length;
  updateLightbox();
}

if (lightbox) {
  lightbox.querySelectorAll('[data-close-lightbox]').forEach(el => el.addEventListener('click', closeLightbox));
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

// Gentle fade-in reveals (respects prefers-reduced-motion)
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');
if (prefersReduced || !('IntersectionObserver' in window)) {
  revealEls.forEach(el => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => io.observe(el));
}

// Enquiry form -> WhatsApp link builder
const WA_NUMBER = '918219220221'; // Verified on KRYDA Arena on-site banner (+91 8219 220 221)
const form = document.getElementById('whatsapp-form');
const dateInput = document.getElementById('f-date');
if (dateInput) {
  const today = new Date();
  const iso = today.toISOString().split('T')[0];
  dateInput.min = iso;
  if (!dateInput.value) dateInput.value = iso;
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nameEl = document.getElementById('f-name');
    const phoneEl = document.getElementById('f-phone');
    const interestEl = document.getElementById('f-interest');
    const feedback = document.getElementById('form-feedback');

    const errName = document.getElementById('err-name');
    const errPhone = document.getElementById('err-phone');
    const errDate = document.getElementById('err-date');
    errName.textContent = '';
    errPhone.textContent = '';
    errDate.textContent = '';
    feedback.textContent = '';

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const interest = interestEl.value;
    const date = dateInput.value;

    let valid = true;
    if (name.length < 2) { errName.textContent = 'Please enter your name.'; valid = false; }
    if (phone.replace(/\D/g, '').length < 8) { errPhone.textContent = 'Please enter a valid phone number.'; valid = false; }
    if (!date) { errDate.textContent = 'Please select a preferred date.'; valid = false; }
    if (!valid) return;

    const msg = [
      'Hi KRYDA Arena & FT 360 Fitness Club,',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Interest: ${interest}`,
      `Preferred Date: ${date}`,
      'Please share availability and details.'
    ].join('\n');

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    feedback.innerHTML = `Opening WhatsApp with your details — <a class="inline-link" href="${url}" target="_blank" rel="noopener noreferrer">click here if it did not open</a>.`;
  });
}
