/*
  Kahani Cafe — Interactive, Animated & Ambient JavaScript Engine
*/

const SITE = {
  name: 'Kahani Cafe',
  phoneDisplay: '+91 70323 28282',
  phoneLink: '+917032328282',
  address: {
    lines: ['Plot No. 13, Nagarjuna Nagar Colony', 'near Sai Harsa Residency, Aaditya Nagar', 'L.B. Nagar / Mansoorabad, Hyderabad', 'Telangana 500068, India'],
    locality: 'Hyderabad', region: 'Telangana', postalCode: '500068', country: 'IN'
  },
  locationLabel: 'L.B. Nagar, Hyderabad',
  locationDetail: 'Aaditya Nagar · Mansoorabad',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Kahani+Cafe%2C+Plot+No.+13%2C+Nagarjuna+Nagar+Colony%2C+Hyderabad',
  hours: { day: 'Open daily', time: '8:00 AM – 11:00 PM', opens: '08:00', closes: '23:00' },
  instagram: 'https://www.instagram.com/kahanicafehyd/',
  facebook: 'https://www.facebook.com/Kahanicafehyd',
  rating: '4.7',
  reviewCount: 1106
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Shared Dynamic Business Values & Schema Data
$$('[data-phone-link]').forEach(link => { link.href = `tel:${SITE.phoneLink}`; });
$$('[data-phone-display]').forEach(element => { element.textContent = SITE.phoneDisplay; });
$$('[data-address]').forEach(element => { element.innerHTML = SITE.address.lines.join('<br />'); });
$$('[data-hours-day]').forEach(element => { element.textContent = SITE.hours.day; });
$$('[data-hours-time]').forEach(element => { element.textContent = SITE.hours.time; });
$$('[data-hours-full]').forEach(element => { element.textContent = `${SITE.hours.day}, ${SITE.hours.time}`; });
$$('[data-location-label]').forEach(element => { element.textContent = SITE.locationLabel; });
$$('[data-location-detail]').forEach(element => { element.textContent = SITE.locationDetail; });
$$('[data-directions-link]').forEach(link => link.href = SITE.directionsUrl);
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 1. CANVAS FLOATING STEAM & EMBER PARTICLES
function initSteamCanvas() {
  const canvas = $('#steam-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 25), 55);

  class SteamParticle {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20;
      this.size = Math.random() * 14 + 6;
      this.speedY = Math.random() * 0.4 + 0.15;
      this.speedX = Math.sin(Math.random() * Math.PI * 2) * 0.3;
      this.opacity = Math.random() * 0.25 + 0.05;
      this.color = Math.random() > 0.4 ? 'rgba(245, 230, 211, ' : 'rgba(232, 154, 62, ';
    }
    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.4 + this.speedX;
      if (this.y < -30) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.opacity + ')';
      ctx.filter = 'blur(6px)';
      ctx.fill();
      ctx.filter = 'none';
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new SteamParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// 2. WEB AUDIO AMBIENT CAFÉ SOUND SYNTHESIZER
let audioCtx = null;
let ambientOsc = null;
let isAudioPlaying = false;

function toggleAmbientAudio() {
  const btn = $('#ambient-audio-btn');
  const txt = $('#audio-btn-text');
  
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (!isAudioPlaying) {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 0.11;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, audioCtx.currentTime);

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    whiteNoise.start();
    ambientOsc = { source: whiteNoise, gain: gainNode };

    isAudioPlaying = true;
    if (btn) btn.classList.add('active');
    if (txt) txt.textContent = 'Café Sound On 🎵';
  } else {
    if (ambientOsc && ambientOsc.source) {
      ambientOsc.source.stop();
    }
    isAudioPlaying = false;
    if (btn) btn.classList.remove('active');
    if (txt) txt.textContent = 'Café Ambience';
  }
}

const audioBtn = $('#ambient-audio-btn');
if (audioBtn) {
  audioBtn.addEventListener('click', toggleAmbientAudio);
}

// 3. CRAFT YOUR KAHANI CUP (INTERACTIVE DRINK BUILDER)
const customizerState = {
  base: { name: 'Espresso Brew', color: '#3A1F0D', price: 120 },
  milk: { name: 'Whole Cream', opacity: '0.8', price: 20 },
  syrup: { name: 'Caramelized Biscoff', color: '#D9822B', price: 39 },
  topping: { name: 'Marshmallows & Cinnamon', icon: '☁️', price: 25 }
};

function updateCupVisual() {
  const baseVis = $('#cup-base-visual');
  const milkVis = $('#cup-milk-visual');
  const syrupVis = $('#cup-syrup-visual');
  const toppingVis = $('#cup-topping-visual');
  const titleEl = $('#cup-summary-title');
  const priceEl = $('#cup-price-tag');

  if (baseVis) baseVis.style.background = customizerState.base.color;
  if (milkVis) milkVis.style.opacity = customizerState.milk.opacity;
  if (syrupVis) syrupVis.style.background = customizerState.syrup.color;
  if (toppingVis) toppingVis.textContent = customizerState.topping.icon;

  const total = customizerState.base.price + customizerState.milk.price + customizerState.syrup.price + customizerState.topping.price;
  if (priceEl) priceEl.textContent = `₹${total}`;
  if (titleEl) titleEl.textContent = `${customizerState.syrup.name.split(' ')[0]} ${customizerState.base.name}`;
}

$$('.opt-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.type;
    const parent = btn.parentElement;
    $$('.opt-btn', parent).forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    if (type === 'base') {
      customizerState.base = { name: btn.dataset.name, color: btn.dataset.color, price: Number(btn.dataset.price) };
    } else if (type === 'milk') {
      customizerState.milk = { name: btn.dataset.name, opacity: btn.dataset.opacity, price: Number(btn.dataset.price) };
    } else if (type === 'syrup') {
      customizerState.syrup = { name: btn.dataset.name, color: btn.dataset.color, price: Number(btn.dataset.price) };
    } else if (type === 'topping') {
      customizerState.topping = { name: btn.dataset.name, icon: btn.dataset.icon, price: Number(btn.dataset.price) };
    }
    updateCupVisual();
  });
});

