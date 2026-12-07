import { projectCategories, projectsData } from '../data/projects.js';
import { renderIconHtml } from './icons.js';

export function initProjects() {
  const filtersContainer = document.getElementById('project-filters');
  const projectsContainer = document.getElementById('projects-container');

  if (!filtersContainer || !projectsContainer) return;

  // 1. Render Categories Filter Buttons (with dynamic project counts)
  filtersContainer.innerHTML = projectCategories
    .map((cat, idx) => {
      const count =
        cat.id === 'all'
          ? projectsData.length
          : projectsData.filter((p) => p.categories && p.categories.includes(cat.id)).length;
      return `
      <button type="button" class="filter-btn ${idx === 0 ? 'active' : ''}" data-filter="${cat.id}">
        <span>${cat.label}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
    })
    .join('');

  // 2. Render Split Projects
  function renderProjects(categoryFilter = 'all') {
    const filtered =
      categoryFilter === 'all'
        ? projectsData
        : projectsData.filter((item) => item.categories && item.categories.includes(categoryFilter));

    const fragment = document.createDocumentFragment();
    filtered.forEach((project, idx) => {
      const card = document.createElement('article');
      const isFeatured = idx === 0;
      const isTrailingWide = filtered.length % 2 === 0 && idx === filtered.length - 1;
      card.className = isFeatured
        ? 'project-card project-card--featured'
        : isTrailingWide
          ? 'project-card project-card--wide'
          : 'project-card';

      const typeLabel = project.type || (project.site ? 'Live Web App' : 'CLI Tool');
      let typeClass = 'project-status-pill--live';
      if (typeLabel === 'Windows App') typeClass = 'project-status-pill--desktop';
      else if (typeLabel === 'CLI Tool') typeClass = 'project-status-pill--cli';
      else if (typeLabel === 'Web UI') typeClass = 'project-status-pill--webui';

      const statusBadge = `<span class="project-status-pill ${typeClass}">${typeLabel}</span>`;

      const siteButton = project.site
        ? `<a href="${project.site}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-site">
             ${renderIconHtml('fa-solid fa-arrow-up-right-from-square')} <span>Launch Site</span>
           </a>`
        : '';

      const codeButton = project.code
        ? `<a href="${project.code}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-code">
             ${renderIconHtml('fa-brands fa-github')} <span>${project.site ? 'Source' : 'View Repository'}</span>
           </a>`
        : '';

      card.innerHTML = `
        <div class="project-card-main">
          <div class="project-card-top">
            <div class="project-card-title-group">
              <div class="project-card-icon">
                ${renderIconHtml(project.icon)}
              </div>
              <h3 class="project-card-title">${project.name}</h3>
            </div>
            ${statusBadge}
          </div>

          <p class="project-card-desc">${project.description}</p>

          <div class="project-card-tags">
            ${project.technologies.map((tech) => `<span>${tech}</span>`).join('')}
          </div>
        </div>

        <div class="project-card-actions">
          ${siteButton}
          ${codeButton}
        </div>
      `;

      fragment.appendChild(card);
    });

    projectsContainer.replaceChildren(fragment);
  }

  renderProjects('all');

  const filterBtns = filtersContainer.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });
}