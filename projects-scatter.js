/* ══════════════════════════════════════════════
   PROJECT SCATTER + EXPERIENCE PROJECT LINKS
   Loaded after the inline PROJECT_DATA / openDetail script in index.html.

   - PROJECT_META gives every project a category (personal / school / work),
     a preview image and a one-line summary for the scatter tiles.
   - Work projects (previously the Experience carousel) are added to
     PROJECT_DATA here, so they open in the same detail panel.
   - EXP_PROJECTS lists which work projects belong to which job.
══════════════════════════════════════════════ */

const CATEGORY_LABELS = { personal: 'Personal', school: 'School', work: 'Work' };

/* ── Work projects (from the old Experience carousel) ── */
function workBody(overview, img, alt, caption) {
  return `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>${overview}</p>
    </div>
    <figure class="expand-figure full-width">
      <img src="${img}" alt="${alt}">
      <figcaption>${caption}</figcaption>
    </figure>`;
}

Object.assign(PROJECT_DATA, {
  aurorax4c: {
    title: 'AuroraX4-C Corneal OCT',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['SolidWorks', 'Optomechanics', 'Enclosure Design'],
    body: workBody(
      'AuroraX4-C is Opticent\u2019s human corneal OCT imaging system. I designed its new sample arm, mounting frame, enclosure shell, and fixation light, shaping both its optomechanics and its form.',
      'experience/opticent-a.webp', 'AuroraX4-C corneal OCT render', 'AuroraX4-C, corneal OCT imaging system')
  },
  aurorax5r: {
    title: 'AuroraX5-R Retinal OCT (Proposed)',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['SolidWorks', 'System Layout', 'Footprint Reduction'],
    body: workBody(
      'A proposed redesign of our retinal OCT system, consolidated onto a single height-adjustable table to shrink its footprint and reduce shipping, travel, and overall costs.',
      'experience/opticent-b.webp', 'Proposed AuroraX5-R retinal OCT render', 'Proposed AuroraX5-R on a single height-adjustable table')
  },
  halom400: {
    title: 'HaloM400 Metrology System',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['System Design', 'Power', 'Cooling', 'Enclosure Design'],
    body: workBody(
      'HaloM400 is Opticent\u2019s newly developed metrology system. I led the overall system design outside the optics: power management, cooling, enclosure, and I/O.',
      'experience/opticent-c.webp', 'HaloM400 metrology system render', 'HaloM400 metrology system')
  },
  opticentweb: {
    title: 'Opticent Website',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['HTML', 'CSS', 'Analytics'],
    body: workBody(
      'I replaced our outdated Wix site with a custom HTML/CSS static site, adding trackable metrics and greater control over customer interactions.',
      'experience/opticent-d.webp', 'Opticent website screenshot', 'The new Opticent website')
  },
  opticentlogos: {
    title: 'Product Logo Redesigns',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['Branding', 'Graphic Design'],
    body: workBody(
      'As part of leading the company\u2019s rebrand, I refreshed our product logos for a more professional, memorable identity. It is also a showcase of how much I enjoy design.',
      'experience/opticent-e.webp', 'Opticent product logo redesigns', 'Refreshed product logos')
  },
  nuretina: {
    title: 'Closed-Loop Retinal Stimulation Platform',
    icon: 'icons/NU.svg',
    date: 'Northwestern University · Research Technologist II',
    github: '',
    tags: ['CAD', 'Zemax', 'Optomechanics'],
    body: workBody(
      'A DMD and tunable-lens optical setup that delivers fundus camera-verified patterned stimuli to the living mouse retina at 6.7 \u03bcm resolution. I modeled and rendered the setup to help visualize and document it.',
      'experience/northwestern-a.webp', 'Render of the closed-loop retinal stimulation platform', 'My render of the DMD and tunable-lens optical setup')
  }
});

/* ── Scatter metadata. Order here is the scatter order (mixed on purpose). ── */
const PROJECT_META = [
  { key: 'eido',          cat: 'school',   img: 'previews/eido.webp',            featured: true },
  { key: 'aurorax4c',     cat: 'work',     img: 'experience/opticent-a.webp' },
  { key: 'granular',      cat: 'school',   img: 'previews/granular.png' },
  { key: 'nuretina',      cat: 'work',     img: 'experience/northwestern-a.webp' },
  { key: 'cattoy',        cat: 'school',   img: 'previews/cattoy.png' },
  { key: 'halom400',      cat: 'work',     img: 'experience/opticent-c.webp' },
  { key: 'security',      cat: 'school',   img: 'previews/security.png' },
  { key: 'handwriting',   cat: 'personal', img: 'previews/handwriting.png' },
  { key: 'aurorax5r',     cat: 'work',     img: 'experience/opticent-b.webp' },
  { key: 'harmonics',     cat: 'school',   img: 'previews/harmonics.png' },
  { key: 'opticentweb',   cat: 'work',     img: 'experience/opticent-d.webp' },
  { key: 'fpga',          cat: 'school',   img: 'previews/fpga.png' },
  { key: 'opticentlogos', cat: 'work',     img: 'experience/opticent-e.webp' }
];

