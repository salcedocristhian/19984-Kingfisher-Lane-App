// King Fisher Studio 2.4: 3D-first behaviour. Hides chrome while the model is being moved, compacts the build player.
(() => {
  const B = document.body, $ = (s, r) => (r || document).querySelector(s);
  // 1) chrome fades while a finger is orbiting the model
  const cv = $('.stage canvas') || $('canvas'); let ot = 0;
  if (cv) { cv.addEventListener('pointerdown', () => { clearTimeout(ot); ot = setTimeout(() => B.classList.add('kf-orbit'), 180); });
    const up = () => { clearTimeout(ot); ot = setTimeout(() => B.classList.remove('kf-orbit'), 700); }; ['pointerup', 'pointercancel', 'pointerleave'].forEach(e => cv.addEventListener(e, up)); }
  // 2) build player: stage label as a short toast, counter, extra controls behind one button, idle collapse
  const bar = $('#playBar'); if (bar) {
    const lab = $('.pt b', bar), pn = $('#pbN'), pp = $('.pp', bar), pm = $('.pm', bar); let st = 0, it = 0, last = '';
    const say = () => { bar.classList.add('say'); clearTimeout(st); st = setTimeout(() => bar.classList.remove('say'), 2600); };
    const wake = () => { bar.classList.remove('mini'); clearTimeout(it); it = setTimeout(() => { if (!bar.classList.contains('more') && pp && pp.dataset.s !== 'play') bar.classList.add('mini'); }, 3500); };
    new MutationObserver(() => { const t = lab.textContent; if (t === last) return; last = t; const m = /Stage (\d+) of (\d+)/.exec(t); if (m && pn) pn.textContent = m[1] + '/' + m[2]; lab.textContent = t.replace(/^Stage \d+ of \d+\.\s*/, ''); last = lab.textContent; say(); wake(); }).observe(lab, { childList: true, characterData: true, subtree: true });
    new MutationObserver(() => { if (!bar.hidden) { bar.classList.remove('more'); wake(); } }).observe(bar, { attributes: true, attributeFilter: ['hidden'] });
    ['pointerdown', 'input'].forEach(e => bar.addEventListener(e, () => { wake(); }, true));
    if (pm) pm.addEventListener('click', () => { bar.classList.toggle('more'); wake(); });
    // double tap on the model pauses or resumes the build
    let lt = 0; if (cv) cv.addEventListener('pointerup', (e) => { if (!B.classList.contains('playing')) return; const n = performance.now(); if (n - lt < 320) { pp && pp.click(); say(); wake(); lt = 0; } else lt = n; });
  }
  // 3) stage card: tap the text to read the description
  document.querySelectorAll('.kf22-card > div').forEach(d => d.addEventListener('click', () => d.parentElement.classList.toggle('open')));
  // 4) MEP chooser closes on any outside tap
  document.addEventListener('click', (e) => { const m = document.getElementById('kfMepMenu'); if (m && !m.hidden && !m.contains(e.target)) m.hidden = true; });
})();
