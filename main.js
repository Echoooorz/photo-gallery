// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Disable right-click and long-press saving on photos
document.addEventListener('contextmenu', e => {
  if (e.target.tagName === 'IMG') e.preventDefault();
});
document.addEventListener('dragstart', e => {
  if (e.target.tagName === 'IMG') e.preventDefault();
});

// Flatten all photos, tagging each with its collection
const allPhotos = Object.entries(PHOTOS).flatMap(([collection, photos]) =>
  photos.map(p => ({ ...p, collection }))
);

// Labels for each collection key
const LABELS = {
  italy:       'Italy',
  spain:       'Spain',
  croatia:     'Croatia',
  portugal:    'Portugal',
  france:      'France',
  greece:      'Greece',
  hungary:     'Hungary',
  switzerland: 'Switzerland',
  socal:       'SoCal',
};

// Build filter buttons
const filterBar = document.getElementById('filter-bar');
const collections = ['all', ...Object.keys(PHOTOS).filter(k => PHOTOS[k].length > 0)];

collections.forEach(key => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (key === 'all' ? ' active' : '');
  btn.textContent = key === 'all' ? 'All' : LABELS[key] || key;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGrid(key === 'all' ? allPhotos : allPhotos.filter(p => p.collection === key));
  });
  filterBar.appendChild(btn);
});

// Build the grid
const grid = document.getElementById('photo-grid');
let visiblePhotos = allPhotos;

function renderGrid(photos) {
  visiblePhotos = photos;
  grid.innerHTML = '';
  photos.forEach((photo, idx) => {
    const item = document.createElement('div');
    item.className = 'photo-item';
    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.title || photo.location}" loading="lazy"
           onerror="this.style.display='none'" />
      <div class="photo-item__caption">${photo.location}</div>
    `;
    item.addEventListener('click', () => openLightbox(idx));
    grid.appendChild(item);
  });
}

renderGrid(allPhotos);

// Lightbox
let currentIdx = 0;

function openLightbox(idx) {
  currentIdx = idx;
  showPhoto();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function step(dir) {
  currentIdx = (currentIdx + dir + visiblePhotos.length) % visiblePhotos.length;
  showPhoto();
}

function showPhoto() {
  const p = visiblePhotos[currentIdx];
  document.getElementById('lb-img').src = p.src;
  document.getElementById('lb-img').alt = p.title;
  document.getElementById('lb-caption').textContent = `${p.title} — ${p.location}`;
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => step(-1));
document.getElementById('lb-next').addEventListener('click', () => step(1));

document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft')  step(-1);
  if (e.key === 'Escape')     closeLightbox();
});

// Touch swipe
let touchX = 0;
const lb = document.getElementById('lightbox');
lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
});
