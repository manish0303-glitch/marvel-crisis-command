// Custom comic-book SVG emblems for all 36 Marvel heroes (zero external dependencies)

window.renderHeroEmblem = function renderHeroEmblem(hero) {
  const [c1, c2] = hero.colors;
  const shapes = {
    spider: `
      <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <path d="M50 14 V86 M14 50 H86 M24 24 L76 76 M76 24 L24 76" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <ellipse cx="50" cy="44" rx="7" ry="9" fill="#0d0d12"/>
      <ellipse cx="50" cy="59" rx="10" ry="13" fill="#0d0d12"/>
      <path d="M43 44 C30 34 24 24 28 18 M57 44 C70 34 76 24 72 18 M41 50 C26 48 20 44 18 36 M59 50 C74 48 80 44 82 36 M41 56 C27 60 22 68 20 76 M59 56 C73 60 78 68 80 76 M44 63 C34 72 30 80 34 86 M56 63 C66 72 70 80 66 86" stroke="#0d0d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="47" cy="40" r="2" fill="#fff"/><circle cx="53" cy="40" r="2" fill="#fff"/>
    `,
    arc: `
      <circle cx="50" cy="50" r="32" fill="#0d0d12" stroke="#ffd166" stroke-width="4"/>
      <circle cx="50" cy="50" r="22" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/>
      <polygon points="50,32 66,60 34,60" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="50" cy="50" r="7" fill="#ffffff"/>
    `,
    shield: `
      <circle cx="50" cy="50" r="36" fill="#dc2626" stroke="#0d0d12" stroke-width="3"/>
      <circle cx="50" cy="50" r="27" fill="#f8fafc"/>
      <circle cx="50" cy="50" r="19" fill="#dc2626"/>
      <circle cx="50" cy="50" r="12" fill="#1d4ed8"/>
      <polygon points="50,39 53,47 61,47 55,52 57,60 50,55 43,60 45,52 39,47 47,47" fill="#ffffff"/>
    `,
    mjolnir: `
      <rect x="45" y="48" width="10" height="34" rx="3" fill="#78350f" stroke="#0d0d12" stroke-width="3"/>
      <rect x="22" y="22" width="56" height="30" rx="5" fill="#cbd5e1" stroke="#0d0d12" stroke-width="3.5"/>
      <line x1="28" y1="22" x2="28" y2="52" stroke="#64748b" stroke-width="2"/>
      <line x1="72" y1="22" x2="72" y2="52" stroke="#64748b" stroke-width="2"/>
      <path d="M18 18 L32 30 M82 18 L68 30 M50 10 L50 19" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    `,
    fist: `
      <path d="M30 58 L28 36 C28 31 36 31 36 36 L36 46 L39 30 C39 25 47 25 47 30 L47 45 L51 28 C51 23 59 23 59 28 L59 45 L63 33 C63 28 71 28 71 33 L70 60 C70 72 60 80 50 80 C38 80 30 72 30 58 Z" fill="#4ade80" stroke="#0d0d12" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M22 48 L12 42 M20 60 L10 62 M78 48 L88 42 M80 60 L90 62" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    `,
    hourglass: `
      <circle cx="50" cy="50" r="34" fill="#18181b" stroke="#dc2626" stroke-width="3"/>
      <polygon points="34,24 66,24 50,50 66,76 34,76 50,50" fill="#ef4444" stroke="#0d0d12" stroke-width="2.5"/>
    `,
    arrow: `
      <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
      <circle cx="50" cy="50" r="18" fill="none" stroke="#c084fc" stroke-width="3"/>
      <line x1="20" y1="80" x2="78" y2="22" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
      <polygon points="82,18 65,22 78,35" fill="#fde047" stroke="#0d0d12" stroke-width="2"/>
      <path d="M22 78 L16 68 M22 78 L32 84" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
    `,
    crown: `
      <circle cx="50" cy="52" r="28" fill="rgba(244,63,94,0.35)"/>
      <path d="M22 70 L28 30 L42 52 L50 20 L58 52 L72 30 L78 70 L66 64 L50 74 L34 64 Z" fill="#fb7185" stroke="#0d0d12" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="54" r="6" fill="#ffe4e6"/>
    `,
    gem: `
      <polygon points="50,16 74,50 50,84 26,50" fill="#facc15" stroke="#0d0d12" stroke-width="3.5"/>
      <polygon points="50,26 64,50 50,74 36,50" fill="#fef08a"/>
      <line x1="26" y1="50" x2="74" y2="50" stroke="#ca8a04" stroke-width="2"/>
    `,
    panther: `
      <path d="M26 26 L36 38 H64 L74 26 L76 58 L50 82 L24 58 Z" fill="#111827" stroke="#a855f7" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="34,48 45,52 38,57" fill="#e9d5ff"/>
      <polygon points="66,48 55,52 62,57" fill="#e9d5ff"/>
      <path d="M36 66 L50 74 L64 66" fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
    `,
    star: `
      <circle cx="50" cy="50" r="34" fill="rgba(250,204,21,0.2)"/>
      <polygon points="50,14 58,38 84,38 63,52 71,78 50,62 29,78 37,52 16,38 42,38" fill="#facc15" stroke="#0d0d12" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="50,26 54,42 70,42 57,51 62,67 50,57 38,67 43,51 30,42 46,42" fill="#fef9c3"/>
    `,
    eye: `
      <circle cx="50" cy="50" r="34" fill="#ca8a04" stroke="#0d0d12" stroke-width="3"/>
      <path d="M22 50 Q50 22 78 50 Q50 78 22 50 Z" fill="#0d0d12"/>
      <circle cx="50" cy="50" r="12" fill="#34d399" stroke="#a7f3d0" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="5" fill="#ecfdf5"/>
    `,
    ant: `
      <circle cx="50" cy="52" r="24" fill="#d1d5db" stroke="#0d0d12" stroke-width="3.5"/>
      <rect x="34" y="44" width="13" height="10" rx="3" fill="#ef4444" stroke="#0d0d12" stroke-width="2"/>
      <rect x="53" y="44" width="13" height="10" rx="3" fill="#ef4444" stroke="#0d0d12" stroke-width="2"/>
      <path d="M40 30 Q30 16 20 20 M60 30 Q70 16 80 20" stroke="#f8fafc" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `,
    bolt: `
      <circle cx="50" cy="50" r="34" fill="rgba(250,204,21,0.18)" stroke="#facc15" stroke-width="2.5"/>
      <polygon points="56,14 26,54 48,54 42,86 74,44 52,44" fill="#facc15" stroke="#0d0d12" stroke-width="3.5" stroke-linejoin="round"/>
    `,
    claws: `
      <path d="M24 22 L42 82 M46 16 L54 84 M76 22 L58 82" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
      <path d="M24 22 L42 82 M46 16 L54 84 M76 22 L58 82" stroke="#0d0d12" stroke-width="2.5" stroke-linecap="round"/>
    `,
    storm: `
      <path d="M26 52 A16 16 0 0 1 42 32 A18 18 0 0 1 74 40 A14 14 0 0 1 72 64 H28 A12 12 0 0 1 26 52 Z" fill="#e2e8f0" stroke="#0d0d12" stroke-width="3"/>
      <polygon points="54,48 38,68 50,68 44,86 64,62 52,62" fill="#facc15" stroke="#0d0d12" stroke-width="2.5"/>
    `,
    visor: `
      <circle cx="50" cy="50" r="32" fill="#1e3a8a" stroke="#0d0d12" stroke-width="3"/>
      <rect x="20" y="38" width="60" height="20" rx="10" fill="#facc15" stroke="#0d0d12" stroke-width="3"/>
      <rect x="25" y="43" width="50" height="10" rx="5" fill="#ef4444"/>
      <line x1="25" y1="48" x2="75" y2="48" stroke="#fecaca" stroke-width="2"/>
    `,
    phoenix: `
      <path d="M50 22 C36 30 20 20 16 38 C28 42 30 56 42 60 L34 80 L50 70 L66 80 L58 60 C70 56 72 42 84 38 C80 20 64 30 50 22 Z" fill="#facc15" stroke="#0d0d12" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="40" r="7" fill="#ef4444"/>
    `,
    cerebro: `
      <circle cx="50" cy="50" r="34" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
      <circle cx="50" cy="50" r="24" fill="#0c4a6e" stroke="#facc15" stroke-width="3"/>
      <path d="M35 35 L65 65 M65 35 L35 65" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>
    `,
    bamf: `
      <path d="M50 16 L60 34 L80 28 L70 48 L84 64 L62 66 L56 84 L44 68 L22 72 L32 52 L18 36 L38 36 Z" fill="#c084fc" stroke="#0d0d12" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="43" cy="48" r="4" fill="#fef08a"/><circle cx="57" cy="48" r="4" fill="#fef08a"/>
    `,
    streak: `
      <circle cx="50" cy="50" r="33" fill="#15803d" stroke="#0d0d12" stroke-width="3"/>
      <path d="M22 68 Q46 20 78 32 Q54 44 74 74 Q48 56 22 68 Z" fill="#f8fafc" stroke="#0d0d12" stroke-width="2.5"/>
      <path d="M30 56 Q48 34 70 42" stroke="#facc15" stroke-width="4" fill="none"/>
    `,
    helix: `
      <path d="M30 20 C68 32 32 68 70 80" stroke="#60a5fa" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M70 20 C32 32 68 68 30 80" stroke="#facc15" stroke-width="6" fill="none" stroke-linecap="round"/>
      <line x1="36" y1="35" x2="64" y2="35" stroke="#f8fafc" stroke-width="3"/>
      <line x1="38" y1="50" x2="62" y2="50" stroke="#f8fafc" stroke-width="3"/>
      <line x1="36" y1="65" x2="64" y2="65" stroke="#f8fafc" stroke-width="3"/>
    `,
    card: `
      <rect x="28" y="18" width="44" height="64" rx="6" fill="#f8fafc" stroke="#0d0d12" stroke-width="3.5" transform="rotate(-8 50 50)"/>
      <polygon points="50,34 62,50 50,66 38,50" fill="#ec4899" stroke="#0d0d12" stroke-width="2"/>
      <circle cx="50" cy="50" r="18" fill="none" stroke="#f472b6" stroke-width="2.5" stroke-dasharray="4 3"/>
    `,
    sword: `
      <circle cx="50" cy="50" r="32" fill="rgba(250,204,21,0.18)" stroke="#facc15" stroke-width="2.5" stroke-dasharray="5 3"/>
      <polygon points="50,14 58,28 56,64 44,64 42,28" fill="#fef08a" stroke="#0d0d12" stroke-width="3"/>
      <rect x="34" y="62" width="32" height="7" rx="3" fill="#eab308" stroke="#0d0d12" stroke-width="2.5"/>
      <rect x="46" y="69" width="8" height="15" rx="2" fill="#1f2937" stroke="#0d0d12" stroke-width="2.5"/>
    `,
    ff: `
      <circle cx="50" cy="50" r="34" fill="#f8fafc" stroke="#0d0d12" stroke-width="3.5"/>
      <circle cx="50" cy="50" r="27" fill="#0284c7"/>
      <text x="50" y="66" text-anchor="middle" font-family="Impact, sans-serif" font-size="46" fill="#ffffff" stroke="#0d0d12" stroke-width="2">4</text>
    `,
    forcefield: `
      <circle cx="50" cy="50" r="35" fill="rgba(56,189,248,0.22)" stroke="#bae6fd" stroke-width="3.5"/>
      <circle cx="50" cy="50" r="24" fill="rgba(255,255,255,0.18)" stroke="#e0f2fe" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="50" cy="50" r="12" fill="#ffffff" fill-opacity="0.7"/>
    `,
    flame: `
      <path d="M50 14 C64 32 76 42 74 60 C72 76 62 84 50 84 C36 84 26 74 26 58 C26 42 40 34 38 22 C44 28 46 24 50 14 Z" fill="#f97316" stroke="#0d0d12" stroke-width="3"/>
      <path d="M50 36 C58 48 64 54 62 66 C60 74 55 78 50 78 C43 78 38 72 38 64 C38 54 46 48 50 36 Z" fill="#fde047"/>
    `,
    rock: `
      <polygon points="32,20 66,18 82,42 74,76 44,84 20,66 18,38" fill="#ea580c" stroke="#0d0d12" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 20 L48 48 L82 42 M48 48 L44 84 M48 48 L20 66" stroke="#0d0d12" stroke-width="3"/>
    `,
    dd: `
      <circle cx="50" cy="50" r="34" fill="#7f1d1d" stroke="#0d0d12" stroke-width="3"/>
      <text x="50" y="64" text-anchor="middle" font-family="Impact, sans-serif" font-size="38" fill="#fca5a5" stroke="#0d0d12" stroke-width="2">DD</text>
      <path d="M34 22 L40 30 M66 22 L60 30" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round"/>
    `,
    chain: `
      <rect x="22" y="38" width="28" height="24" rx="12" fill="none" stroke="#facc15" stroke-width="7"/>
      <rect x="50" y="38" width="28" height="24" rx="12" fill="none" stroke="#fef08a" stroke-width="7"/>
      <line x1="42" y1="50" x2="58" y2="50" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
    `,
    miles: `
      <circle cx="50" cy="50" r="34" fill="#0d0d12" stroke="#ef4444" stroke-width="3"/>
      <path d="M50 28 L58 46 L50 74 L42 46 Z" fill="#ef4444"/>
      <path d="M42 44 L22 30 M58 44 L78 30 M42 52 L20 56 M58 52 L80 56 M44 60 L26 76 M56 60 L74 76" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M36 22 L44 30 M64 22 L56 30" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
    `,
    rings: `
      <circle cx="50" cy="50" r="32" fill="none" stroke="#f59e0b" stroke-width="5"/>
      <circle cx="50" cy="50" r="22" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 4"/>
      <circle cx="50" cy="50" r="12" fill="#dc2626" stroke="#fde047" stroke-width="3"/>
    `,
    helmet: `
      <path d="M28 46 C28 24 72 24 72 46 L70 72 L50 82 L30 72 Z" fill="#94a3b8" stroke="#0d0d12" stroke-width="3.5"/>
      <ellipse cx="39" cy="50" rx="7" ry="5" fill="#ef4444" stroke="#0d0d12" stroke-width="2"/>
      <ellipse cx="61" cy="50" rx="7" ry="5" fill="#ef4444" stroke="#0d0d12" stroke-width="2"/>
      <rect x="42" y="62" width="16" height="8" rx="3" fill="#334155"/>
    `,
    blaster: `
      <rect x="20" y="40" width="46" height="20" rx="5" fill="#cbd5e1" stroke="#0d0d12" stroke-width="3"/>
      <rect x="64" y="44" width="18" height="12" rx="3" fill="#f97316" stroke="#0d0d12" stroke-width="2.5"/>
      <path d="M28 60 L24 78 L38 78 L42 60 Z" fill="#475569" stroke="#0d0d12" stroke-width="3"/>
      <circle cx="50" cy="50" r="5" fill="#38bdf8"/>
    `,
    leaf: `
      <path d="M50 16 C74 26 78 56 50 82 C22 56 26 26 50 16 Z" fill="#84cc16" stroke="#0d0d12" stroke-width="3.5"/>
      <line x1="50" y1="24" x2="50" y2="82" stroke="#365314" stroke-width="3.5"/>
      <path d="M50 42 L64 34 M50 56 L36 48 M50 66 L62 60" stroke="#365314" stroke-width="3" stroke-linecap="round"/>
    `,
    surfer: `
      <ellipse cx="50" cy="50" rx="14" ry="38" transform="rotate(35 50 50)" fill="#e2e8f0" stroke="#0d0d12" stroke-width="3.5"/>
      <ellipse cx="50" cy="50" rx="6" ry="26" transform="rotate(35 50 50)" fill="#38bdf8" fill-opacity="0.5"/>
      <circle cx="28" cy="28" r="4" fill="#fef08a"/>
      <circle cx="74" cy="70" r="3" fill="#bae6fd"/>
    `
  };

  const inner = shapes[hero.emblem] || shapes.star;
  const uid = `g-${hero.id}`;
  return `
    <svg viewBox="0 0 100 100" class="hero-emblem-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="10" fill="url(#${uid})"/>
      <g opacity="0.16">
        <circle cx="15" cy="15" r="3" fill="#fff"/><circle cx="30" cy="15" r="3" fill="#fff"/><circle cx="45" cy="15" r="3" fill="#fff"/>
        <circle cx="22" cy="28" r="2.5" fill="#fff"/><circle cx="37" cy="28" r="2.5" fill="#fff"/>
        <circle cx="85" cy="85" r="3" fill="#fff"/><circle cx="70" cy="85" r="3" fill="#fff"/><circle cx="78" cy="72" r="2.5" fill="#fff"/>
      </g>
      ${inner}
    </svg>
  `;
};
