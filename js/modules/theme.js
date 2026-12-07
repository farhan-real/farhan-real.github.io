import { setSlotIcon } from './icons.js';

/**
 * Theme Module: Handles Dark and Light mode toggling with localStorage persistence
 */
export function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const root = document.documentElement;
  const label = themeToggle.querySelector('.theme-label');

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch {}
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const initialTheme = savedTheme || root.getAttribute('data-theme') || (systemPrefersDark ? 'dark' : 'light');
  setTheme(initialTheme, false);

  requestAnimationFrame(() => {
    root.classList.add('theme-ready');
  });

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme, true);
  });

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch {}
    }
    themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    if (theme === 'dark') {
      setSlotIcon(themeToggle, 'fa-solid fa-moon');
      if (label) label.textContent = 'Dark';
    } else {
      setSlotIcon(themeToggle, 'fa-solid fa-sun');
      if (label) label.textContent = 'Light';
    }
  }
}