const orderCupBtn = $('#order-custom-cup-btn');
if (orderCupBtn) {
  orderCupBtn.addEventListener('click', () => {
    const msgEl = $('#message');
    const recipe = `Custom Kahani Brew Request: ${customizerState.base.name} with ${customizerState.milk.name}, ${customizerState.syrup.name} syrup & ${customizerState.topping.name} topping.`;
    if (msgEl) msgEl.value = recipe;
    const contactSec = $('#contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameField = $('#name');
      if (nameField) nameField.focus();
    }, 600);
  });
}

// 4. SIGNATURE MENU FILTER & SEARCH
const menuTabs = $$('.menu-tab');
const menuSearch = $('#menu-search-input');
const menuCards = $$('.menu-card');

function filterMenu() {
  const activeTab = $('.menu-tab.active');
  const cat = activeTab ? activeTab.dataset.category : 'all';
  const query = menuSearch ? menuSearch.value.toLowerCase().trim() : '';

  menuCards.forEach(card => {
    const cardCat = card.dataset.category;
    const text = card.textContent.toLowerCase();
    const matchCat = cat === 'all' || cardCat === cat;
    const matchQuery = !query || text.includes(query);

    if (matchCat && matchQuery) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    filterMenu();
  });
});

if (menuSearch) {
  menuSearch.addEventListener('input', filterMenu);
}

// 5. INTERACTIVE TABLE RESERVATION PICKER
$$('.table-node').forEach(node => {
  node.addEventListener('click', () => {
    $$('.table-node').forEach(n => n.classList.remove('selected'));
    node.classList.add('selected');

    const table = node.dataset.table;
    const capacity = node.dataset.capacity;
    const partySelect = $('#party');
    const msgField = $('#message');

    if (partySelect) {
      const options = [...partySelect.options];
      const match = options.find(o => o.text.includes(capacity.split(' ')[0]));
      if (match) partySelect.value = match.value;
    }
    if (msgField && (!msgField.value || msgField.value.includes('Table request:'))) {
      msgField.value = `Table request: Pre-booked ${table} (${capacity}).`;
    }
    const contactSec = $('#contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
  });
});

// 6. SCROLL REVEAL & HEADER STICKY
const header = $('.site-header');
window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
}, { passive: true });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
$$('.reveal').forEach(el => revealObserver.observe(el));

// 7. LIGHTBOX INTERACTIVITY
const gallery = $$('.gallery-item img').map(img => ({ src: img.currentSrc || img.src, alt: img.alt }));
const lightbox = $('#lightbox');
const lightboxImg = $('.lightbox img');
const lightboxCap = $('.lightbox figcaption');
let galleryIndex = 0;

function showGalleryImage(index) {
  if (!lightboxImg || !lightboxCap) return;
  galleryIndex = (index + gallery.length) % gallery.length;
  lightboxImg.src = gallery[galleryIndex].src;
  lightboxImg.alt = gallery[galleryIndex].alt;
  lightboxCap.textContent = gallery[galleryIndex].alt;
}

function openLightbox(index) {
  if (!lightbox) return;
  lightbox.classList.add('open');
  showGalleryImage(index);
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
}

