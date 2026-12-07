import { skillsData } from '../data/skills.js';

export function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = skillsData
    .map(
      (cat, idx) => `
      <article class="skill-category skill-category--${idx % 4}">
        <div class="skill-category-header">
          <div class="skill-category-icon">
            <i class="${cat.icon}" aria-hidden="true"></i>
          </div>
          <h3 class="skill-category-title">${cat.category}</h3>
        </div>

        <div class="skill-items">
          ${cat.items
            .map(
              (skill) => `
            <div class="skill-pill">
              <i class="${skill.icon} skill-pill-icon" aria-hidden="true"></i>
              <span class="skill-pill-name">${skill.name}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </article>
    `
    )
    .join('');
}