/* ══════════════════════════════════════════════
   PROJECT GRID (projects.html) + EXPERIENCE PROJECT LINKS (experience.html)
   Needs projects-data.js loaded first.
══════════════════════════════════════════════ */

function projectUrl(key) {
  return `project.html?p=${encodeURIComponent(key)}`;
}

/* One card: the full preview image on top, title + one-line summary below */
function buildProjectCard(item, opts = {}) {
  const d = PROJECT_DATA[item.key];
  const shell = document.createElement('div');
  shell.className = 'pg-shell';

  const a = document.createElement('a');
  a.className = 'pg-card';
  a.href = projectUrl(item.key);

  const img = document.createElement('img');
  img.className = 'pg-img';
  img.src = item.img;
  img.alt = d.title;
  img.loading = 'lazy';
  img.decoding = 'async';

  // Whole image, uncropped, over a soft blurred copy of itself (fills the letterbox)
  const frame = document.createElement('div');
  frame.className = 'pg-frame';
  frame.style.setProperty('--bg', `url("${item.img}")`);
  frame.appendChild(img);

  const content = document.createElement('div');
  content.className = 'pg-content';
  if (opts.showCategory) {
    const cat = document.createElement('span');
    cat.className = 'pg-cat';
    cat.textContent = CATEGORY_LABELS[item.cat];
    content.appendChild(cat);
  }
  const h = document.createElement('h3');
  h.textContent = d.title;
  const p = document.createElement('p');
  p.textContent = item.summary;
  content.append(h, p);

  a.append(frame, content);
  shell.appendChild(a);

  // Soft light that follows the cursor around the card's border
  shell.addEventListener('pointermove', e => {
    const r = shell.getBoundingClientRect();
    shell.style.setProperty('--mx', `${e.clientX - r.left}px`);
    shell.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  return shell;
}

/* ── Projects page grid with category pills ── */
(function () {
  const grid = document.getElementById('projGrid');
  if (!grid) return;
  const pills = document.querySelectorAll('#projFilters [data-filter]');

  const tiles = PROJECT_LIST.map(item => {
    const tile = buildProjectCard(item, { showCategory: true });
    tile.dataset.cat = item.cat;
    tile.dataset.key = item.key;
    grid.appendChild(tile);
    return tile;
  });

  // projects.html?job=opticent shows only that job's projects (linked from Experience)
  const params = new URLSearchParams(location.search);
  let jobKeys = EXP_PROJECTS[params.get('job')] || null;
  const jobNote = document.getElementById('projJobNote');
  if (jobKeys && jobNote) {
    jobNote.hidden = false;
    const name = jobNote.querySelector('.pg-job-name');
    if (name) name.textContent = EXP_JOB_NAMES[params.get('job')] || params.get('job');
  }

  function apply(filter, animate) {
    let n = 0;
    tiles.forEach(t => {
      const show = (filter === 'all' || t.dataset.cat === filter) &&
                   (!jobKeys || jobKeys.includes(t.dataset.key));
      t.hidden = !show;
      if (show && animate) {
        t.classList.remove('pg-in');
        void t.offsetWidth;           // restart the fade-up
        t.style.animationDelay = `${Math.min(n, 8) * 40}ms`;
        t.classList.add('pg-in');
      }
      if (show) n++;
    });
    pills.forEach(b => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
  }

  function clearJob() {
    if (!jobKeys) return;
    jobKeys = null;
    if (jobNote) jobNote.hidden = true;
    const url = new URL(location.href);
    url.searchParams.delete('job');
    history.replaceState(null, '', url);
  }
  if (jobNote) jobNote.querySelector('button')?.addEventListener('click', () => { clearJob(); apply('all', true); });

  pills.forEach(b => b.addEventListener('click', () => {
    clearJob();
    const f = b.dataset.filter;
    apply(f, true);
    // Keep the filter in the address so it survives back/forward and can be linked
    const url = new URL(location.href);
    if (f === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', f);
    history.replaceState(null, '', url);
  }));

  const start = params.get('cat');
  apply(jobKeys ? 'work' : (CATEGORY_LABELS[start] ? start : 'all'), true);
})();

/* ── Experience page: fill in each job card's project count ── */
document.querySelectorAll('.xp-card[data-job]').forEach(card => {
  const n = (EXP_PROJECTS[card.dataset.job] || []).length;
  const el = card.querySelector('.xp-count');
  if (el) el.textContent = `${n} project${n === 1 ? '' : 's'}`;
});