/* Which work projects each Experience entry links to */
const EXP_PROJECTS = {
  opticent:     ['aurorax4c', 'aurorax5r', 'halom400', 'opticentweb', 'opticentlogos'],
  northwestern: ['nuretina']
};

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Open the detail panel so it grows out of the element that was clicked ── */
function openProjectFrom(key, fromEl) {
  openDetail(key);
  const panel = document.querySelector('#projectDetail .detail-panel');
  if (!panel || !fromEl || REDUCED_MOTION) return;

  const a = fromEl.getBoundingClientRect();
  panel.style.transition = 'none';
  panel.style.transform = 'none';
  const b = panel.getBoundingClientRect();
  const sx = a.width / b.width, sy = a.height / b.height;
  const dx = (a.left + a.width / 2) - (b.left + b.width / 2);
  const dy = (a.top + a.height / 2) - (b.top + b.height / 2);
  panel.style.transformOrigin = 'center center';
  panel.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
  panel.getBoundingClientRect(); // commit the start state

  // openDetail adds .detail-open two frames from now; expand in the same frame
  requestAnimationFrame(() => requestAnimationFrame(() => {
    panel.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
    panel.style.transform = 'none';
    setTimeout(() => {
      panel.style.transition = '';
      panel.style.transform = '';
      panel.style.transformOrigin = '';
    }, 520);
  }));
}

/* Small deterministic random from a string, so the scatter is stable between visits */
function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

/* ══════════════ Scatter ══════════════ */
(function () {
  const scatter = document.getElementById('projScatter');
  const filters = document.getElementById('projFilters');
  if (!scatter) return;

  let current = 'all';

  // Build tiles
  const tiles = PROJECT_META.map(m => {
    const d = PROJECT_DATA[m.key];
    const rnd = seeded(m.key);
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'ps-tile' + (m.featured ? ' is-featured' : '');
    tile.dataset.key = m.key;
    tile.dataset.cat = m.cat;
    tile.setAttribute('aria-label', `${d.title}, ${CATEGORY_LABELS[m.cat]} project`);
    tile.style.setProperty('--rot', `${(rnd() * 2 - 1) * 2.4}deg`);
    tile.style.setProperty('--bob-delay', `${-rnd() * 6}s`);
    tile.style.setProperty('--bob-dur', `${5.5 + rnd() * 3}s`);
    tile._rnd = [rnd(), rnd(), rnd()];

    const float = document.createElement('span');
    float.className = 'ps-float';
    const card = document.createElement('span');
    card.className = 'ps-card';

    const img = document.createElement('img');
    img.src = m.img; img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';

    const cat = document.createElement('span');
    cat.className = 'ps-cat';
    cat.textContent = CATEGORY_LABELS[m.cat];

    const meta = document.createElement('span');
    meta.className = 'ps-meta';
    const title = document.createElement('span');
    title.className = 'ps-title';
    title.textContent = d.title;
    const sub = document.createElement('span');
    sub.className = 'ps-sub';
    sub.textContent = m.cat === 'work' ? d.date.split(' · ')[0] : d.date;
    meta.append(title, sub);

    if (m.featured) {
      const badge = document.createElement('span');
      badge.className = 'featured-badge ps-badge';
      badge.textContent = 'Featured';
      card.appendChild(badge);
    }
    card.append(img, cat, meta);
    float.appendChild(card);
    tile.appendChild(float);
    tile.addEventListener('click', () => openProjectFrom(m.key, card));
    scatter.appendChild(tile);
    return tile;
  });

  // Filter buttons with counts
  if (filters) {
    filters.querySelectorAll('[data-filter]').forEach(btn => {
      const f = btn.dataset.filter;
      const n = f === 'all' ? PROJECT_META.length : PROJECT_META.filter(m => m.cat === f).length;
      const count = btn.querySelector('.pf-count');
      if (count) count.textContent = n;
      btn.addEventListener('click', () => {
        current = f;
        filters.querySelectorAll('[data-filter]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on);
        });
        layout();
      });
    });
  }

  function layout() {
    const W = scatter.clientWidth;
    if (!W) return;
    const cols = W >= 1000 ? 4 : W >= 640 ? 3 : 2;
    const cellW = W / cols;
    const cellH = cellW * 0.78;
    const taken = [];                       // taken[row][col]
    const isFree = (r, c, sw, sh) => {
      if (c + sw > cols) return false;
      for (let y = r; y < r + sh; y++)
        for (let x = c; x < c + sw; x++)
          if (taken[y] && taken[y][x]) return false;
      return true;
    };
    const take = (r, c, sw, sh) => {
      for (let y = r; y < r + sh; y++) {
        taken[y] = taken[y] || [];
        for (let x = c; x < c + sw; x++) taken[y][x] = true;
      }
    };

    let bottom = 0;
    tiles.forEach(tile => {
      const show = current === 'all' || tile.dataset.cat === current;
      tile.classList.toggle('is-hidden', !show);
      tile.tabIndex = show ? 0 : -1;
      if (!show) return;

      const big = tile.classList.contains('is-featured');
      const sw = big ? 2 : 1, sh = big ? 2 : 1;
      let r = 0, c = 0;
      for (;; r++) {
        let found = false;
        for (c = 0; c < cols; c++) if (isFree(r, c, sw, sh)) { found = true; break; }
        if (found) break;
      }
      take(r, c, sw, sh);

      const [r1, r2, r3] = tile._rnd;
      const scale = big ? 0.94 : 0.8 + r1 * 0.12;   // tile size within its cell
      const boxW = cellW * sw, boxH = cellH * sh;
      const w = boxW * scale;
      const h = Math.min(w * 0.72, boxH * 0.94);
      const x = c * cellW + (boxW - w) * r2;
      const y = r * cellH + (boxH - h) * r3;
      tile.style.width = `${w}px`;
      tile.style.height = `${h}px`;
      tile.style.setProperty('--x', `${x}px`);
      tile.style.setProperty('--y', `${y}px`);
      bottom = Math.max(bottom, (r + sh) * cellH);
    });
    scatter.style.height = `${bottom}px`;
  }

  new ResizeObserver(layout).observe(scatter);
  layout();
  // Turn on movement transitions only after the first placement
  requestAnimationFrame(() => requestAnimationFrame(() => scatter.classList.add('is-ready')));
})();

