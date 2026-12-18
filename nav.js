/* ── Mobile dropdown nav (each link is its own page) ── */
(function () {
  const trigger = document.getElementById('dropdownTrigger');
  const menu    = document.getElementById('dropdownMenu');
  if (!trigger || !menu) return;

  function close() {
    menu.classList.remove('open');
    trigger.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
  }

  trigger.addEventListener('click', function (e) {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    trigger.classList.toggle('open', isOpen);
    trigger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
