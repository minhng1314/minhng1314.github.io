const root = document.documentElement;

// Theme: follows the system until the visitor picks one.
document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch { /* storage may be blocked */ }
});

// Language link: stay on the same section.
const langLink = document.querySelector('[data-lang-link]');
langLink.addEventListener('click', () => { langLink.hash = location.hash; });
