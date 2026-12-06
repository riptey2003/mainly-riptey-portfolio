// QUICK CUSTOMIZATION
// 1) Replace YOUR_EMAIL@example.com with your real contact email.
// 2) Update the Instagram URL if your profile address is different.
// 3) Replace demo image URLs in index.html with your own photographs.
const SITE_CONFIG = {
  email: "YOUR_EMAIL@example.com",
  instagram: "https://instagram.com/mainly.riptey"
};

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('open', !isOpen);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

const filterButtons = [...document.querySelectorAll('.filter-btn')];
const projectCards = [...document.querySelectorAll('.project-card')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectCards.forEach(card => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.hidden = !visible;
  });
}));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxKind = document.getElementById('lightboxKind');
const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImage.src = '';
};
projectCards.forEach(card => card.addEventListener('click', () => {
  lightboxImage.src = card.dataset.image;
  lightboxTitle.textContent = card.dataset.title;
  lightboxKind.textContent = card.dataset.kind;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

document.getElementById('year').textContent = new Date().getFullYear();
const emailLink = document.getElementById('emailLink');
const instagramLink = document.getElementById('instagramLink');
if (SITE_CONFIG.email && SITE_CONFIG.email !== 'YOUR_EMAIL@example.com') {
  emailLink.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Photography enquiry — MAINLY.RIPTEY')}`;
} else {
  emailLink.addEventListener('click', event => {
    event.preventDefault();
    alert('Please add your email address in script.js before publishing the website.');
  });
}
instagramLink.href = SITE_CONFIG.instagram;
