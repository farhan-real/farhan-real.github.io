export function initNav() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('show-menu');
      const icon = navToggle.querySelector('i');
      if (navMenu.classList.contains('show-menu')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
  }

  function closeMenu() {
    navMenu.classList.remove('show-menu');
    if (navToggle) {
      navToggle.querySelector('i').className = 'fa-solid fa-bars';
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('show-menu')) {
      closeMenu();
    }
  });

  function updateActiveWorkspace() {
    const scrollY = window.pageYOffset;
    const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

    let currentId = sections.length ? sections[0].getAttribute('id') : '';
    if (atBottom && sections.length) {
      currentId = sections[sections.length - 1].getAttribute('id');
    } else {
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 130;
        if (scrollY >= sectionTop) {
          currentId = section.getAttribute('id');
        }
      });
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href === `#${currentId}`) {
        link.classList.add('active-link');
      } else {
        link.classList.remove('active-link');
      }
    });
  }

  window.addEventListener('scroll', updateActiveWorkspace, { passive: true });
  updateActiveWorkspace();
}