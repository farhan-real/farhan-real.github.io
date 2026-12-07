import { setSlotIcon } from './icons.js';

export function initNav() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('show-menu');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      setSlotIcon(navToggle, isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars');
    });
  }

  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('show-menu');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      setSlotIcon(navToggle, 'fa-solid fa-bars');
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
      closeMenu();
    }
  });

  let scrollTicking = false;
  function updateActiveWorkspace() {
    scrollTicking = false;
    const scrollY = window.pageYOffset;
    const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

    let currentId = sections.length ? sections[0].getAttribute('id') : '';
    if (atBottom && sections.length) {
      currentId = sections[sections.length - 1].getAttribute('id');
    } else {
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (scrollY >= section.offsetTop - 130) {
          currentId = section.getAttribute('id');
        }
      }
    }

    for (let i = 0; i < navLinks.length; i++) {
      const link = navLinks[i];
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active-link', href === `#${currentId}`);
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateActiveWorkspace);
      }
    },
    { passive: true }
  );
  updateActiveWorkspace();
}