$$('.gallery-item').forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
});

const lbClose = $('.lightbox-close');
if (lbClose) lbClose.addEventListener('click', closeLightbox);
const lbPrev = $('.lightbox-prev');
if (lbPrev) lbPrev.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
const lbNext = $('.lightbox-next');
if (lbNext) lbNext.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}

// 8. MOBILE DRAWER NAVIGATION
const toggle = $('.menu-toggle');
const drawer = $('#mobile-drawer');
const scrim = $('.drawer-scrim');
const closeBtn = $('.drawer-close');

function closeMobileDrawer() {
  if (drawer) drawer.classList.remove('is-open');
  if (scrim) scrim.classList.remove('is-open');
}

if (toggle) {
  toggle.addEventListener('click', () => {
    const isOpen = drawer ? drawer.classList.contains('is-open') : false;
    if (drawer) drawer.classList.toggle('is-open', !isOpen);
    if (scrim) scrim.classList.toggle('is-open', !isOpen);
  });
}
if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
if (scrim) scrim.addEventListener('click', closeMobileDrawer);
$$('.mobile-drawer nav a').forEach(a => a.addEventListener('click', closeMobileDrawer));

// 9. KAHANI AI CHATBOT ENGINE
const chatTrigger = $('#kahani-chat-trigger');
const chatWindow = $('#kahani-chat-window');
const chatClose = $('#kahani-chat-close');
const chatForm = $('#kahani-chat-form');
const chatInput = $('#kahani-chat-input');
const chatMessages = $('#kahani-chat-messages');

function toggleKahaniChat(open) {
  if (!chatWindow) return;
  const isOpen = open !== undefined ? open : !chatWindow.classList.contains('is-open');
  chatWindow.classList.toggle('is-open', isOpen);
}

if (chatTrigger) chatTrigger.addEventListener('click', () => toggleKahaniChat());
if (chatClose) chatClose.addEventListener('click', () => toggleKahaniChat(false));

function appendMessage(text, isUser = false) {
  if (!chatMessages) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg ${isUser ? 'user-msg' : 'bot-msg'}`;
  msgDiv.style.alignSelf = isUser ? 'flex-end' : 'flex-start';
  msgDiv.style.maxWidth = '85%';
  
  msgDiv.innerHTML = `
    <div class="msg-content">
      <p style="margin:0;">${text}</p>
    </div>
  `;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('coffee') || q.includes('latte') || q.includes('drink')) {
    return '☕ Our signature brews include the <strong>Biscoff Caramel Latte</strong>, <strong>Vietnamese Iced Latte</strong>, and our interactive <strong>Craft Your Cup</strong> custom brew lab!';
  } else if (q.includes('food') || q.includes('mac') || q.includes('eat') || q.includes('dish')) {
    return '🧀 Top savoury comfort picks: <strong>Peri Peri Mac & Cheese</strong>, <strong>Butter Croissant Sandwich</strong>, and warm fudgy cocoa brownies!';
  } else if (q.includes('hour') || q.includes('time') || q.includes('open') || q.includes('where') || q.includes('location')) {
    return `📍 Kahani Cafe is located in <strong>L.B. Nagar / Mansoorabad, Hyderabad</strong> and is open daily from <strong>8:00 AM – 11:00 PM</strong>.`;
  } else if (q.includes('table') || q.includes('reserve') || q.includes('book')) {
    return '📅 You can reserve your favorite spot (Window Nook, Sofa Lounge, or Party Table) using our interactive floor plan map above or by calling 📞 <strong>+91 70323 28282</strong>!';
  } else {
    return "I'm <strong>Kahani AI</strong> ☕! Ask me about our coffee menu, table pre-booking, custom drink builder, or café hours!";
  }
}

if (chatForm) {
  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!chatInput || !chatInput.value.trim()) return;
    const text = chatInput.value.trim();
    appendMessage(text, true);
    chatInput.value = '';
    setTimeout(() => {
      appendMessage(generateResponse(text), false);
    }, 500);
  });
}

$$('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const query = chip.dataset.query;
    if (query) {
      appendMessage(query, true);
      setTimeout(() => {
        appendMessage(generateResponse(query), false);
      }, 500);
    }
  });
});

// Enquire + Button Handlers
$$('.card-plus').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.dataset.item;
    const msgEl = $('#message');
    if (msgEl) msgEl.value = `I’d like to inquire about ordering ${item}.`;
    const contactSec = $('#contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
  });
});

// Initialize Steam Particle Canvas on load
window.addEventListener('DOMContentLoaded', () => {
  initSteamCanvas();
  updateCupVisual();
});
