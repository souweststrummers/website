/* Christmas break notice — popup on first visit + small twinkling tree.
   Auto-hides after END_DATE. To reuse next year, update the dates and text below. */
(function () {
  const LAST_NIGHT = 'Thursday 17 December';
  const RETURN_NIGHT = 'Thursday 7 January';
  const END_DATE = new Date(2027, 0, 8); // stop showing from 8 Jan 2027
  const SEEN_KEY = 'xmas-2026-notice-seen';

  if (new Date() >= END_DATE) return;

  const COLOURS = ['#ff3b3b', '#ffd23f', '#3bd16f', '#3b9dff', '#ff7af0', '#ff9f1c'];

  function treeSvg(size) {
    const lights = [
      [50, 34], [42, 46], [58, 48], [36, 60], [50, 62], [64, 58],
      [30, 76], [44, 78], [58, 76], [70, 74], [38, 92], [52, 94], [66, 90]
    ];
    const dots = lights.map(([x, y], i) =>
      `<circle class="xmas-light" cx="${x}" cy="${y}" r="3.2" style="--d:${(i * 0.37) % 2.2}s;--c1:${COLOURS[i % 6]};--c2:${COLOURS[(i + 2) % 6]};--c3:${COLOURS[(i + 4) % 6]}"/>`
    ).join('');
    return `<svg width="${size}" height="${size * 1.15}" viewBox="0 0 100 115" aria-hidden="true">
      <rect x="44" y="100" width="12" height="13" rx="2" fill="#7a4a24"/>
      <polygon points="50,22 70,52 30,52" fill="#1e8a43"/>
      <polygon points="50,36 78,72 22,72" fill="#197a3a"/>
      <polygon points="50,52 86,102 14,102" fill="#156b33"/>
      <polygon class="xmas-star" points="50,6 54,16 65,16 56,22 59,33 50,26 41,33 44,22 35,16 46,16" fill="#ffd23f"/>
      ${dots}
    </svg>`;
  }

  const css = `
  .xmas-light{animation:xmas-twinkle 2.2s infinite steps(1);animation-delay:var(--d);fill:var(--c1)}
  @keyframes xmas-twinkle{
    0%{fill:var(--c1);opacity:1;filter:drop-shadow(0 0 2px var(--c1))}
    33%{fill:var(--c2);opacity:.85;filter:drop-shadow(0 0 3px var(--c2))}
    66%{fill:var(--c3);opacity:1;filter:drop-shadow(0 0 2px var(--c3))}
  }
  .xmas-star{animation:xmas-glow 1.6s ease-in-out infinite alternate;transform-origin:50px 20px}
  @keyframes xmas-glow{from{filter:drop-shadow(0 0 1px #ffd23f)}to{filter:drop-shadow(0 0 6px #ffd23f)}}
  .xmas-overlay{position:fixed;inset:0;background:rgba(11,19,32,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;opacity:0;transition:opacity .25s ease}
  .xmas-overlay.is-open{opacity:1}
  .xmas-modal{background:#fff;border-radius:16px;max-width:380px;width:100%;padding:24px 22px 20px;box-shadow:0 20px 50px rgba(0,0,0,.3);text-align:center;position:relative;border-top:6px solid #c8102e}
  .xmas-modal h2{color:#c8102e;margin:6px 0 8px;padding:0;font-size:1.5rem}
  .xmas-modal p{margin:0 0 10px;color:#1f2933}
  .xmas-modal .xmas-dates{background:#f5f7fb;border-radius:10px;padding:10px;margin:12px 0 16px;text-align:left;font-size:.95rem}
  .xmas-modal .xmas-dates div{display:flex;gap:10px;align-items:center;padding:3px 0}
  .xmas-modal .xmas-dates i{color:#153e9d;width:18px;text-align:center}
  .xmas-close-btn{background:#153e9d;color:#fff;border:0;border-radius:999px;padding:9px 26px;font:inherit;cursor:pointer}
  .xmas-close-btn:hover,.xmas-close-btn:focus{background:#0f2f78}
  .xmas-x{position:absolute;top:8px;right:12px;background:none;border:0;font-size:1.5rem;line-height:1;cursor:pointer;color:#64748b}
  .xmas-badge{position:fixed;left:16px;bottom:16px;z-index:9998;background:#fff;border:0;border-radius:50%;width:64px;height:64px;box-shadow:0 6px 18px rgba(0,0,0,.2);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:transform .2s ease}
  .xmas-badge:hover,.xmas-badge:focus{transform:scale(1.08)}
  @media (prefers-reduced-motion: reduce){.xmas-light,.xmas-star{animation:none}}
  `;

  function openModal() {
    if (document.querySelector('.xmas-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 'xmas-overlay';
    overlay.innerHTML = `
      <div class="xmas-modal" role="dialog" aria-modal="true" aria-labelledby="xmas-title">
        <button class="xmas-x" aria-label="Close">&times;</button>
        ${treeSvg(90)}
        <h2 id="xmas-title">Merry Christmas!</h2>
        <p>Thanks for strumming with us this year. We're taking a short break over the holidays.</p>
        <div class="xmas-dates">
          <div><i class="fa-solid fa-gift" aria-hidden="true"></i><span><strong>Last night of the year:</strong> ${LAST_NIGHT}</span></div>
          <div><i class="fa-solid fa-guitar" aria-hidden="true"></i><span><strong>We're back:</strong> ${RETURN_NIGHT}</span></div>
        </div>
        <button class="xmas-close-btn">See you there!</button>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-open'));

    const close = () => {
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 250);
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('.xmas-x').addEventListener('click', close);
    overlay.querySelector('.xmas-close-btn').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.xmas-close-btn').focus();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const badge = document.createElement('button');
    badge.className = 'xmas-badge';
    badge.setAttribute('aria-label', 'Christmas break details');
    badge.title = 'Christmas break details';
    badge.innerHTML = treeSvg(40);
    badge.addEventListener('click', openModal);
    document.body.appendChild(badge);

    let seen = false;
    try { seen = localStorage.getItem(SEEN_KEY) === '1'; } catch (e) {}
    if (!seen) {
      openModal();
      try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
    }
  });
})();
