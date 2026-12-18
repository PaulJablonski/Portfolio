/* ══════════════════════════════════════════════
   HOME: a still scatter of project tiles, each linking to its own page.
   Reads PROJECT_LIST / PROJECT_DATA from projects-data.js. The tiles sit in
   fixed spots (no animation loop); story.js fades them in one by one.
   Must load before story.js so the tiles are part of the scene's reveal.
   ══════════════════════════════════════════════ */
(function () {
  const box = document.getElementById('homeScatter');
  if (!box || typeof PROJECT_LIST === 'undefined') return;

  // Personal and school projects; the work scene just before covers the rest
  const items = PROJECT_LIST.filter(p => p.cat !== 'work').slice(0, 7);

  // left %, top %, width %, rotation (deg)
  const SLOTS = [
    [ 1,  3, 38, -3.5],
    [42,  0, 30,  2.5],
    [73, 10, 27, -2  ],
    [ 4, 42, 30,  2  ],
    [37, 37, 34, -1.5],
    [73, 48, 27,  3  ],
    [20, 72, 32, -2  ],
  ];

  items.forEach((item, i) => {
    const d = PROJECT_DATA[item.key];
    if (!d) return;
    const slot = SLOTS[i % SLOTS.length];

    const spot = document.createElement('div');       // positioned; story.js animates this
    spot.className = 'hs-spot';
    spot.setAttribute('data-r', '');
    spot.style.left = slot[0] + '%';
    spot.style.top = slot[1] + '%';
    spot.style.width = slot[2] + '%';
    spot.style.zIndex = String(20 - i);

    const a = document.createElement('a');            // rotated; straightens on hover
    a.className = 'hs-tile';
    a.href = 'project.html?p=' + encodeURIComponent(item.key);
    a.style.setProperty('--rot', slot[3] + 'deg');

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';

    const t = document.createElement('span');
    t.className = 'hs-title';
    t.textContent = d.title;

    a.append(img, t);
    spot.appendChild(a);
    box.appendChild(spot);
  });
})();
