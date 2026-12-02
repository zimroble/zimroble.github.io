const root = document.documentElement;
const DEFAULT_ACCENT = '#3b82f6';

/* ---------- Light / dark theme ---------- */
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Follow system changes unless the visitor picked a theme
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) root.dataset.theme = e.matches ? 'dark' : 'light';
});

/* ---------- Color picker ---------- */
const toggle = document.getElementById('color-toggle');
const panel = document.getElementById('color-panel');
const custom = document.getElementById('custom-color');
const swatches = document.querySelectorAll('.swatch');

// Pick black or white text so buttons stay readable on any color
function textColorFor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.28 ? '#111827' : '#ffffff';
}

function setAccent(hex, save = true) {
  hex = hex.toLowerCase();
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--accent-text', textColorFor(hex));
  custom.value = hex;
  swatches.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.color === hex)));
  if (save) localStorage.setItem('accent', hex);
}

function openPanel(open) {
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', (e) => {
  e.stopPropagation();
  openPanel(panel.hidden);
});
panel.addEventListener('click', (e) => e.stopPropagation());
document.addEventListener('click', () => openPanel(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openPanel(false); });

swatches.forEach((s) => s.addEventListener('click', () => setAccent(s.dataset.color)));
custom.addEventListener('input', () => setAccent(custom.value));
document.getElementById('reset-color').addEventListener('click', () => {
  localStorage.removeItem('accent');
  setAccent(DEFAULT_ACCENT, false);
});

setAccent(localStorage.getItem('accent') || DEFAULT_ACCENT, false);

document.getElementById('year').textContent = new Date().getFullYear();
