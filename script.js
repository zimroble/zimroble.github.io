const root = document.documentElement;

document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Follow system changes unless the visitor picked a theme
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) root.dataset.theme = e.matches ? 'dark' : 'light';
});

document.getElementById('year').textContent = new Date().getFullYear();
