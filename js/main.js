import { initTheme } from './modules/theme.js';
import { initBgMosaic } from './modules/bgMosaic.js';
import { initNav } from './modules/nav.js';
import { renderAbout } from './modules/about.js';
import { renderSkills } from './modules/skills.js';
import { initProjects } from './modules/projects.js';

function init() {
  // 1. Initialize System Features
  initTheme();
  initNav();

  // 2. Populate dynamic content & attach interactive handlers
  renderAbout();
  renderSkills();
  initProjects();

  // 3. Set current copyright year
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 4. Defer decorative background mosaic slightly after critical UI paint
  const startMosaic = () => initBgMosaic();
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(startMosaic, { timeout: 150 });
  } else {
    requestAnimationFrame(startMosaic);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}