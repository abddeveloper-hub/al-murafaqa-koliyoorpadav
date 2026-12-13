(function () {
  if (typeof document === 'undefined') return;
  if (document.getElementById('murafaqa-shredded-bg')) return;

  const style = document.createElement('style');
  style.id = 'murafaqa-shredded-bg-style';
  style.textContent = `
    @keyframes mElemFloat {
      0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
      50% { transform: translate3d(0, -18px, 0) rotate(5deg); }
    }
    @keyframes mElemDrift {
      0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
      50% { transform: translate3d(16px, -14px, 0) scale(1.06); }
    }
    @keyframes mElemSpin {
      0% { transform: rotate(0deg) scale(1); }
      50% { transform: rotate(180deg) scale(1.05); }
      100% { transform: rotate(360deg) scale(1); }
    }
    .m-bg-float { animation: mElemFloat 7s ease-in-out infinite; will-change: transform; }
    .m-bg-drift { animation: mElemDrift 9s ease-in-out infinite; will-change: transform; }
    .m-bg-spin  { animation: mElemSpin 22s linear infinite; will-change: transform; }
    @media (prefers-reduced-motion: reduce) {
      .m-bg-float, .m-bg-drift, .m-bg-spin { animation: none !important; }
    }
  `;
  document.head.appendChild(style);

  const SVGS = [
    // 0: Hexagon
    `<svg viewBox="0 0 100 100" fill="none" class="w-full h-full"><polygon points="50,6 90,28 90,72 50,94 10,72 10,28" stroke="#5B47B0" stroke-width="5"/></svg>`,
    // 1: Sun
    `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="42" fill="#E89823"/></svg>`,
    // 2: Star
    `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z" fill="#F3C13A"/></svg>`,
    // 3: Steps
    `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M8 84 H92 V20 H64 V42 H36 V64 H8 Z" fill="#239B56"/></svg>`,
    // 4: Letter Ayn
    `<svg viewBox="0 0 100 120" class="w-full h-full"><path d="M72 18 C52 30 34 24 28 38 C22 52 46 56 68 50 C44 62 32 82 40 108 H22 C14 78 26 56 42 46 C18 46 12 28 24 18 C36 8 54 18 72 18 Z" fill="#E12D53"/></svg>`,
    // 5: Two Books
    `<svg viewBox="0 0 100 100" class="w-full h-full"><rect x="20" y="14" width="22" height="74" rx="5" fill="#6C4CE0"/><rect x="52" y="24" width="22" height="64" rx="5" fill="#3F51B5"/><path d="M26 16 V42 M31 16 V42 M36 16 V42 M58 26 V48 M63 26 V48 M68 26 V48" stroke="#FFFFFF" stroke-width="2"/></svg>`,
    // 6: Dome
    `<svg viewBox="0 0 120 100" fill="none" class="w-full h-full"><path d="M12 92 C14 48 36 28 60 20 C84 28 106 48 108 92 Z" fill="#B6BE48"/><path d="M60 20 V92 M36 28 Q44 58 34 92 M84 28 Q76 58 86 92 M22 56 Q60 48 98 56 M16 74 Q60 66 104 74" stroke="#475569" stroke-width="1.5"/><circle cx="60" cy="14" r="3.5" fill="#5B47B0"/></svg>`,
    // 7: Pointed Arch
    `<svg viewBox="0 0 100 120" class="w-full h-full"><path d="M18 110 V46 C18 32 34 20 50 10 C66 20 82 32 82 46 V110 Z" fill="#3668B8"/></svg>`
  ];

  // Shredded / scattered placements across the full vertical scroll of the page
  const placements = [
    { svg: 0, top: '3%',  left: '-2%',  size: 'w-36 h-36 sm:w-52 sm:h-52', anim: 'm-bg-spin',  delay: '0s' },
    { svg: 1, top: '5%',  right: '-3%', size: 'w-36 h-36 sm:w-52 sm:h-52', anim: 'm-bg-drift', delay: '-1s' },
    { svg: 2, top: '12%', left: '22%',  size: 'w-20 h-20 sm:w-28 sm:h-28', anim: 'm-bg-spin',  delay: '-3s' },
    { svg: 3, top: '17%', right: '10%', size: 'w-32 h-32 sm:w-44 sm:h-44', anim: 'm-bg-float', delay: '-2s' },
    { svg: 4, top: '24%', left: '4%',   size: 'w-28 h-32 sm:w-40 sm:h-48', anim: 'm-bg-float', delay: '-4s' },
    { svg: 5, top: '31%', right: '4%',  size: 'w-32 h-36 sm:w-44 sm:h-48', anim: 'm-bg-drift', delay: '-1.5s' },
    { svg: 6, top: '39%', left: '12%',  size: 'w-40 h-32 sm:w-56 sm:h-44', anim: 'm-bg-drift', delay: '-2.5s' },
    { svg: 7, top: '46%', right: '18%', size: 'w-28 h-32 sm:w-40 sm:h-48', anim: 'm-bg-float', delay: '-3.5s' },
    { svg: 0, top: '54%', right: '-2%', size: 'w-36 h-36 sm:w-52 sm:h-52', anim: 'm-bg-spin',  delay: '-5s' },
    { svg: 2, top: '60%', left: '6%',   size: 'w-24 h-24 sm:w-32 sm:h-32', anim: 'm-bg-spin',  delay: '-1s' },
    { svg: 1, top: '67%', left: '18%',  size: 'w-32 h-32 sm:w-44 sm:h-44', anim: 'm-bg-drift', delay: '-4s' },
    { svg: 4, top: '72%', right: '6%',  size: 'w-28 h-32 sm:w-40 sm:h-48', anim: 'm-bg-float', delay: '-2s' },
    { svg: 3, top: '79%', left: '3%',   size: 'w-36 h-36 sm:w-48 sm:h-48', anim: 'm-bg-float', delay: '-3s' },
    { svg: 6, top: '85%', right: '8%',  size: 'w-40 h-32 sm:w-56 sm:h-44', anim: 'm-bg-drift', delay: '-1s' },
    { svg: 5, top: '91%', left: '14%',  size: 'w-32 h-36 sm:w-44 sm:h-48', anim: 'm-bg-drift', delay: '-2.5s' },
    { svg: 7, top: '94%', right: '20%', size: 'w-28 h-32 sm:w-36 sm:h-44', anim: 'm-bg-float', delay: '-4.5s' }
  ];

  const layer = document.createElement('div');
  layer.id = 'murafaqa-shredded-bg';
  layer.setAttribute('aria-hidden', 'true');
  layer.className = 'absolute inset-0 pointer-events-none z-0 overflow-hidden select-none';

  layer.innerHTML = placements.map((p) => {
    const pos = p.left !== undefined ? `left:${p.left};` : `right:${p.right};`;
    return `<div class="${p.anim} absolute ${p.size} opacity-[0.14]" style="top:${p.top};${pos}animation-delay:${p.delay};">${SVGS[p.svg]}</div>`;
  }).join('');

  if (getComputedStyle(document.body).position === 'static') {
    document.body.style.position = 'relative';
  }
  document.body.insertBefore(layer, document.body.firstChild);
})();
