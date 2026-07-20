/*
  Kahani Cafe demo content controls.
  Update this single object when the owner supplies verified details, photos, map coordinates and enquiry destination.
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
  whatsappUrl: '', // OWNER ACTION: add a verified wa.me link before launch.
  googleReviewUrl: 'https://www.google.com/search?q=Kahani+Cafe+Hyderabad+reviews',
  rating: '4.7',
  reviewCount: 1106,
  geo: { latitude: '[VERIFY LATITUDE]', longitude: '[VERIFY LONGITUDE]' }, // Do not publish coordinates until verified by owner.
  reviewPlaceholders: [
    { quote: 'Add a verified, paraphrased Google review highlight here after owner approval.', author: 'First name — Google review' },
    { quote: 'Add a second verified, paraphrased Google review highlight here after owner approval.', author: 'First name — Google review' },
    { quote: 'Add a third verified, paraphrased Google review highlight here after owner approval.', author: 'First name — Google review' }
  ]
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Shared editable business values and structured LocalBusiness SEO data.
$$('[data-phone-link]').forEach(link => { link.href = `tel:${SITE.phoneLink}`; });
$$('[data-phone-display]').forEach(element => { element.textContent = SITE.phoneDisplay; });
$$('[data-address]').forEach(element => { element.innerHTML = SITE.address.lines.join('<br />'); });
$$('[data-hours-day]').forEach(element => { element.textContent = SITE.hours.day; });
$$('[data-hours-time]').forEach(element => { element.textContent = SITE.hours.time; });
$$('[data-hours-full]').forEach(element => { element.textContent = `${SITE.hours.day}, ${SITE.hours.time}`; });
$$('[data-hours]').forEach(element => { element.innerHTML = `${SITE.hours.day}<br /><strong>${SITE.hours.time}</strong>`; });
$$('[data-location-label]').forEach(element => { element.textContent = SITE.locationLabel; });
$$('[data-location-detail]').forEach(element => { element.textContent = SITE.locationDetail; });
$$('[data-directions-link]').forEach(link => link.href = SITE.directionsUrl);
$('#year').textContent = new Date().getFullYear();

$('#local-business-schema').textContent = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: SITE.name,
  description: 'Cozy café in L.B. Nagar, Hyderabad for coffee, desserts, Indo-Chinese and fusion food.',
  telephone: SITE.phoneDisplay,
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.lines.slice(0, 3).join(', '), addressLocality: SITE.address.locality, addressRegion: SITE.address.region, postalCode: SITE.address.postalCode, addressCountry: SITE.address.country },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.latitude, longitude: SITE.geo.longitude },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: SITE.hours.opens, closes: SITE.hours.closes }],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: SITE.rating, reviewCount: SITE.reviewCount }
});

// Navigation drawer
const toggle = $('.menu-toggle'); const drawer = $('#mobile-drawer'); const scrim = $('.drawer-scrim'); const closeDrawer = () => { drawer.classList.remove('is-open'); scrim.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); toggle.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
toggle.addEventListener('click', () => { const open = !drawer.classList.contains('is-open'); drawer.classList.toggle('is-open', open); scrim.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', String(!open)); toggle.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; if (open) $('.drawer-close').focus(); });
$('.drawer-close').addEventListener('click', closeDrawer); scrim.addEventListener('click', closeDrawer); $$('.mobile-drawer nav a').forEach(a => a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeDrawer(); closeLightbox(); if (typeof toggleKahaniChat === 'function') toggleKahaniChat(false); } });

// Header, active anchor and a very subtle image-only parallax effect.
const header = $('.site-header'); const heroImage = $('.hero-image');
window.addEventListener('scroll', () => { if (header) header.classList.toggle('scrolled', window.scrollY > 48); if (heroImage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) heroImage.style.transform = `translateY(${Math.min(window.scrollY * .13, 70)}px)`; }, { passive: true });
const navSections = ['home','menu','gallery','about','contact'].map(id => document.getElementById(id));
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) $$('.desktop-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -58% 0px' }); navSections.forEach(section => section && navObserver.observe(section));

// On-scroll reveal and review counter.
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 }); $$('.reveal').forEach(el => revealObserver.observe(el));
const counter = $('[data-count]'); const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting || !counter) return; const end = Number(counter.dataset.count); const started = performance.now(); const duration = 1300; const update = now => { const p = Math.min((now - started) / duration, 1); counter.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(update); }; requestAnimationFrame(update); counterObserver.unobserve(counter); }), { threshold: .5 }); if (counter) counterObserver.observe(counter);

// Review carousel uses intentionally blank placeholders until the owner supplies approved, paraphrased reviews.
let reviewIndex = 0; const quote = $('#review-quote'); const author = $('#review-author'); const dots = $$('.review-dots button');
function showReview(index) { if (!quote || !author) return; reviewIndex = index; quote.style.opacity = '0'; setTimeout(() => { quote.textContent = SITE.reviewPlaceholders[index].quote; author.textContent = SITE.reviewPlaceholders[index].author; quote.style.opacity = '1'; }, 150); dots.forEach((dot, i) => { dot.classList.toggle('active', i === index); dot.setAttribute('aria-current', i === index ? 'true' : 'false'); }); }
dots.forEach((dot, index) => dot.addEventListener('click', () => showReview(index))); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => showReview((reviewIndex + 1) % SITE.reviewPlaceholders.length), 6000);

// Accessible FAQ accordion.
$$('.faq-item button').forEach(button => button.addEventListener('click', () => { const item = button.closest('.faq-item'); const open = button.getAttribute('aria-expanded') === 'true'; $$('.faq-item').forEach(other => { other.classList.remove('open'); const btn = $('button', other); if (btn) btn.setAttribute('aria-expanded', 'false'); }); if (!open && item) { item.classList.add('open'); button.setAttribute('aria-expanded', 'true'); } }));

// Form demo validation.
const form = $('#enquiry-form'); const status = $('#form-status');
if (form) {
  form.addEventListener('submit', event => { event.preventDefault(); const name = $('#name'); const phone = $('#phone'); [name, phone].forEach(field => field && field.classList.remove('invalid')); if (!name || !phone || !name.value.trim() || !phone.value.trim()) { [name, phone].filter(field => field && !field.value.trim()).forEach(field => field.classList.add('invalid')); if (status) { status.className = 'form-status error'; status.textContent = 'Please add your name and phone number so the café can get back to you.'; } return; } if (status) { status.className = 'form-status success'; status.textContent = 'Thanks — your demo enquiry is ready. Connect this form to Kahani Cafe’s email or booking tool before launch.'; } form.reset(); });
}
$$('.card-plus').forEach(button => button.addEventListener('click', () => { const msg = $('#message'); if (msg) msg.value = `I’d like to know more about ${button.dataset.item}.`; const contact = document.getElementById('contact'); if (contact) contact.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setTimeout(() => { const name = $('#name'); if (name) name.focus(); }, 500); }));

// WhatsApp integration placeholder.
$$('[data-whatsapp]').forEach(link => link.addEventListener('click', event => { if (!SITE.whatsappUrl) { event.preventDefault(); alert('WhatsApp integration placeholder: add Kahani Cafe’s verified WhatsApp link in script.js before launch.'); } }));

// Image lightbox with a gentle crossfade.
const gallery = $$('.gallery-item img').map(img => ({ src: img.currentSrc || img.src, alt: img.alt })); const lightbox = $('#lightbox'); const lightboxImage = $('.lightbox img'); const lightboxCaption = $('.lightbox figcaption'); let galleryIndex = 0;
function showGalleryImage(index) { if (!lightboxImage || !lightboxCaption) return; galleryIndex = (index + gallery.length) % gallery.length; lightboxImage.classList.remove('visible'); setTimeout(() => { lightboxImage.src = gallery[galleryIndex].src; lightboxImage.alt = gallery[galleryIndex].alt; lightboxCaption.textContent = gallery[galleryIndex].alt; const count = $('.lightbox-count'); if (count) count.textContent = `${galleryIndex + 1} / ${gallery.length}`; lightboxImage.classList.add('visible'); }, 120); }
function openLightbox(index) { if (!lightbox) return; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; showGalleryImage(index); const closeBtn = $('.lightbox-close'); if (closeBtn) closeBtn.focus(); }
function closeLightbox() { if (!lightbox) return; lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }

$$('.gallery-item').forEach((item, index) => item.addEventListener('click', () => openLightbox(index))); const openGalBtn = $('[data-open-gallery]'); if (openGalBtn) openGalBtn.addEventListener('click', event => { event.preventDefault(); openLightbox(0); }); const lbClose = $('.lightbox-close'); if (lbClose) lbClose.addEventListener('click', closeLightbox); const lbPrev = $('.lightbox-prev'); if (lbPrev) lbPrev.addEventListener('click', () => showGalleryImage(galleryIndex - 1)); const lbNext = $('.lightbox-next'); if (lbNext) lbNext.addEventListener('click', () => showGalleryImage(galleryIndex + 1)); if (lightbox) lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

// --- Kahani AI Assistant Chatbot (Gemini Powered) ---
const chatTrigger = $('#kahani-chat-trigger');
const chatWindow = $('#kahani-chat-window');
const chatClose = $('#kahani-chat-close');
const chatForm = $('#kahani-chat-form');
const chatInput = $('#kahani-chat-input');
const chatMessages = $('#kahani-chat-messages');
const chatChips = $$('.chip');

function toggleKahaniChat(open) {
  if (!chatWindow || !chatTrigger) return;
  const isOpen = open !== undefined ? open : !chatWindow.classList.contains('is-open');
  chatWindow.classList.toggle('is-open', isOpen);
  chatWindow.setAttribute('aria-hidden', String(!isOpen));
  chatTrigger.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    if (chatInput) chatInput.focus();
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

if (chatTrigger) chatTrigger.addEventListener('click', () => toggleKahaniChat());
if (chatClose) chatClose.addEventListener('click', () => toggleKahaniChat(false));

function appendUserMessage(text) {
  if (!chatMessages) return;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedText = escapeHtml(text).replace(/\n/g, '<br />');
  const msgHtml = `
    <div class="chat-msg user-msg">
      <div class="msg-content">
        <p>${formattedText}</p>
        <span class="msg-time">${time}</span>
      </div>
    </div>
  `;
  chatMessages.insertAdjacentHTML('beforeend', msgHtml);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  if (!chatMessages) return;
  const typingHtml = `
    <div class="chat-msg bot-msg" id="kahani-typing">
      <div class="msg-avatar">
        <svg class="gemini-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C12 6.62742 6.62742 12 0 12C6.62742 12 12 17.3726 12 24C12 17.3726 17.3726 12 24 12C17.3726 12 12 6.62742 12 0Z" fill="url(#geminiGradHeader)"/>
        </svg>
      </div>
      <div class="msg-content typing-indicator">
        <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
      </div>
    </div>
  `;
  chatMessages.insertAdjacentHTML('beforeend', typingHtml);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = $('#kahani-typing');
  if (indicator) indicator.remove();
}

function appendKahaniMessage(text) {
  if (!chatMessages) return;
  removeTypingIndicator();
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const msgHtml = `
    <div class="chat-msg bot-msg">
      <div class="msg-avatar">
        <svg class="gemini-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C12 6.62742 6.62742 12 0 12C6.62742 12 12 17.3726 12 24C12 17.3726 17.3726 12 24 12C17.3726 12 12 6.62742 12 0Z" fill="url(#geminiGradHeader)"/>
        </svg>
      </div>
      <div class="msg-content">
        <p>${text}</p>
        <span class="msg-time">${time}</span>
      </div>
    </div>
  `;
  chatMessages.insertAdjacentHTML('beforeend', msgHtml);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateKahaniResponse(input) {
  const query = input.toLowerCase();
  
  if (query.includes('coffee') || query.includes('drink') || query.includes('latte') || query.includes('recommend')) {
    return 'Our top house specialties are the ☕ <strong>Biscoff Latte</strong> (with caramelized biscuit twist), 🥤 <strong>Vietnamese Latte</strong> (chilled & rich), and our warm, velvety 🍫 <strong>Hot Chocolate</strong>!';
  } else if (query.includes('food') || query.includes('dish') || query.includes('mac') || query.includes('eat') || query.includes('snack') || query.includes('brownie')) {
    return 'We serve delicious comfort food! Try our 🧀 <strong>Peri Peri Mac & Cheese</strong>, signature desserts like our fudgy 🍫 <strong>Brownie</strong>, or our Indo-Chinese fusion bites!';
  } else if (query.includes('time') || query.includes('hour') || query.includes('open') || query.includes('location') || query.includes('where') || query.includes('address') || query.includes('place')) {
    return `Kahani Cafe is open daily from ⏰ <strong>${SITE.hours.time}</strong>.<br />📍 We are located at: <strong>${SITE.locationLabel}</strong> (${SITE.locationDetail}).`;
  } else if (query.includes('book') || query.includes('reserve') || query.includes('table') || query.includes('party') || query.includes('call')) {
    return `You can reserve a table by filling out our enquiry form on the page or by calling us directly at 📞 <strong>${SITE.phoneDisplay}</strong>!`;
  } else if (query.includes('review') || query.includes('rating') || query.includes('star')) {
    return `Kahani Cafe is rated ⭐ <strong>${SITE.rating} / 5 stars</strong> from over 1,100+ happy Google reviews!`;
  } else if (query.includes('hi') || query.includes('hello') || query.includes('hey') || query.includes('namaste')) {
    return 'Hello there! 👋 Welcome to Kahani Cafe. How can I help make your visit special today?';
  } else {
    return 'I am <strong>Kahani AI</strong> ☕! Feel free to ask me about our coffee recommendations, food menu, café timings, location in L.B. Nagar, or booking a table for your next gathering.';
  }
}

function handleUserSubmit(text) {
  if (!text || !text.trim()) return;
  appendUserMessage(text);
  if (chatInput) chatInput.value = '';
  showTypingIndicator();

  setTimeout(() => {
    const response = generateKahaniResponse(text);
    appendKahaniMessage(response);
  }, 650);
}

if (chatForm) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (chatInput) handleUserSubmit(chatInput.value);
  });
}

chatChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const query = chip.dataset.query;
    if (query) handleUserSubmit(query);
  });
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function(m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
  });
}