/* ══════════════ Experience: job selector + linked work projects ══════════════ */
(function () {
  const root = document.querySelector('.exp-showcase');
  if (!root) return;
  const jobs  = root.querySelectorAll('.exp-job');
  const panes = root.querySelectorAll('.exp-pane');
  const list  = root.querySelector('.exp-work-list');
  const label = root.querySelector('.exp-work-label');
  let job = null;

  function renderProjects() {
    const keys = EXP_PROJECTS[job] || [];
    list.replaceChildren();
    list.classList.toggle('is-single', keys.length === 1);
    list.classList.toggle('is-odd', keys.length > 1 && keys.length % 2 === 1);
    if (label) label.textContent = `${keys.length} project${keys.length === 1 ? '' : 's'}`;

    keys.forEach((key, i) => {
      const d = PROJECT_DATA[key];
      const m = PROJECT_META.find(p => p.key === key);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'exp-work-card';
      card.style.setProperty('--i', i);

      const thumb = document.createElement('span');
      thumb.className = 'exp-work-thumb';
      const img = document.createElement('img');
      img.src = m ? m.img : ''; img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';
      thumb.appendChild(img);

      const text = document.createElement('span');
      text.className = 'exp-work-text';
      const t = document.createElement('span');
      t.className = 'exp-work-title';
      t.textContent = d.title;
      const open = document.createElement('span');
      open.className = 'exp-work-open';
      open.textContent = 'View project';
      text.append(t, open);

      card.append(thumb, text);
      card.addEventListener('click', () => openProjectFrom(key, card));
      list.appendChild(card);
    });
  }

  function selectJob(key) {
    if (key === job) return;
    job = key;
    jobs.forEach(b => {
      const on = b.dataset.job === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on);
    });
    panes.forEach(p => p.classList.toggle('is-active', p.dataset.job === key));
    renderProjects();
  }

  // Hover selects on desktop; click/tap and keyboard focus work everywhere.
  jobs.forEach(b => {
    b.addEventListener('mouseenter', () => selectJob(b.dataset.job));
    b.addEventListener('focus',      () => selectJob(b.dataset.job));
    b.addEventListener('click',      () => selectJob(b.dataset.job));
  });

  selectJob((root.querySelector('.exp-job.is-active') || jobs[0]).dataset.job);
})();
