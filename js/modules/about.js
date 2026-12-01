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
  if (heroDesc) {
    const targetPhrase = 'live in your browser';
    const rawDesc = aboutData.description;
    if (rawDesc.includes(targetPhrase)) {
      const escaped = rawDesc
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      heroDesc.innerHTML = escaped.replace(
        targetPhrase,
        `<span class="hero-live-highlight" id="hero-live-highlight">${targetPhrase}</span>`
      );
    } else {
      heroDesc.textContent = rawDesc;
    }
  }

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

  initHeroFlowArrow();
}

function evalCubic(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x,
    y: mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y
  };
}

function evalCubicTangent(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return {
    x: 3 * mt * mt * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * mt * mt * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y)
  };
}

function findBezierYAtX(p0, p1, p2, p3, targetX) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * 0.5;
    if (evalCubic(p0, p1, p2, p3, mid).x < targetX) lo = mid;
    else hi = mid;
  }
  return evalCubic(p0, p1, p2, p3, (lo + hi) * 0.5).y;
}

function initHeroFlowArrow() {
  const svg = document.getElementById('hero-flow-arrow');
  const layout = document.querySelector('.hero-layout');
  const master = document.querySelector('.hero-master');
  const desc = document.getElementById('hero-desc');
  const highlight = document.getElementById('hero-live-highlight');
  const tonal = document.querySelector('.hero-tile--tonal');
  const tonalLabel = tonal ? tonal.querySelector('.window-label') : null;
  const cta = document.querySelector('.hero-cta');

  if (!svg || !layout || !master || !desc || !highlight || !tonal || !tonalLabel || !cta) return;

  let hasAnimated = false;
  let hoverMix = 0;
  let hoverTarget = 0;
  let animRaf = null;
  let trackUntil = 0;

  function drawArrow() {
    if (window.innerWidth <= 960) {
      svg.classList.remove('is-visible');
      return;
    }

    const layoutRect = layout.getBoundingClientRect();
    const masterRect = master.getBoundingClientRect();
    const descRect = desc.getBoundingClientRect();
    const tonalRect = tonal.getBoundingClientRect();
    const labelRect = tonalLabel.getBoundingClientRect();
    const ctaRect = cta.getBoundingClientRect();

    if (tonalRect.left <= masterRect.right - 20) {
      svg.classList.remove('is-visible');
      return;
    }

    const rects = highlight.getClientRects();
    const lastRect = rects[rects.length - 1];
    if (!lastRect) return;

    const masterRight = masterRect.right - layoutRect.left;
    const descRight = descRect.right - layoutRect.left;
    const tonalLeft = tonalRect.left - layoutRect.left;
    const maxSafeY = ctaRect.top - layoutRect.top - 12;

    // Detached origin safely past the sentence period (never touches text or underline)
    let startX;
    let startY;
    if (masterRight - (lastRect.right - layoutRect.left) >= 90) {
      startX = lastRect.right - layoutRect.left + 18;
      startY = lastRect.top - layoutRect.top + lastRect.height * 0.52;
    } else {
      startX = lastRect.left - layoutRect.left + lastRect.width * 0.65;
      startY = Math.min(maxSafeY - 18, lastRect.bottom - layoutRect.top + 14);
    }

    const tonalTop = tonalRect.top - layoutRect.top;

    // Dart tip stops cleanly inside the 24px padding, 8px clear of "Live Web Apps"
    const tipX = tonalLeft + 16 + hoverMix * 2;
    const tipY = labelRect.top + labelRect.height * 0.5 - layoutRect.top;

    if (tipX - startX < 55) {
      svg.classList.remove('is-visible');
      return;
    }

    const midX = Math.max(startX + (tipX - startX) * 0.44, Math.min(masterRight - 46, descRight + 16));
    const baseDip = Math.min(maxSafeY, Math.max(startY + 18, tipY + 22));
    const dipY = baseDip - hoverMix * 5;

    const p1_0 = { x: startX + 7, y: startY };
    const p1_1 = { x: startX + (midX - startX) * 0.46, y: startY + 2 };
    const p1_2 = { x: midX - (midX - startX) * 0.36, y: dipY };
    const p1_3 = { x: midX, y: dipY };

    // Approach strictly below the 26px top-left corner radius so the border break stays on the straight edge
    const minEntryY = tonalTop + 42.5;
    const approachCtrl = { x: tonalLeft + 0.75, y: Math.max(tipY + 9, minEntryY) };
    const angle = Math.atan2(tipY - approachCtrl.y, tipX - approachCtrl.x);

    const dartLen = 11.5;
    const notchDepth = 7.8;
    const dockX = tipX - Math.cos(angle) * notchDepth;
    const dockY = tipY - Math.sin(angle) * notchDepth;

    const p2_0 = p1_3;
    const p2_1 = { x: midX + (dockX - midX) * 0.48, y: dipY };
    const p2_2 = { x: dockX - Math.cos(angle) * 22, y: dockY - Math.sin(angle) * 22 };
    const p2_3 = { x: dockX, y: dockY };

    const primaryPath =
      `M ${p1_0.x.toFixed(1)} ${p1_0.y.toFixed(1)} ` +
      `C ${p1_1.x.toFixed(1)} ${p1_1.y.toFixed(1)}, ${p1_2.x.toFixed(1)} ${p1_2.y.toFixed(1)}, ${p1_3.x.toFixed(1)} ${p1_3.y.toFixed(1)} ` +
      `C ${p2_1.x.toFixed(1)} ${p2_1.y.toFixed(1)}, ${p2_2.x.toFixed(1)} ${p2_2.y.toFixed(1)}, ${p2_3.x.toFixed(1)} ${p2_3.y.toFixed(1)}`;

    // Subtle trailing outer wake arc hugging the bottom belly of the sweep
    const wakeA = evalCubic(p1_0, p1_1, p1_2, p1_3, 0.55);
    const wakeB = evalCubic(p2_0, p2_1, p2_2, p2_3, 0.25);
    const wakePath = `M ${wakeA.x.toFixed(1)} ${(wakeA.y + 6.5).toFixed(1)} Q ${p1_3.x.toFixed(1)} ${(p1_3.y + 7.5).toFixed(1)}, ${wakeB.x.toFixed(1)} ${(wakeB.y + 6.5).toFixed(1)}`;

    // Clean notched vector dart aligned collinearly with the curve tangent
    const dartWing = 0.48;
    const d1x = tipX - Math.cos(angle - dartWing) * dartLen;
    const d1y = tipY - Math.sin(angle - dartWing) * dartLen;
    const d2x = tipX - Math.cos(angle + dartWing) * dartLen;
    const d2y = tipY - Math.sin(angle + dartWing) * dartLen;
    const dartPath = `M ${d1x.toFixed(1)} ${d1y.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${d2x.toFixed(1)} ${d2y.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)} Z`;

    const crossMasterY = findBezierYAtX(p2_0, p2_1, p2_2, p2_3, masterRight - 0.75);
    const crossTonalY = findBezierYAtX(p2_0, p2_1, p2_2, p2_3, tonalLeft + 0.75);

    const masterGateHalf = 20 + hoverMix * 3.5;
    const tonalGateHalf = Math.min(14 + hoverMix * 2, Math.max(9, crossTonalY - (tonalTop + 27)));

    const mX = masterRight - 0.75;
    const mTop = crossMasterY - masterGateHalf;
    const mBot = crossMasterY + masterGateHalf;

    const tX = tonalLeft + 0.75;
    const tTop = crossTonalY - tonalGateHalf;
    const tBot = crossTonalY + tonalGateHalf;

    const drift = hoverMix * 3;
    const curveMidY = findBezierYAtX(p2_0, p2_1, p2_2, p2_3, (mX + tX) * 0.5);
    const lowerY = Math.max(crossMasterY, curveMidY) + 12;

    svg.setAttribute('viewBox', `0 0 ${layoutRect.width.toFixed(1)} ${layoutRect.height.toFixed(1)}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="hero-strand-grad" gradientUnits="userSpaceOnUse" x1="${startX.toFixed(1)}" y1="${startY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}">
          <stop offset="0%" stop-color="var(--md-primary)" />
          <stop offset="100%" stop-color="var(--md-mint)" />
        </linearGradient>
      </defs>

      <!-- Master border exit: splits cleanly with asymmetric snapped angles -->
      <rect class="hero-flow-mask-in" x="${(mX - 3.0).toFixed(1)}" y="${mTop.toFixed(1)}" width="3.0" height="${(masterGateHalf * 2).toFixed(1)}" />
      <rect class="hero-flow-mask-out" x="${mX.toFixed(1)}" y="${mTop.toFixed(1)}" width="3.0" height="${(masterGateHalf * 2).toFixed(1)}" />
      <path class="hero-flow-flap hero-flow-flap--master" d="M ${mX.toFixed(1)} ${mTop.toFixed(1)} L ${(mX + 3.5 + hoverMix * 1.5).toFixed(1)} ${(mTop - 6.5 - hoverMix).toFixed(1)} M ${mX.toFixed(1)} ${mBot.toFixed(1)} L ${(mX + 6.5 + hoverMix * 2).toFixed(1)} ${(mBot + 2.5 + hoverMix * 0.8).toFixed(1)}" />

      <!-- Live Web Apps border entry: splits cleanly with asymmetric inward dents -->
      <rect class="hero-flow-mask-out" x="${(tX - 3.0).toFixed(1)}" y="${tTop.toFixed(1)}" width="3.0" height="${(tonalGateHalf * 2).toFixed(1)}" />
      <rect class="hero-flow-mask-tonal" x="${tX.toFixed(1)}" y="${tTop.toFixed(1)}" width="3.0" height="${(tonalGateHalf * 2).toFixed(1)}" />
      <path class="hero-flow-flap hero-flow-flap--tonal" d="M ${tX.toFixed(1)} ${tTop.toFixed(1)} L ${(tX + 5.5 + hoverMix * 1.5).toFixed(1)} ${(tTop - 1.4).toFixed(1)} M ${tX.toFixed(1)} ${tBot.toFixed(1)} L ${(tX + 2.4 + hoverMix).toFixed(1)} ${(tBot + 6 + hoverMix * 1.5).toFixed(1)}" />

      <!-- 3 varied, non-parallel debris pieces at distinct placements -->
      <path class="hero-flow-frag-bar" d="M ${(mX - 11.5 - drift * 0.4).toFixed(1)} ${(crossMasterY - 13.2 - drift * 0.3).toFixed(1)} L ${(mX - 5.5 - drift * 0.4).toFixed(1)} ${(crossMasterY - 11.4 - drift * 0.3).toFixed(1)}" />
      <path class="hero-flow-frag-bar hero-flow-frag-bar--mint" d="M ${(tX - 6 - drift * 0.6).toFixed(1)} ${(lowerY + 1 + drift * 0.4).toFixed(1)} L ${(tX - 1.5 - drift * 0.6).toFixed(1)} ${(lowerY + 0.2 + drift * 0.4).toFixed(1)}" />
      <polygon class="hero-flow-frag-chip hero-flow-frag-chip--mint" points="${(tX + 7.5 + drift * 0.5).toFixed(1)},${(crossTonalY + 10.5 + drift * 0.3).toFixed(1)} ${(tX + 12 + drift * 0.5).toFixed(1)},${(crossTonalY + 11.5 + drift * 0.3).toFixed(1)} ${(tX + 9.5 + drift * 0.5).toFixed(1)},${(crossTonalY + 14.5 + drift * 0.3).toFixed(1)}" />

      <!-- Wake arc, primary path, & hover pulse -->
      <path class="hero-flow-wake" d="${wakePath}" />
      <path class="hero-flow-primary" d="${primaryPath}" />
      <path class="hero-flow-pulse" d="${primaryPath}" />

      <!-- Origin node -->
      <circle class="hero-flow-origin-ring" cx="${startX.toFixed(1)}" cy="${startY.toFixed(1)}" r="${(4.5 + hoverMix * 0.8).toFixed(2)}" />
      <circle class="hero-flow-origin-dot" cx="${startX.toFixed(1)}" cy="${startY.toFixed(1)}" r="1.8" />

      <!-- Sleek notched dart -->
      <path class="hero-flow-dart" d="${dartPath}" />
    `;

    const primary = svg.querySelector('.hero-flow-primary');
    const pulse = svg.querySelector('.hero-flow-pulse');
    if (primary && pulse) {
      const len1 = primary.getTotalLength();
      pulse.style.setProperty('--pulse-len', `${(len1 + 48).toFixed(1)}`);
      pulse.style.strokeDasharray = `20 ${(len1 + 28).toFixed(1)}`;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!hasAnimated && !reducedMotion) {
        primary.style.strokeDasharray = `${len1}`;
        primary.style.strokeDashoffset = `${len1}`;
        requestAnimationFrame(() => {
          svg.classList.add('is-visible');
          requestAnimationFrame(() => {
            primary.style.strokeDashoffset = '0';
          });
        });
        hasAnimated = true;
      } else {
        svg.classList.add('is-visible');
      }
    }
  }

  function stepAnimation(now) {
    hoverMix += (hoverTarget - hoverMix) * 0.2;
    if (Math.abs(hoverTarget - hoverMix) < 0.01) {
      hoverMix = hoverTarget;
    }
    drawArrow();
    if (now < trackUntil || Math.abs(hoverTarget - hoverMix) >= 0.01) {
      animRaf = requestAnimationFrame(stepAnimation);
    } else {
      animRaf = null;
    }
  }

  function kickAnimation(isHovering, durationMs = 380) {
    hoverTarget = isHovering ? 1 : 0;
    trackUntil = Math.max(trackUntil, performance.now() + durationMs);
    if (!animRaf) {
      animRaf = requestAnimationFrame(stepAnimation);
    }
  }

  requestAnimationFrame(drawArrow);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(drawArrow);
  }

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(drawArrow);
    observer.observe(layout);
  }
  window.addEventListener('resize', drawArrow, { passive: true });

  [master, tonal, highlight].forEach((el) => {
    el.addEventListener('mouseenter', () => kickAnimation(true, 380));
    el.addEventListener('mouseleave', () => {
      const stillHovering = master.matches(':hover') || tonal.matches(':hover') || highlight.matches(':hover');
      kickAnimation(stillHovering, 380);
    });
    el.addEventListener('transitionstart', () => {
      const stillHovering = master.matches(':hover') || tonal.matches(':hover') || highlight.matches(':hover');
      kickAnimation(stillHovering, 380);
    });
  });
}