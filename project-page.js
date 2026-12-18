/* ══════════════════════════════════════════════
   SINGLE PROJECT PAGE (project.html?p=<key>)
   Needs projects-data.js loaded first.
══════════════════════════════════════════════ */
(function () {
  const root = document.getElementById('projectPage');
  if (!root) return;

  const key  = new URLSearchParams(location.search).get('p');
  const data = PROJECT_DATA[key];
  const item = PROJECT_LIST.find(p => p.key === key);

  if (!data || !item) {
    root.innerHTML = '<p class="pp-missing">That project wasn\u2019t found. <a href="projects.html">See all projects</a></p>';
    return;
  }

  document.title = `${data.title} - Paul Jablonski`;

  const $ = sel => root.querySelector(sel);
  $('.pp-back').href = `projects.html?cat=${item.cat}`;
  $('.pp-back-label').textContent = `${CATEGORY_LABELS[item.cat]} projects`;
  $('.pp-title').textContent = data.title;
  $('.pp-summary').textContent = item.summary;
  $('.pp-tags').replaceChildren(...data.tags.map(t => {
    const s = document.createElement('span');
    s.className = 'skill-chip';
    s.textContent = t;
    return s;
  }));
  $('.pp-meta').textContent = [data.date, CATEGORY_LABELS[item.cat], data.credits].filter(Boolean).join('  \u00b7  ');

  const gh = $('.pp-github');
  if (data.github) gh.href = data.github; else gh.remove();

  // Project write-ups are trusted HTML that lives in projects-data.js
  const body = $('.pp-body');
  body.innerHTML = data.body;
  body.querySelectorAll('img').forEach(img => { img.decoding = 'async'; img.loading = 'lazy'; });

  // Previous / next project, in grid order
  const i = PROJECT_LIST.indexOf(item);
  const prev = PROJECT_LIST[(i - 1 + PROJECT_LIST.length) % PROJECT_LIST.length];
  const next = PROJECT_LIST[(i + 1) % PROJECT_LIST.length];
  const setLink = (sel, p) => {
    const a = $(sel);
    a.href = projectUrl(p.key);
    a.querySelector('.pp-step-title').textContent = PROJECT_DATA[p.key].title;
  };
  setLink('.pp-prev', prev);
  setLink('.pp-next', next);
})();
