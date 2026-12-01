import { aboutData } from '../data/about.js';
import { projectsData } from '../data/projects.js';
import { skillsData } from '../data/skills.js';

export function renderAbout() {
  const navBrand = document.getElementById('nav-brand-name');
  if (navBrand) navBrand.textContent = aboutData.name;

  const heroBadge = document.getElementById('hero-badge');
  if (heroBadge) {
    heroBadge.innerHTML = `<i class="fa-solid fa-bolt"></i> <span>${aboutData.statusBadge}</span>`;
  }

  const heroName = document.getElementById('hero-name');
  if (heroName) heroName.textContent = aboutData.name;

  const heroSubtitle = document.getElementById('hero-subtitle');
  if (heroSubtitle) heroSubtitle.textContent = aboutData.roleTitle;

  const heroDesc = document.getElementById('hero-desc');
  if (heroDesc) heroDesc.textContent = aboutData.description;

  const heroGithubBtn = document.getElementById('hero-github-btn');
  if (heroGithubBtn && aboutData.links.github) {
    heroGithubBtn.href = aboutData.links.github;
  }

  const sysfetchContainer = document.getElementById('hero-sysfetch');
  if (sysfetchContainer) {
    const totalSkills = skillsData.reduce((acc, group) => acc + group.items.length, 0);
    const liveProjectsCount = projectsData.filter((p) => Boolean(p.site)).length;
    const rows = [
      { key: 'University', val: 'VIT Chennai' },
      { key: 'Degree', val: 'B.Tech CSE (2026-2030)' },
      { key: 'Projects', val: `${projectsData.length} built, ${liveProjectsCount} live` },
      { key: 'Tech Stack', val: `${totalSkills} technologies` }
    ];
    sysfetchContainer.innerHTML = rows
      .map(
        (row) => `
        <div class="sysfetch-row">
          <span class="sysfetch-key">${row.key}</span>
          <span class="sysfetch-val">${row.val}</span>
        </div>
      `
      )
      .join('');
  }

  const quickAppsContainer = document.getElementById('hero-quick-apps');
  if (quickAppsContainer) {
    const liveApps = projectsData.filter((p) => Boolean(p.site)).slice(0, 4);
    quickAppsContainer.innerHTML = liveApps
      .map(
        (app) => `
        <a href="${app.site}" target="_blank" rel="noopener noreferrer" class="quick-app-chip">
          <i class="${app.icon}"></i>
          <span>${app.name}</span>
        </a>
      `
      )
      .join('');
  }

  const socialsContainer = document.getElementById('hero-socials');
  if (socialsContainer) {
    socialsContainer.innerHTML = '';
    if (aboutData.links.github) {
      socialsContainer.innerHTML += `
        <a href="${aboutData.links.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i class="fa-brands fa-github"></i><span>GitHub</span>
        </a>`;
    }
    if (aboutData.links.linkedin) {
      socialsContainer.innerHTML += `
        <a href="${aboutData.links.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i class="fa-brands fa-linkedin-in"></i><span>LinkedIn</span>
        </a>`;
    }
    if (aboutData.email) {
      socialsContainer.innerHTML += `
        <a href="mailto:${aboutData.email}" aria-label="Email">
          <i class="fa-regular fa-envelope"></i><span>Email</span>
        </a>`;
    }
  }

  const cardsContainer = document.getElementById('about-cards-container');
  if (cardsContainer) {
    cardsContainer.innerHTML = aboutData.cards
      .map(
        (card, index) => `
        <article class="about-card about-card--${index % 3}">
          <div class="about-card-top">
            <div class="about-icon-badge">
              <i class="${card.icon}"></i>
            </div>
            <span class="about-index">0${index + 1}</span>
          </div>
          <h3>${card.title}</h3>
          <p>${card.description}</p>
        </article>
      `
      )
      .join('');
  }

  // Education Nodes
  const timelineContainer = document.getElementById('education-timeline');
  if (timelineContainer) {
    timelineContainer.innerHTML = aboutData.education
      .map(
        (item, index) => `
        <article class="edu-card ${index === 0 ? 'edu-card--current' : ''}">
          <div class="edu-rail">
            <div class="edu-node-row">
              <span class="edu-step">0${index + 1}</span>
              ${index === 0 ? '<span class="edu-status">Current</span>' : ''}
            </div>
            <span class="edu-period">${item.period}</span>
          </div>
          <div class="edu-body">
            <h3 class="edu-institution">${item.institution}</h3>
            <p class="edu-degree">${item.degree}</p>
            ${item.description ? `<p class="edu-desc">${item.description}</p>` : ''}
          </div>
        </article>
      `
      )
      .join('');
  }

  const contactEmailBtn = document.getElementById('contact-email-btn');
  if (contactEmailBtn && aboutData.email) {
    contactEmailBtn.href = `mailto:${aboutData.email}`;
  }

  const contactGithubBtn = document.getElementById('contact-github-btn');
  if (contactGithubBtn && aboutData.links.github) {
    contactGithubBtn.href = aboutData.links.github;
  }

  const contactLinkedinBtn = document.getElementById('contact-linkedin-btn');
  if (contactLinkedinBtn && aboutData.links.linkedin) {
    contactLinkedinBtn.href = aboutData.links.linkedin;
  }

  const copyEmailBtn = document.getElementById('contact-copy-email');
  if (copyEmailBtn && aboutData.email) {
    const emailTextEl = copyEmailBtn.querySelector('.copy-email-text');
    const copyIconEl = copyEmailBtn.querySelector('.copy-email-icon');
    if (emailTextEl) emailTextEl.textContent = aboutData.email;
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(aboutData.email);
        copyEmailBtn.classList.add('is-copied');
        if (copyIconEl) copyIconEl.className = 'fa-solid fa-check copy-email-icon';
        if (emailTextEl) emailTextEl.textContent = 'Copied to clipboard';
        setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          if (copyIconEl) copyIconEl.className = 'fa-regular fa-copy copy-email-icon';
          if (emailTextEl) emailTextEl.textContent = aboutData.email;
        }, 2000);
      } catch {
        window.location.href = `mailto:${aboutData.email}`;
      }
    });
  }

  const footerName = document.getElementById('footer-name');
  if (footerName) {
    footerName.textContent = aboutData.copyright || aboutData.name;
  }
}