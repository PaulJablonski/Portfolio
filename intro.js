/* ══════════════════════════════════════════════
   INTRO
   A URL bar types "pauljablonski.com", pauses as if it's about to load, then
   keeps going: "pauljablonski.computerengineer". The bar then flies into the
   name in the nav while the page fades in. Any scroll, key or click skips it.
   ══════════════════════════════════════════════ */
(function () {
  const root = document.documentElement;
  const overlay = document.getElementById('intro');
  const pill = document.getElementById('introPill');
  const text = document.getElementById('introText');
  if (!root.classList.contains('intro') || !overlay || !pill || !text) return;

  root.dataset.introStarted = '';
  window.scrollTo(0, 0);

  const BASE = 'pauljablonski.com';
  const MORE = 'puterengineer';

  const baseNode = document.createTextNode('');
  const moreNode = document.createElement('span');
  moreNode.className = 'intro-suffix';
  text.append(baseNode, moreNode);

  // Size the bar to the finished address, so the text fills it by the end
  function fitPill() {
    baseNode.textContent = BASE;
    moreNode.textContent = MORE;
    pill.style.width = '';
    pill.style.width = 'max-content';
    const w = Math.ceil(pill.scrollWidth) + 22;  // room for the caret
    pill.style.width = Math.min(w, window.innerWidth - 40) + 'px';
    baseNode.textContent = '';
    moreNode.textContent = '';
    pill.classList.add('is-fitted');
  }

  let skipped = false;
  let finished = false;
  const wait = ms => new Promise(r => setTimeout(r, skipped ? 0 : ms));
  const jitter = (min, max) => min + Math.random() * (max - min);

  async function type(node, str, min, max) {
    pill.classList.add('is-typing');
    for (const ch of str) {
      if (skipped) break;
      node.textContent += ch;
      // a slightly longer beat after the dot, like a real typist
      await wait(ch === '.' ? jitter(110, 150) : jitter(min, max));
    }
    pill.classList.remove('is-typing');
  }

  function targetEl() {
    const candidates = document.querySelectorAll('.side-nav .site-name, .mobile-topbar .topbar-name');
    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return el;
    }
    return null;
  }

  function leave() {
    if (finished) return;
    finished = true;
    removeSkip();

    baseNode.textContent = BASE;
    moreNode.textContent = MORE;

    overlay.classList.add('is-leaving');
    const from = pill.getBoundingClientRect();
    pill.style.animation = 'none';
    pill.style.opacity = '1';

    // Reveal the page underneath
    root.classList.remove('intro');
    document.dispatchEvent(new Event('intro:done'));

    const target = targetEl();
    const fly = () => {
      pill.style.transition =
        'transform 0.9s cubic-bezier(0.65, 0, 0.25, 1), opacity 0.6s ease 0.35s, border-radius 0.9s ease';
      if (target) {
        // The nav fades in from 15px lower, so aim where it will settle
        const to = target.getBoundingClientRect();
        const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
        const dy = (to.top - 15 + to.height / 2) - (from.top + from.height / 2);
        const sx = (to.width + 24) / from.width;
        const sy = (to.height + 14) / from.height;
        pill.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      } else {
        pill.style.transform = 'scale(0.9)';
      }
      pill.style.opacity = '0';
    };

    // Text fades first so it isn't squashed by the scale
    text.style.opacity = '0';
    pill.querySelector('.intro-caret').style.opacity = '0';
    if (skipped) {
      pill.style.transition = 'opacity 0.35s ease';
      pill.style.opacity = '0';
    } else {
      setTimeout(() => requestAnimationFrame(fly), 180);
    }

    setTimeout(() => {
      overlay.classList.remove('is-leaving');
      overlay.remove();
    }, 1400);
  }

  function skip() {
    if (finished) return;
    skipped = true;
    leave();
  }

  const skipEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  skipEvents.forEach(e => window.addEventListener(e, skip, { passive: true }));
  function removeSkip() {
    skipEvents.forEach(e => window.removeEventListener(e, skip));
  }

  (async function run() {
    // Measure with the real font, but don't wait on a slow network for it
    const fontLoad = document.fonts && document.fonts.load
      ? document.fonts.load('600 22px Inter', BASE + MORE) : null;
    await Promise.race([fontLoad, new Promise(r => setTimeout(r, 900))]);
    fitPill();
    await wait(320);              // pill fades in, caret blinks
    await type(baseNode, BASE, 30, 55);
    await wait(420);              // "...is it going to load?"
    await type(moreNode, MORE, 24, 45);
    await wait(450);
    leave();
  })();
})();
