import { BG_TILES } from '../data/bgTiles.js';

const COLOR_VARS = [
  'var(--md-primary)',
  'var(--md-secondary)',
  'var(--md-tertiary)',
  'var(--md-mint)'
];
const ROTATIONS = [0, 90, 180, 270];
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Builds and animates the background geometric SVG mosaic without network fetch waterfalls.
 */
export function initBgMosaic() {
  const container = document.getElementById('bg-mosaic');
  if (!container) return;

  const parsedTemplates = BG_TILES.map((tile) => {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('fill', 'none');
    svg.innerHTML = tile.svg;
    return svg;
  });

  let cells = [];
  let cols = 0;
  let rows = 0;
  let turnInterval = null;
  let swapInterval = null;
  let resizeTimer = null;

  function getNeighborIndices(index) {
    const r = Math.floor(index / cols);
    const c = index % cols;
    const orthogonal = [];
    const diagonal = [];

    if (c > 0) orthogonal.push(index - 1);
    if (c < cols - 1) orthogonal.push(index + 1);
    if (r > 0) orthogonal.push(index - cols);
    if (r < rows - 1) orthogonal.push(index + cols);

    if (r > 0 && c > 0) diagonal.push(index - cols - 1);
    if (r > 0 && c < cols - 1) diagonal.push(index - cols + 1);
    if (r < rows - 1 && c > 0) diagonal.push(index + cols - 1);
    if (r < rows - 1 && c < cols - 1) diagonal.push(index + cols + 1);

    return { orthogonal, diagonal };
  }

  function pickPatternAvoidingNeighbors(cellIndex, excludeIndices) {
    const { orthogonal, diagonal } = getNeighborIndices(cellIndex);
    const avoidIds = new Set(excludeIndices);
    const avoidFamilies = new Set();

    orthogonal.forEach((nIdx) => {
      const nCell = cells[nIdx];
      if (nCell && nCell.dataset.pattern !== undefined) {
        const p = Number(nCell.dataset.pattern);
        avoidIds.add(p);
        avoidFamilies.add(BG_TILES[p].family);
      }
    });

    diagonal.forEach((nIdx) => {
      const nCell = cells[nIdx];
      if (nCell && nCell.dataset.pattern !== undefined) {
        avoidIds.add(Number(nCell.dataset.pattern));
      }
    });

    let pool = [];
    for (let i = 0; i < parsedTemplates.length; i++) {
      if (!avoidIds.has(i) && !avoidFamilies.has(BG_TILES[i].family)) {
        pool.push(i);
      }
    }
    if (!pool.length) {
      for (let i = 0; i < parsedTemplates.length; i++) {
        if (!avoidIds.has(i)) pool.push(i);
      }
    }
    if (!pool.length) {
      for (let i = 0; i < parsedTemplates.length; i++) {
        if (!excludeIndices.includes(i)) pool.push(i);
      }
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function pickColorPair(avoidStrokes) {
    let strokePool = COLOR_VARS.filter((c) => !avoidStrokes.includes(c));
    if (!strokePool.length) strokePool = COLOR_VARS;
    const stroke = strokePool[Math.floor(Math.random() * strokePool.length)];
    const accentPool = COLOR_VARS.filter((c) => c !== stroke);
    const accent = accentPool[Math.floor(Math.random() * accentPool.length)];
    return { stroke, accent };
  }

  function applyColorPair(cell, pair) {
    cell.style.setProperty('--tile-stroke', pair.stroke);
    cell.style.setProperty('--tile-accent', pair.accent);
    cell.dataset.stroke = pair.stroke;
    cell.dataset.accent = pair.accent;
  }

  function createTileNode(idx) {
    return parsedTemplates[idx].cloneNode(true);
  }

  function buildGrid() {
    const tileSize = window.innerWidth < 768 ? 76 : 92;
    cols = Math.max(4, Math.ceil(window.innerWidth / tileSize) + 1);
    rows = Math.max(4, Math.ceil(window.innerHeight / tileSize) + 1);

    container.style.gridTemplateColumns = `repeat(${cols}, ${tileSize}px)`;
    container.style.gridAutoRows = `${tileSize}px`;
    cells = [];

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < rows * cols; i++) {
      const outer = document.createElement('div');
      outer.className = 'bg-tile-cell';

      const inner = document.createElement('div');
      inner.className = 'bg-tile-inner';
      inner.dataset.index = String(i);
      inner.dataset.busy = '0';

      outer.appendChild(inner);
      fragment.appendChild(outer);
      cells.push(inner);
    }

    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const pIdx = pickPatternAvoidingNeighbors(i, []);
      const rot = ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)];

      const { orthogonal } = getNeighborIndices(i);
      const neighborStrokes = orthogonal
        .map((nIdx) => cells[nIdx].dataset.stroke)
        .filter(Boolean);
      const pair = pickColorPair(neighborStrokes);

      cell.style.setProperty('--tile-rot', `${rot}deg`);
      cell.dataset.pattern = String(pIdx);
      cell.dataset.rot = String(rot);
      applyColorPair(cell, pair);
      cell.appendChild(createTileNode(pIdx));
    }

    container.replaceChildren(fragment);
    requestAnimationFrame(() => {
      container.classList.add('is-ready');
    });
  }

  // Action 1: Pure smooth 90-degree turning
  function turnRandomTiles() {
    if (document.hidden || cells.length === 0) return;

    const batchSize = window.innerWidth < 768 ? 3 : 5;
    const picked = new Set();
    let guard = 0;
    while (picked.size < Math.min(batchSize, cells.length) && guard < 28) {
      guard++;
      const cell = cells[Math.floor(Math.random() * cells.length)];
      if (cell.dataset.busy === '0') {
        picked.add(cell);
      }
    }

    picked.forEach((cell) => {
      cell.dataset.busy = '1';
      cell.classList.add('is-animating');
      const prevRot = Number(cell.dataset.rot);
      const delta = Math.random() < 0.5 ? 90 : -90;
      const nextRot = prevRot + delta;
      cell.dataset.rot = String(nextRot);
      cell.style.setProperty('--tile-rot', `${nextRot}deg`);

      setTimeout(() => {
        if (cell.isConnected) {
          cell.dataset.busy = '0';
          cell.classList.remove('is-animating');
        }
      }, 650);
    });
  }

  // Action 2: Separate clean crossfade shape swap
  function swapRandomTiles() {
    if (document.hidden || cells.length === 0) return;

    const batchSize = window.innerWidth < 768 ? 2 : 3;
    const picked = new Set();
    let guard = 0;
    while (picked.size < Math.min(batchSize, cells.length) && guard < 28) {
      guard++;
      const cell = cells[Math.floor(Math.random() * cells.length)];
      if (cell.dataset.busy === '0') {
        picked.add(cell);
      }
    }

    picked.forEach((cell) => {
      cell.dataset.busy = '1';
      cell.classList.add('is-animating', 'is-swapping');

      setTimeout(() => {
        if (!cell.isConnected) return;
        const cellIndex = Number(cell.dataset.index);
        const prevIdx = Number(cell.dataset.pattern);
        const nextIdx = pickPatternAvoidingNeighbors(cellIndex, [prevIdx]);

        const { orthogonal } = getNeighborIndices(cellIndex);
        const neighborStrokes = orthogonal
          .map((nIdx) => cells[nIdx].dataset.stroke)
          .filter(Boolean);
        const nextPair = pickColorPair(neighborStrokes);

        cell.dataset.pattern = String(nextIdx);
        applyColorPair(cell, nextPair);
        cell.replaceChildren(createTileNode(nextIdx));

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!cell.isConnected) return;
            cell.classList.remove('is-swapping');
            setTimeout(() => {
              if (cell.isConnected) {
                cell.dataset.busy = '0';
                cell.classList.remove('is-animating');
              }
            }, 260);
          });
        });
      }, 230);
    });
  }

  buildGrid();

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncAnimationLoop() {
    if (turnInterval) {
      clearInterval(turnInterval);
      turnInterval = null;
    }
    if (swapInterval) {
      clearInterval(swapInterval);
      swapInterval = null;
    }
    if (!motionQuery.matches) {
      turnInterval = setInterval(turnRandomTiles, 420);
      swapInterval = setInterval(swapRandomTiles, 750);
    }
  }

  syncAnimationLoop();
  motionQuery.addEventListener('change', syncAnimationLoop);

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildGrid, 180);
  }, { passive: true });
}