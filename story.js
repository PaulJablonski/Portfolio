/* ══════════════════════════════════════════════
   HOME STORY
   The home section is a tall track with a sticky stage. How far you've
   scrolled down the track picks the scene on stage. The outgoing scene fades
   up and away, then the next one's pieces rise in one after another. Scenes
   with a card stack hold still while their images swipe past.
   ══════════════════════════════════════════════ */
(function () {
  const section = document.getElementById('home');
  if (!section || !section.classList.contains('story')) return;

  const root   = document.documentElement;
  const scenes = Array.from(section.querySelectorAll('.story-scene'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const OUT_Y   = -44;   // px the outgoing scene drifts up
  const IN_Y    = 36;    // px incoming pieces start below
  const FADE    = 0.38;  // viewport heights of scroll spent fading a scene out (or in)
  const GAP     = 0.04;  // empty beat between the two, so they never overlap
  const STAGGER = 0.09;  // delay between pieces of an incoming scene (in fade units)

  // Scene layout along the track, in viewport heights
  let pos = 0;
  const spans = scenes.map(el => {
    const d = parseFloat(el.dataset.distance) || 1;
    const s = { el, start: pos, end: pos + d, parts: Array.from(el.querySelectorAll('[data-r]')) };
    const stack = el.querySelector('[data-cards]');
    if (stack) {
      s.cards = Array.from(stack.children);
      s.dots = Array.from(el.querySelectorAll('.card-dots span'));
    }
    pos += d;
    return s;
  });
  const total = pos;
  section.style.setProperty('--story-length', String(total));

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease  = t => 1 - Math.pow(1 - t, 3);
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  let target = 0, current = 0, running = false;
  let reveal = 1;          // 0 → 1 entrance of the first scene after the intro

  function readScroll() {
    const vh = window.innerHeight;
    const travel = Math.max(1, section.offsetHeight - vh);
    target = clamp((window.scrollY - section.offsetTop) / travel, 0, 1) * total;
  }

  function setParts(parts, vis) {
    const span = 1 + STAGGER * Math.max(0, parts.length - 1);
    parts.forEach((el, k) => {
      const t = ease(clamp(vis * span - k * STAGGER, 0, 1));
      el.style.opacity = String(t);
      el.style.transform = t >= 1 ? '' : `translate3d(0, ${IN_Y * (1 - t)}px, 0)`;
    });
  }

  function setCards(s, p) {
    if (!s.cards) return;
    const n = s.cards.length;
    // progress through the scene's still part → which card is up
    const inner = clamp((p - s.start - FADE) / Math.max(0.01, (s.end - s.start) - 2 * FADE), 0, 1);
    const raw = inner * (n - 1);
    const base = Math.min(n - 2, Math.floor(raw));
    const a = n > 1 ? base + smooth(0.3, 0.7, raw - base) : 0;
    s.cards.forEach((card, k) => {
      const o = k - a;   // 0: on show, -1: just left, +1: up next
      // Only the current image is visible at rest. During a change the old
      // one slides out left as the new one slides in from the right, with a
      // short cross-fade, so you never see one image sitting under another.
      const op = clamp(1 - Math.abs(o) * 1.8, 0, 1);
      card.style.opacity = String(op);
      // 'inherit', not 'visible': a visible child would show through its
      // hidden scene (the faded image behind the hero when scrolling back up)
      card.style.visibility = op > 0.001 ? 'inherit' : 'hidden';
      card.style.transform = `translate3d(${o * 14}%, 0, 0)`;
      card.style.zIndex = String(o <= 0 ? 2 : 1);
    });
    const on = Math.round(a);
    s.dots.forEach((d, k) => d.classList.toggle('is-on', k === on));
  }

  function render(p) {
    spans.forEach((s, i) => {
      const first = i === 0, last = i === spans.length - 1;
      let vis = 1, leaving = false;
      if (!last && p > s.end - FADE - GAP) {
        vis = 1 - clamp((p - (s.end - FADE - GAP)) / FADE, 0, 1);
        leaving = true;
      } else if (!first && p < s.start + FADE + GAP) {
        vis = clamp((p - (s.start + GAP)) / FADE, 0, 1);
      }
      if (first && !leaving) vis = Math.min(vis, reveal);

      const el = s.el;
      if (vis <= 0.001) {
        el.style.visibility = 'hidden';
        el.classList.remove('is-current');
        return;
      }
      el.style.visibility = 'visible';
      el.classList.toggle('is-current', vis > 0.5);

      if (leaving) {
        const e = ease(1 - vis);
        el.style.opacity = String(1 - e);
        el.style.transform = `translate3d(0, ${OUT_Y * e}px, 0)`;
        setParts(s.parts, 1);
      } else {
        el.style.opacity = '1';
        el.style.transform = '';
        setParts(s.parts, vis);
      }
      setCards(s, p);
    });
  }

  function frame() {
    const diff = target - current;
    current = Math.abs(diff) < 0.0005 ? target : current + diff * 0.16;
    render(current);
    if (current !== target) requestAnimationFrame(frame);
    else running = false;
  }

  function kick() {
    if (reduce.matches) return;
    readScroll();
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  function playReveal() {
    const t0 = performance.now();
    const DUR = 1300;
    (function step(now) {
      reveal = clamp((now - t0) / DUR, 0, 1);
      render(current);
      if (reveal < 1) requestAnimationFrame(step);
    })(t0);
  }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);

  if (reduce.matches) return;   // CSS shows the scenes stacked and static

  readScroll();
  current = target;
  if (root.classList.contains('intro')) {
    reveal = 0;
    render(current);
    document.addEventListener('intro:done', playReveal, { once: true });
  } else {
    reveal = 0;
    render(current);
    requestAnimationFrame(playReveal);
  }
})();
