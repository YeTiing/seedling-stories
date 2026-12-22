// Multi-layer hand-cut Attic Conservatory set for 碎掉的月亮花盆 (moon-pot), baked via bake_sets.py
window.SET_DEFS = `<defs>
  <filter id="paper" x="-15%" y="-15%" width="130%" height="135%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="9" result="fib"/>
    <feColorMatrix in="fib" type="matrix" values="0 0 0 0 .24  0 0 0 0 .16  0 0 0 0 .08  .45 0 0 0 -.13" result="tint"/>
    <feComposite in="tint" in2="cut" operator="in" result="grain"/>
    <feMerge result="tex"><feMergeNode in="cut"/><feMergeNode in="grain"/></feMerge>
    <feDropShadow in="tex" dx="2.5" dy="3.5" stdDeviation="2.2" flood-color="#2a1608" flood-opacity=".36"/>
  </filter>
  <filter id="paperBig" x="-5%" y="-10%" width="110%" height="125%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="6" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="4.2" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="12" result="fib"/>
    <feColorMatrix in="fib" type="matrix" values="0 0 0 0 .24  0 0 0 0 .16  0 0 0 0 .08  .45 0 0 0 -.14" result="tint"/>
    <feComposite in="tint" in2="cut" operator="in" result="grain"/>
    <feMerge result="tex"><feMergeNode in="cut"/><feMergeNode in="grain"/></feMerge>
    <feDropShadow in="tex" dx="4" dy="6" stdDeviation="5" flood-color="#2a1608" flood-opacity=".28"/>
  </filter>
  <linearGradient id="nightGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#192142"/>
    <stop offset="55%" stop-color="#2b3869"/>
    <stop offset="100%" stop-color="#4e5887"/>
  </linearGradient>
  <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#fff4be" stop-opacity=".85"/>
    <stop offset="48%" stop-color="#ffe082" stop-opacity=".28"/>
    <stop offset="100%" stop-color="#ffe082" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#ebd7b7"/>
    <stop offset="65%" stop-color="#f5e6cc"/>
    <stop offset="100%" stop-color="#e3c89e"/>
  </linearGradient>
  <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#ffe9a3" stop-opacity=".35"/>
    <stop offset="100%" stop-color="#ffe9a3" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="moonBeam" x1="0.8" y1="0" x2="0.2" y2="1">
    <stop offset="0%" stop-color="#dce8ff" stop-opacity=".24"/>
    <stop offset="100%" stop-color="#dce8ff" stop-opacity="0"/>
  </linearGradient>
</defs>`;

const P = (body, f = 'paper') => `<g filter="url(#${f})">${body}</g>`;

function attic() {
  // 1. Deep starry night sky seen behind the arched attic window
  const stars = [
    [1040,120,5],[1095,165,3.5],[1145,102,4.5],[1205,148,3],[1250,92,4],
    [1310,130,3.5],[1380,115,4.5],[1415,180,3],[1070,220,3],[1185,205,4],
  ].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff7d6"/>`).join('');

  const nightSky = `
    <rect x="920" y="20" width="600" height="440" fill="url(#nightGrad)"/>
    <circle cx="1315" cy="150" r="115" fill="url(#moonHalo)"/>
    ${stars}
    ${P(`<path d="M1332,96 A52,52 0 1,0 1356,192 A42,42 0 1,1 1332,96 Z" fill="#ffe991"/>`)}
    ${P(`<path d="M980,255 Q1025,222 1075,235 Q1115,216 1152,248 Q1148,266 1110,266 H988 Z" fill="#6370a3" opacity=".75"/>`)}
    ${P(`<path d="M1230,278 Q1285,248 1340,262 Q1388,244 1435,274 Q1430,292 1385,292 H1238 Z" fill="#596699" opacity=".72"/>`)}
    ${P(`<path d="M930,415 L990,320 L1045,415 L1105,305 L1170,415 L1235,335 L1300,415 L1365,310 L1440,415 L1500,340 L1520,440 H920 Z" fill="#1f2d47"/>`)}
  `;

  // 2. Cozy attic conservatory wall with cutout arched window, striped wallpaper, beams, botanical shelf & hanging ivy
  const stripes = Array.from({ length: 24 }, (_, i) =>
    `<rect x="${-160 + i * 84}" y="-80" width="38" height="720" fill="#e6cfa9" opacity=".42"/>`
  ).join('');

  const wall = P(`
    <!-- Solid cream wall with transparent arched window cutout using evenodd -->
    <path fill-rule="evenodd" fill="url(#wallGrad)"
      d="M-180,-80 H1780 V660 H-180 Z  M1025,405 V225 A175,165 0 0 1 1375,225 V405 Z"/>
    <g clip-path="none">${stripes}</g>
    <!-- Re-punch window clear? Better: draw stripes ONLY left of 1015 and right of 1385 and below 405 -->
  `, 'paperBig');

  // Clean non-overlapping striped wallpaper around the arched window!
  const cleanStripes = Array.from({ length: 14 }, (_, i) =>
    `<rect x="${-140 + i * 82}" y="-60" width="34" height="700" fill="#e2c89c" opacity=".42"/>`
  ).join('') + Array.from({ length: 4 }, (_, i) =>
    `<rect x="${1395 + i * 82}" y="-60" width="34" height="700" fill="#e2c89c" opacity=".42"/>`
  ).join('');

  const wallClean = P(`
    <path fill-rule="evenodd" fill="url(#wallGrad)"
      d="M-180,-80 H1780 V660 H-180 Z  M1035,402 V225 A170,158 0 0 1 1375,225 V402 Z"/>
    ${cleanStripes}
    <!-- Wainscoting wood paneling along lower wall -->
    <rect x="-180" y="455" width="1960" height="205" fill="#d9bc92"/>
    <rect x="-180" y="445" width="1960" height="18" fill="#a8794b"/>
    <!-- Attic wooden roof beams -->
    <polygon points="-180,-80 1780,-80 1780,26 -180,26" fill="#7a4e2d"/>
    <polygon points="-180,26 1780,26 1780,38 -180,38" fill="#5e3a1f"/>
  `, 'paperBig')
  // Hanging warm brass conservatory lamp + soft cone glow
  + `<polygon points="790,115 620,460 960,460" fill="url(#lampGlow)"/>`
  + P(`
    <line x1="790" y1="20" x2="790" y2="100" stroke="#5e3a1f" stroke-width="6"/>
    <path d="M744,122 Q790,78 836,122 Z" fill="#d9943b" stroke="#8c551a" stroke-width="4"/>
    <ellipse cx="790" cy="124" rx="22" ry="10" fill="#fff2b2"/>
  `)
  // Botanical framed art & wooden wall shelf (center-left)
  + P(`
    <rect x="470" y="102" width="175" height="205" rx="10" fill="#fbf3df" stroke="#8a5a32" stroke-width="11"/>
    <rect x="488" y="120" width="139" height="169" fill="#eef2e4"/>
    <path d="M558,270 Q548,215 562,168" fill="none" stroke="#55824b" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="536" cy="224" rx="20" ry="10" fill="#6b9e5e" transform="rotate(-28 536 224)"/>
    <ellipse cx="582" cy="210" rx="20" ry="10" fill="#6b9e5e" transform="rotate(26 582 210)"/>
    <circle cx="562" cy="162" r="24" fill="#f2d16b"/><circle cx="562" cy="162" r="10" fill="#d98932"/>
    <!-- Wooden plant shelf -->
    <rect x="688" y="232" width="270" height="20" rx="6" fill="#99673c"/>
    <rect x="716" y="252" width="16" height="34" fill="#754c29"/>
    <rect x="916" y="252" width="16" height="34" fill="#754c29"/>
    <!-- Potted trailing ivy on shelf -->
    <path d="M724,232 L732,178 H792 L800,232 Z" fill="#c96b44"/>
    <circle cx="744" cy="168" r="20" fill="#598c4e"/>
    <circle cx="772" cy="162" r="24" fill="#6ca35d"/>
    <circle cx="792" cy="176" r="16" fill="#4f7d45"/>
    <path d="M790,188 Q816,225 804,274 Q796,298 812,320" fill="none" stroke="#598c4e" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="812" cy="242" rx="10" ry="6" fill="#6ca35d" transform="rotate(22 812 242)"/>
    <ellipse cx="802" cy="282" rx="10" ry="6" fill="#598c4e" transform="rotate(-18 802 282)"/>
    <!-- Ceramic seed jar & garden notebook -->
    <rect x="836" y="162" width="54" height="70" rx="10" fill="#d8e6ea" stroke="#85a6b5" stroke-width="4"/>
    <rect x="844" y="148" width="38" height="16" rx="5" fill="#b3653b"/>
    <rect x="902" y="176" width="40" height="56" rx="5" fill="#749464"/>
    <line x1="912" y1="176" x2="912" y2="232" stroke="#4f6b43" stroke-width="4"/>
  `)
  // Arched Window Mullions, Velvet Curtains & Wide Wooden Sill
  + P(`
    <path d="M1035,402 V225 A170,158 0 0 1 1375,225 V402 Z" fill="none" stroke="#7d4f2b" stroke-width="16"/>
    <line x1="1205" y1="68" x2="1205" y2="402" stroke="#7d4f2b" stroke-width="10"/>
    <line x1="1035" y1="242" x2="1375" y2="242" stroke="#7d4f2b" stroke-width="10"/>
    <!-- Warm terracotta tie-back curtains -->
    <path d="M1012,170 C1062,185 1076,272 1038,402 H996 V170 Z" fill="#c76246"/>
    <path d="M1398,170 C1348,185 1334,272 1372,402 H1414 V170 Z" fill="#c76246"/>
    <rect x="992" y="396" width="426" height="28" rx="8" fill="#8f5c34"/>
    <rect x="1008" y="424" width="394" height="12" rx="4" fill="#6e4322"/>
  `);

  // 3. Vintage Walnut Wardrobe (Left — used in Hide-in-Closet branch!)
  const wardrobe = P(`
    <rect x="102" y="128" width="292" height="505" rx="14" fill="#7d4e2d"/>
    <rect x="88" y="114" width="320" height="24" rx="8" fill="#633c20"/>
    <rect x="94" y="612" width="308" height="24" rx="6" fill="#5c361c"/>
    <rect x="122" y="154" width="120" height="442" rx="8" fill="#96613a"/>
    <rect x="254" y="154" width="120" height="442" rx="8" fill="#96613a"/>
    <rect x="138" y="176" width="88" height="175" rx="6" fill="#85532f"/>
    <rect x="138" y="372" width="88" height="202" rx="6" fill="#85532f"/>
    <rect x="270" y="176" width="88" height="175" rx="6" fill="#85532f"/>
    <rect x="270" y="372" width="88" height="202" rx="6" fill="#85532f"/>
    <circle cx="228" cy="362" r="9" fill="#e6bf64"/>
    <circle cx="268" cy="362" r="9" fill="#e6bf64"/>
    <!-- Woven garden basket resting on top of wardrobe -->
    <path d="M150,114 L162,72 H260 L272,114 Z" fill="#cfa060"/>
    <path d="M172,72 Q211,34 250,72" fill="none" stroke="#9e6d36" stroke-width="7"/>
  `, 'paper');

  // 4. Honey-Oak Attic Floorboards + Braided Oval Wool Rug + Soft Moonbeam Pool
  const planks = Array.from({ length: 7 }, (_, i) =>
    `<line x1="-180" y1="${648 + i * 44}" x2="1780" y2="${648 + i * 44}" stroke="#875a36" stroke-width="3" opacity=".65"/>`
  ).join('') + Array.from({ length: 14 }, (_, i) =>
    `<line x1="${-80 + i * 145}" y1="${648 + (i % 3) * 44}" x2="${-80 + i * 145}" y2="${692 + (i % 3) * 44}" stroke="#875a36" stroke-width="2.5" opacity=".5"/>`
  ).join('');

  const floor = P(`
    <rect x="-180" y="644" width="1960" height="320" fill="#b37f50"/>
    ${planks}
    <rect x="-180" y="634" width="1960" height="16" fill="#7d4f2b"/>
    <!-- Cozy braided oval wool rug in center -->
    <ellipse cx="790" cy="792" rx="345" ry="74" fill="#d9a86c" stroke="#9e683b" stroke-width="10"/>
    <ellipse cx="790" cy="792" rx="285" ry="56" fill="#e8c896" stroke="#c46b4b" stroke-width="8" stroke-dasharray="22 10"/>
    <ellipse cx="790" cy="792" rx="205" ry="38" fill="#f2dfc0"/>
  `, 'paperBig')
  + `<polygon points="1035,410 1375,410 1120,890 730,890" fill="url(#moonBeam)"/>`;

  // 5. Central Carved Walnut Flower Table (stage: true — Moon Pot sits right on top, Hedgehog plays in front!)
  const table = P(`
    <!-- Table back legs -->
    <rect x="612" y="555" width="24" height="145" rx="6" fill="#633c20"/>
    <rect x="944" y="555" width="24" height="145" rx="6" fill="#633c20"/>
    <!-- Lower shelf -->
    <rect x="606" y="646" width="368" height="16" rx="5" fill="#754929"/>
    <!-- Table front legs & apron -->
    <rect x="596" y="540" width="28" height="172" rx="6" fill="#7d4f2b"/>
    <rect x="956" y="540" width="28" height="172" rx="6" fill="#7d4f2b"/>
    <rect x="606" y="544" width="368" height="34" rx="6" fill="#8f5c34"/>
    <!-- Table top -->
    <rect x="562" y="514" width="456" height="34" rx="10" fill="#a87042"/>
    <rect x="562" y="538" width="456" height="10" rx="4" fill="#7d4f2b"/>
    <!-- Scalloped cream linen table runner -->
    <path d="M685,516 H895 L905,556 Q875,574 845,556 Q815,574 790,556 Q765,574 735,556 Q705,574 675,556 Z" fill="#fbf3df"/>
    <!-- Side terracotta herb pot on left of table -->
    <path d="M604,514 L612,456 H666 L674,514 Z" fill="#c96b44"/>
    <rect x="600" y="446" width="78" height="14" rx="5" fill="#d97a52"/>
    <ellipse cx="624" cy="426" rx="18" ry="26" fill="#5e9654" transform="rotate(-24 624 426)"/>
    <ellipse cx="652" cy="422" rx="18" ry="28" fill="#4f8246" transform="rotate(20 652 422)"/>
    <circle cx="638" cy="410" r="14" fill="#72ad66"/>
  `, 'paper');

  // 6. Subtle Foreground Silhouetted Ferns (k: 1.18 for lush diorama depth parallax!)
  const foreground = P(`
    <path d="M-80,930 Q-10,790 95,775 Q45,845 75,930 Z" fill="#2c4a34"/>
    <path d="M-40,930 Q50,835 165,860 Q95,905 110,940 Z" fill="#3a6144"/>
    <path d="M1680,930 Q1610,785 1500,775 Q1555,845 1525,930 Z" fill="#2c4a34"/>
    <path d="M1640,930 Q1545,830 1435,862 Q1505,905 1490,940 Z" fill="#3a6144"/>
  `, 'paper');

  return [
    { name: 'nightSky',   k: .48, box: [920, 20, 600, 440],     scale: 1.2,  soft: true, svg: nightSky },
    { name: 'wall',       k: .72, box: [-180, -80, 1960, 740],  scale: 1.15, soft: true, svg: wallClean },
    { name: 'wardrobe',   k: .86, box: [80, 30, 336, 616],      scale: 1.25, soft: true, svg: wardrobe },
    { name: 'floor',      k: 1.0, box: [-180, 630, 1960, 340],  scale: 1.15, svg: floor },
    { name: 'table',      k: 1.0, box: [548, 385, 484, 340],    scale: 1.45, stage: true, svg: table },
    { name: 'foreground', k: 1.18, box: [-90, 760, 1780, 185],  scale: 1.0,  soft: true, svg: foreground },
  ];
}

window.SETS = { attic };
