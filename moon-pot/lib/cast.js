/* cast.js — Handcrafted articulated paper-cut puppets & props for 碎掉的月亮花盆 (moon-pot). */
'use strict';

const MP_INK = '#2a180d';
const MP_MOUTHS = {
  X: `<path d="M-8,0 Q0,4 8,0" fill="none" stroke="${MP_INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  A: `<path d="M-7,1 L7,1" stroke="${MP_INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  B: `<path d="M-9,-1 L9,-1 Q7,6 0,7 Q-7,6 -9,-1 Z" fill="#6b1d1d"/><path d="M-6,0 h12" stroke="#fff" stroke-width="2"/>`,
  C: `<path d="M-10,-2 L10,-2 Q8,9 0,10 Q-8,9 -10,-2 Z" fill="#6b1d1d"/><ellipse cy="6" rx="5" ry="2.4" fill="#df6e76"/>`,
  D: `<path d="M-12,-2 L12,-2 Q10,13 0,14 Q-10,13 -12,-2 Z" fill="#6b1d1d"/><ellipse cy="9" rx="7" ry="3.2" fill="#df6e76"/>`,
  E: `<ellipse cy="3" rx="6" ry="8" fill="#6b1d1d"/>`,
  F: `<ellipse cy="1" rx="4.2" ry="4.8" fill="#6b1d1d"/>`,
  G: `<path d="M-8,-1 L8,-1 Q7,5 0,6 Q-7,5 -8,-1 Z" fill="#6b1d1d"/><path d="M-6,1 h12" stroke="#fff" stroke-width="2.2"/>`,
  H: `<path d="M-9,-2 L9,-2 Q7,7 0,8 Q-7,7 -9,-2 Z" fill="#6b1d1d"/><ellipse cy="2" rx="4" ry="2.2" fill="#df6e76"/>`,
  smile: `<path d="M-11,-2 Q0,9 11,-2" fill="none" stroke="${MP_INK}" stroke-width="3" stroke-linecap="round"/>`,
  frown: `<path d="M-10,5 Q0,-4 10,5" fill="none" stroke="${MP_INK}" stroke-width="3" stroke-linecap="round"/>`,
  O: `<ellipse cy="4" rx="7.5" ry="10" fill="#6b1d1d"/>`,
};

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${Object.entries(MP_MOUTHS).map(([k, s]) => `<g id="mp${k}">${s}</g>`).join('')}
  <radialGradient id="mpShadow"><stop offset="0" stop-color="#2a1608" stop-opacity=".4"/><stop offset=".6" stop-color="#2a1608" stop-opacity=".18"/><stop offset="1" stop-color="#2a1608" stop-opacity="0"/></radialGradient>
  <radialGradient id="goldAura"><stop offset="0" stop-color="#fff4b8" stop-opacity=".85"/><stop offset=".55" stop-color="#ffd24d" stop-opacity=".3"/><stop offset="1" stop-color="#ffd24d" stop-opacity="0"/></radialGradient>
</defs></svg>`);

const mpf = (body, id = '') => `<g${id ? ` data-p="${id}"` : ''} filter="url(#paper)">${body}</g>`;
const setMpMouth = (g, m) => {
  const el = g.querySelector('.mouth');
  const h = '#mp' + (MP_MOUTHS[m] ? m : 'X');
  if (el && el._m !== h) el.setAttribute('href', el._m = h);
};

/* ---------- 1. Little Hedgehog (小刺猬豆豆) ---------- */
const REST_HH = {
  x: 0, y: 0, s: 1, turn: 1, bob: 0, lean: 0, headR: 0,
  armL: 0, armR: 0, legSwing: 0, look: 0, shut: false, brow: 0,
  mouth: 'X', blush: false, sweat: false,
};

function hedgehogPuppet(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<ellipse cx="0" cy="2" rx="64" ry="14" fill="url(#mpShadow)"/>
  <g data-p="all">
    <g data-p="legL">${mpf(`<rect x="-12" y="0" width="22" height="44" rx="10" fill="#7c5234"/><ellipse cx="2" cy="42" rx="16" ry="8" fill="#4f311d"/>`)}</g>
    <g data-p="legR">${mpf(`<rect x="-10" y="0" width="22" height="44" rx="10" fill="#8f603d"/><ellipse cx="4" cy="42" rx="16" ry="8" fill="#4f311d"/>`)}</g>
    <g data-p="armL">${mpf(`<rect x="-11" y="-6" width="22" height="58" rx="10" fill="#d9b489"/><circle cx="0" cy="54" r="11" fill="#ebd0ad"/>`)}</g>
    <!-- Fluffy Quills + Knitted Vest Body -->
    ${mpf(`
      <path d="M-74,-128 C-98,-158 -70,-212 -32,-206 C-22,-234 26,-236 42,-204 C76,-198 86,-142 66,-106 C76,-68 56,-34 16,-36 H-48 C-82,-38 -94,-88 -74,-128 Z" fill="#6b442b"/>
      <polygon points="-78,-146 -104,-164 -68,-168" fill="#52311d"/>
      <polygon points="-58,-192 -78,-222 -36,-202" fill="#52311d"/>
      <polygon points="-8,-218 -6,-248 16,-216" fill="#52311d"/>
      <polygon points="38,-204 62,-228 54,-188" fill="#52311d"/>
      <polygon points="-82,-96 -108,-102 -74,-76" fill="#52311d"/>
      <!-- Cozy knitted teal-striped vest -->
      <path d="M-40,-142 C-52,-104 -50,-54 -38,-38 H42 C54,-54 54,-104 40,-142 Z" fill="#3b7d7a"/>
      <path d="M-45,-112 H45 M-46,-82 H46 M-42,-54 H42" stroke="#f2e4c7" stroke-width="6" opacity=".82"/>
      <path d="M-18,-142 L0,-116 L18,-142" fill="#ebd0ab"/>
      <circle cx="0" cy="-96" r="4.5" fill="#e6b85c"/><circle cx="0" cy="-68" r="4.5" fill="#e6b85c"/>
    `)}
    <g data-p="armR">${mpf(`<rect x="-11" y="-6" width="22" height="58" rx="10" fill="#ebd0ad"/><circle cx="0" cy="54" r="11" fill="#f5dfc0"/>`)}</g>
    <g data-p="headG">
      ${mpf(`
        <!-- Quilled crown & soft cream face -->
        <path d="M-56,-198 C-62,-248 54,-252 60,-198 C56,-152 -52,-152 -56,-198 Z" fill="#70472e"/>
        <circle cx="-46" cy="-214" r="16" fill="#ebd0ab"/><circle cx="-46" cy="-214" r="9" fill="#d99f8c"/>
        <circle cx="44" cy="-214" r="16" fill="#ebd0ab"/><circle cx="44" cy="-214" r="9" fill="#d99f8c"/>
        <ellipse cx="6" cy="-188" rx="54" ry="44" fill="#f0d5b1"/>
        <!-- Cute pointed hedgehog nose -->
        <ellipse cx="14" cy="-178" rx="22" ry="15" fill="#f7e4c8"/>
        <ellipse cx="20" cy="-182" rx="8" ry="6" fill="#2e1b10"/>
        <circle cx="18" cy="-184" r="2.2" fill="#fff" opacity=".75"/>
      `)}
      <g data-p="blush" opacity=".55"><ellipse cx="-24" cy="-174" rx="11" ry="6" fill="#eb8a82"/><ellipse cx="40" cy="-174" rx="11" ry="6" fill="#eb8a82"/></g>
      <g data-p="eyeO">
        <ellipse cx="-14" cy="-196" rx="9.5" ry="11.5" fill="#fff" stroke="${MP_INK}" stroke-width="2"/>
        <ellipse cx="26" cy="-196" rx="9.5" ry="11.5" fill="#fff" stroke="${MP_INK}" stroke-width="2"/>
        <g data-p="pupils">
          <circle cx="-12" cy="-196" r="5" fill="${MP_INK}"/><circle cx="-10.5" cy="-198" r="1.9" fill="#fff"/>
          <circle cx="28" cy="-196" r="5" fill="${MP_INK}"/><circle cx="29.5" cy="-198" r="1.9" fill="#fff"/>
        </g>
      </g>
      <g data-p="eyeC"><path d="M-22,-196 Q-14,-190 -6,-196 M18,-196 Q26,-190 34,-196" fill="none" stroke="${MP_INK}" stroke-width="2.8" stroke-linecap="round"/></g>
      <path data-p="browL" d="M-24,-212 L-4,-210" stroke="${MP_INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path data-p="browR" d="M16,-210 L36,-212" stroke="${MP_INK}" stroke-width="3.4" stroke-linecap="round"/>
      <path data-p="sweat" d="M-40,-212 Q-28,-190 -40,-180 Q-52,-190 -40,-212 Z" fill="#7bd3ff" stroke="#3c96c9" stroke-width="2"/>
      <use class="mouth" href="#mpX" transform="translate(8,-160)"/>
    </g>
  </g>`;
  bakeAll(g);
  const P = pieces(g);
  return {
    g, P,
    pose(o, f) {
      o = { ...REST_HH, ...o };
      const j = k => jit(f, k);
      const tn = Math.sign(o.turn || 1);
      tf(g, `translate(${(o.x + j(1) * .6).toFixed(1)},${(o.y + j(2) * .5).toFixed(1)}) scale(${(o.s * tn).toFixed(4)},${o.s.toFixed(4)})`);
      tf(P.all, `translate(0,${o.bob.toFixed(1)}) rotate(${(o.lean + j(3) * .35).toFixed(2)},0,-42)`);
      tf(P.legL, `translate(-20,-42) rotate(${o.legSwing.toFixed(1)})`);
      tf(P.legR, `translate(18,-42) rotate(${(-o.legSwing).toFixed(1)})`);
      tf(P.armL, `translate(-42,-124) rotate(${(24 + o.armL + j(4) * .5).toFixed(1)})`);
      tf(P.armR, `translate(40,-124) rotate(${(-24 - o.armR + j(5) * .5).toFixed(1)})`);
      tf(P.headG, `rotate(${(o.headR + j(6) * .5).toFixed(2)},0,-148)`);
      vis(P.eyeO, !o.shut); vis(P.eyeC, !!o.shut);
      tf(P.pupils, `translate(${(o.look * 3.6).toFixed(1)},0)`);
      tf(P.browL, `rotate(${(-16 * o.brow).toFixed(1)},-14,-211)`);
      tf(P.browR, `rotate(${(16 * o.brow).toFixed(1)},26,-211)`);
      vis(P.blush, !!o.blush);
      vis(P.sweat, !!o.sweat);
      setMpMouth(g, o.mouth);
    }
  };
}

/* ---------- 2. Grandma Hedgehog (慈祥刺猬外婆) ---------- */
const REST_GM = {
  x: 0, y: 0, s: 1, turn: -1, bob: 0, lean: 0, headR: 0,
  armL: 0, armR: 0, can: false, goldGlue: false, look: 0, shut: false, brow: 0, mouth: 'smile',
};

function grandmaPuppet(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<ellipse cx="0" cy="2" rx="76" ry="15" fill="url(#mpShadow)"/>
  <g data-p="all">
    <g data-p="armL">${mpf(`<rect x="-12" y="-6" width="24" height="74" rx="11" fill="#825b7a"/><circle cx="0" cy="70" r="12" fill="#ebd0ad"/>`)}</g>
    <!-- Cozy Lavender Cardigan & Embroidered Floral Apron -->
    ${mpf(`
      <path d="M-58,-196 C-72,-142 -78,-62 -68,-10 H68 C78,-62 72,-142 58,-196 Z" fill="#8c6284"/>
      <path d="M-46,-142 H46 L56,-12 H-56 Z" fill="#fbf3df"/>
      <path d="M-46,-142 H46" stroke="#c78fa8" stroke-width="8"/>
      <path d="M-32,-78 H32 V-44 Q0,-34 -32,-44 Z" fill="#f0e1c4" stroke="#c78fa8" stroke-width="3"/>
      <circle cx="0" cy="-60" r="7" fill="#e6a83b"/><circle cx="-12" cy="-58" r="4" fill="#639656"/><circle cx="12" cy="-58" r="4" fill="#639656"/>
      <ellipse cx="-26" cy="-4" rx="18" ry="9" fill="#523420"/><ellipse cx="26" cy="-4" rx="18" ry="9" fill="#523420"/>
    `)}
    <g data-p="armR">
      ${mpf(`<rect x="-12" y="-6" width="24" height="74" rx="11" fill="#9c7094"/><circle cx="0" cy="70" r="12" fill="#ebd0ad"/>`)}
      <!-- Copper Watering Can -->
      <g data-p="can" transform="translate(26,68) rotate(-14)">${mpf(`
        <rect x="-24" y="-20" width="48" height="44" rx="8" fill="#cf8646" stroke="#854b1c" stroke-width="3"/>
        <path d="M24,6 L58,-16 L64,-8 L24,18 Z" fill="#cf8646"/>
        <ellipse cx="62" cy="-12" rx="6" ry="12" fill="#e6b05c" transform="rotate(-30 62 -12)"/>
        <path d="M-24,-10 Q-44,-14 -44,6 Q-44,20 -24,16" fill="none" stroke="#854b1c" stroke-width="6"/>
      `)}</g>
      <!-- Golden Kintsugi Repair Bottle -->
      <g data-p="goldGlue" transform="translate(12,64) rotate(12)">${mpf(`
        <circle cx="0" cy="0" r="32" fill="url(#goldAura)"/>
        <rect x="-13" y="-14" width="26" height="36" rx="7" fill="#ffd447" stroke="#9e6b09" stroke-width="3"/>
        <polygon points="-7,-14 7,-14 0,-30" fill="#fff2b2"/>
        <circle cx="0" cy="4" r="6" fill="#fff8d6"/>
      `)}</g>
    </g>
    <g data-p="headG">
      ${mpf(`
        <!-- Silver-gray quill bun with red berry pin -->
        <circle cx="-38" cy="-296" r="28" fill="#a8a09c"/>
        <circle cx="-18" cy="-308" r="8" fill="#d94e3b"/><ellipse cx="-8" cy="-312" rx="9" ry="4.5" fill="#5e9654" transform="rotate(-24 -8 -312)"/>
        <path d="M-64,-250 C-72,-306 58,-312 64,-250 C60,-196 -58,-196 -64,-250 Z" fill="#9c938e"/>
        <ellipse cx="4" cy="-244" rx="56" ry="48" fill="#ebd0ad"/>
        <ellipse cx="14" cy="-234" rx="18" ry="12" fill="#f5e2c6"/>
        <ellipse cx="18" cy="-238" rx="7" ry="5" fill="#3a2315"/>
      `)}
      <g data-p="eyeO">
        <circle cx="-14" cy="-252" r="14" fill="#fffaf0" fill-opacity=".55" stroke="#c98e2b" stroke-width="4"/>
        <circle cx="24" cy="-252" r="14" fill="#fffaf0" fill-opacity=".55" stroke="#c98e2b" stroke-width="4"/>
        <line x1="0" y1="-252" x2="10" y2="-252" stroke="#c98e2b" stroke-width="4"/>
        <g data-p="pupils">
          <circle cx="-14" cy="-252" r="4.8" fill="${MP_INK}"/><circle cx="-12.5" cy="-254" r="1.7" fill="#fff"/>
          <circle cx="24" cy="-252" r="4.8" fill="${MP_INK}"/><circle cx="25.5" cy="-254" r="1.7" fill="#fff"/>
        </g>
      </g>
      <g data-p="eyeC">
        <circle cx="-14" cy="-252" r="14" fill="none" stroke="#c98e2b" stroke-width="4"/>
        <circle cx="24" cy="-252" r="14" fill="none" stroke="#c98e2b" stroke-width="4"/>
        <path d="M-21,-252 Q-14,-246 -7,-252 M17,-252 Q24,-246 31,-252" fill="none" stroke="${MP_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <path data-p="browL" d="M-26,-270 Q-14,-274 -4,-270" fill="none" stroke="#7d726c" stroke-width="3.5" stroke-linecap="round"/>
      <path data-p="browR" d="M14,-270 Q24,-274 36,-270" fill="none" stroke="#7d726c" stroke-width="3.5" stroke-linecap="round"/>
      <use class="mouth" href="#mpsmile" transform="translate(8,-214)"/>
    </g>
  </g>`;
  bakeAll(g);
  const P = pieces(g);
  return {
    g, P,
    pose(o, f) {
      o = { ...REST_GM, ...o };
      const j = k => jit(f, k);
      const tn = Math.sign(o.turn || 1);
      tf(g, `translate(${(o.x + j(11) * .6).toFixed(1)},${(o.y + j(12) * .5).toFixed(1)}) scale(${(o.s * tn).toFixed(4)},${o.s.toFixed(4)})`);
      tf(P.all, `translate(0,${o.bob.toFixed(1)}) rotate(${(o.lean + j(13) * .25).toFixed(2)},0,-60)`);
      tf(P.armL, `translate(-52,-172) rotate(${(18 + o.armL + j(14) * .4).toFixed(1)})`);
      tf(P.armR, `translate(52,-172) rotate(${(-18 - o.armR + j(15) * .4).toFixed(1)})`);
      vis(P.can, !!o.can);
      vis(P.goldGlue, !!o.goldGlue);
      tf(P.headG, `rotate(${(o.headR + j(16) * .4).toFixed(2)},0,-196)`);
      vis(P.eyeO, !o.shut); vis(P.eyeC, !!o.shut);
      tf(P.pupils, `translate(${(o.look * 3.2).toFixed(1)},0)`);
      tf(P.browL, `rotate(${(-12 * o.brow).toFixed(1)},-14,-270)`);
      tf(P.browR, `rotate(${(12 * o.brow).toFixed(1)},24,-270)`);
      setMpMouth(g, o.mouth);
    }
  };
}

/* ---------- 3. Orange Tabby Cat (小橘猫米团) ---------- */
const REST_CAT = { x: 0, y: 0, s: 1, turn: -1, bob: 0, tail: 0, headR: 0, earDroop: 0, shut: false, tear: false, mouth: 'X', show: true };

function catPuppet(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<ellipse cx="0" cy="2" rx="52" ry="11" fill="url(#mpShadow)"/>
  <g data-p="all">
    <g data-p="tail">${mpf(`<path d="M-24,-18 C-74,-34 -94,-96 -64,-122 C-52,-130 -40,-116 -52,-104 C-68,-88 -54,-46 -18,-34 Z" fill="#e6893a"/>`)}</g>
    ${mpf(`
      <ellipse cx="0" cy="-42" rx="46" ry="44" fill="#ed9444"/>
      <ellipse cx="10" cy="-36" rx="26" ry="30" fill="#fce8cc"/>
      <ellipse cx="-22" cy="-4" rx="14" ry="8" fill="#fce8cc"/><ellipse cx="18" cy="-4" rx="14" ry="8" fill="#fce8cc"/>
    `)}
    <g data-p="headG">
      <g data-p="earL">${mpf(`<polygon points="-32,-102 -36,-146 -6,-116" fill="#ed9444"/><polygon points="-30,-108 -32,-134 -12,-116" fill="#f5b8b0"/>`)}</g>
      <g data-p="earR">${mpf(`<polygon points="32,-102 36,-146 6,-116" fill="#ed9444"/><polygon points="30,-108 32,-134 12,-116" fill="#f5b8b0"/>`)}</g>
      ${mpf(`
        <ellipse cx="0" cy="-96" rx="44" ry="38" fill="#f29b4b"/>
        <path d="M-12,-130 L-6,-116 M0,-133 V-115 M12,-130 L6,-116" stroke="#b85c1f" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="0" cy="-84" rx="18" ry="12" fill="#fce8cc"/>
        <polygon points="-5,-90 5,-90 0,-84" fill="#d96b6b"/>
        <path d="M-28,-86 L-50,-90 M-28,-80 L-50,-78 M28,-86 L50,-90 M28,-80 L50,-78" stroke="#6b3a1b" stroke-width="2.2" stroke-linecap="round"/>
      `)}
      <g data-p="eyeO">
        <ellipse cx="-16" cy="-100" rx="8" ry="9.5" fill="#fff" stroke="${MP_INK}" stroke-width="2"/>
        <ellipse cx="16" cy="-100" rx="8" ry="9.5" fill="#fff" stroke="${MP_INK}" stroke-width="2"/>
        <circle cx="-15" cy="-100" r="4.5" fill="#3a6b44"/><circle cx="-14" cy="-101" r="2" fill="#111"/>
        <circle cx="17" cy="-100" r="4.5" fill="#3a6b44"/><circle cx="18" cy="-101" r="2" fill="#111"/>
      </g>
      <g data-p="eyeC"><path d="M-22,-100 Q-16,-94 -10,-100 M10,-100 Q16,-94 22,-100" fill="none" stroke="${MP_INK}" stroke-width="2.6" stroke-linecap="round"/></g>
      <path data-p="tear" d="M-22,-88 Q-14,-74 -22,-66 Q-30,-74 -22,-88 Z" fill="#8ad8ff" stroke="#3c96c9" stroke-width="1.8"/>
      <use class="mouth" href="#mpX" transform="translate(0,-75) scale(0.85)"/>
    </g>
  </g>`;
  bakeAll(g);
  const P = pieces(g);
  return {
    g, P,
    pose(o, f) {
      o = { ...REST_CAT, ...o };
      vis(g, !!o.show);
      if (!o.show) return;
      const j = k => jit(f, k);
      const tn = Math.sign(o.turn || 1);
      tf(g, `translate(${(o.x + j(21) * .5).toFixed(1)},${(o.y + j(22) * .4).toFixed(1)}) scale(${(o.s * tn).toFixed(4)},${o.s.toFixed(4)})`);
      tf(P.all, `translate(0,${o.bob.toFixed(1)})`);
      tf(P.tail, `rotate(${(o.tail + j(23) * 1.4).toFixed(1)},-24,-24)`);
      tf(P.headG, `rotate(${(o.headR + j(24) * .5).toFixed(2)},0,-72)`);
      tf(P.earL, `rotate(${(-o.earDroop * 34).toFixed(1)},-24,-108)`);
      tf(P.earR, `rotate(${(o.earDroop * 34).toFixed(1)},24,-108)`);
      vis(P.eyeO, !o.shut); vis(P.eyeC, !!o.shut);
      vis(P.tear, !!o.tear);
      setMpMouth(g, o.mouth);
    }
  };
}

/* ---------- 4. Moon Pot Prop (intact | broken | glued | split | starry) ---------- */
function moonPotProp(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `
  <g data-p="intact" transform="translate(790,516)">${mpf(`
    <ellipse cx="0" cy="2" rx="66" ry="12" fill="url(#mpShadow)"/>
    <path d="M-48,0 L-60,-94 H60 L48,0 Z" fill="#3a72b0" stroke="#cde6ff" stroke-width="3.5"/>
    <rect x="-66" y="-104" width="132" height="16" rx="6" fill="#4c88c9"/>
    <path d="M8,-68 A22,22 0 1,0 18,-28 A17,17 0 1,1 8,-68 Z" fill="#ffe68c"/>
    <circle cx="-26" cy="-56" r="3.5" fill="#fff6cc"/><circle cx="28" cy="-42" r="4" fill="#fff6cc"/>
    <path d="M0,-104 Q-10,-162 4,-196" fill="none" stroke="#4f994a" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="-26" cy="-142" rx="26" ry="12" fill="#63ad5d" transform="rotate(-26 -26 -142)"/>
    <ellipse cx="28" cy="-152" rx="26" ry="12" fill="#529c4d" transform="rotate(24 28 -152)"/>
    <circle cx="4" cy="-204" r="32" fill="#ffe484" stroke="#e6a82e" stroke-width="4"/>
    <circle cx="4" cy="-204" r="14" fill="#f0982e"/>
  `)}</g>
  <g data-p="broken" transform="translate(790,762)">${mpf(`
    <ellipse cx="0" cy="8" rx="145" ry="30" fill="#59361d" opacity=".88"/>
    <path d="M-64,6 L-48,-76 L-4,-46 L32,-78 L52,6 Z" fill="#3a72b0" stroke="#d4eaff" stroke-width="3.5"/>
    <circle cx="-18" cy="-24" r="11" fill="#ffe68c"/>
    <path d="M-4,-58 Q36,-106 88,-74" fill="none" stroke="#4f944a" stroke-width="8" stroke-linecap="round"/>
    <circle cx="94" cy="-70" r="20" fill="#ffd45a"/><circle cx="94" cy="-70" r="9" fill="#d97c24"/>
    <polygon points="-118,2 -78,-22 -64,14 -106,24" fill="#4c88c9" stroke="#ffe68c" stroke-width="3"/>
    <polygon points="78,-4 122,-26 138,10 92,22" fill="#3568a1" stroke="#ffe68c" stroke-width="3"/>
    <polygon points="-24,26 24,14 14,44 -34,42" fill="#5a96d6" stroke="#ffe68c" stroke-width="3"/>
  `)}</g>
  <g data-p="glued" transform="translate(790,516)">${mpf(`
    <ellipse cx="0" cy="2" rx="68" ry="12" fill="url(#mpShadow)"/>
    <path d="M-48,0 L-58,-92 H58 L48,0 Z" fill="#3a72b0" stroke="#cde6ff" stroke-width="3"/>
    <path d="M-44,-86 L-4,-40 L38,-88 M-4,-40 L10,-2 M-32,-38 L-4,-40" fill="none" stroke="#fffaf0" stroke-width="7" stroke-dasharray="8 5"/>
    <path d="M0,-92 Q12,-142 26,-160" fill="none" stroke="#539e4c" stroke-width="8" stroke-linecap="round"/>
    <circle cx="28" cy="-164" r="20" fill="#ffd45a"/>
  `)}</g>
  <g data-p="split" transform="translate(790,516)">${mpf(`
    <ellipse cx="0" cy="10" rx="132" ry="20" fill="#59361d" opacity=".88"/>
    <path d="M-76,4 L-88,-78 L-28,-38 L-16,4 Z" fill="#3a72b0" stroke="#cde6ff" stroke-width="3"/>
    <path d="M76,4 L88,-78 L28,-38 L16,4 Z" fill="#3568a1" stroke="#cde6ff" stroke-width="3"/>
    <path d="M-12,-28 Q35,-64 78,-42" fill="none" stroke="#4f944a" stroke-width="7"/>
    <circle cx="82" cy="-40" r="16" fill="#ffd45a"/>
  `)}</g>
  <g data-p="starry" transform="translate(790,516)">
    <circle cx="0" cy="-98" r="145" fill="url(#goldAura)"/>
    ${mpf(`
      <ellipse cx="0" cy="2" rx="70" ry="12" fill="url(#mpShadow)"/>
      <path d="M-50,0 L-64,-98 H64 L50,0 Z" fill="#2d5f99" stroke="#ffe78f" stroke-width="4.5"/>
      <rect x="-70" y="-110" width="140" height="17" rx="6" fill="#3c73b3" stroke="#ffe78f" stroke-width="3"/>
      <!-- Glowing Golden Kintsugi Seams -->
      <path d="M-48,-92 L-2,-42 L44,-92 M-2,-42 L14,0 M-38,-38 L-2,-42 M-2,-42 L36,-28" fill="none" stroke="#ffd859" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-24" cy="-64" r="5" fill="#fff9d6"/><circle cx="26" cy="-58" r="5.5" fill="#fff9d6"/><circle cx="-2" cy="-42" r="7" fill="#fff9d6"/>
      <!-- Radiant Moonflower -->
      <path d="M0,-110 Q-8,-172 2,-210" fill="none" stroke="#4fa64a" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="-30" cy="-152" rx="28" ry="13" fill="#68ba61" transform="rotate(-24 -30 -152)"/>
      <ellipse cx="32" cy="-160" rx="28" ry="13" fill="#57a851" transform="rotate(24 32 -160)"/>
      <circle cx="2" cy="-218" r="38" fill="#ffe891" stroke="#f4b942" stroke-width="5"/>
      <circle cx="2" cy="-218" r="16" fill="#f79f2e"/>
    `)}
  </g>`;
  bakeAll(g);
  const P = pieces(g);
  return {
    g,
    pose(mode = 'intact', f = 0) {
      for (const k of ['intact', 'broken', 'glued', 'split', 'starry']) vis(P[k], k === mode);
      if (mode === 'starry') {
        const s = 1 + 0.025 * Math.sin(f * 0.45);
        tf(P.starry, `translate(790,516) scale(${s.toFixed(3)})`);
      }
    }
  };
}

/* ---------- 5. Striped Red Ball, Closet Mess, Rain & Golden Sparkles ---------- */
function redBallProp(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = mpf(`<circle r="28" fill="#e04f3d" stroke="#fff2d6" stroke-width="4"/><path d="M-20,-10 Q0,10 20,-10 M-22,12 Q0,-6 22,12" fill="none" stroke="#fff2d6" stroke-width="4" stroke-linecap="round"/>`);
  bakeAll(g);
  return {
    g,
    pose(x, y, rot = 0, show = true) {
      vis(g, show);
      if (show) tf(g, `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})`);
    }
  };
}

function closetMessProp(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = mpf(`
    <ellipse cx="265" cy="642" rx="95" ry="22" fill="#59361d" opacity=".9"/>
    <polygon points="222,616 262,598 274,634 228,642" fill="#3a72b0" stroke="#cde6ff" stroke-width="3"/>
    <polygon points="282,626 322,612 316,644 274,644" fill="#528ed1" stroke="#ffe68c" stroke-width="3"/>
  `);
  bakeAll(g);
  return { g, pose(show) { vis(g, !!show); } };
}

function rainProp(parent) {
  const g = mk('g', { stroke: '#a8dcff', 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: 0.85 }, parent);
  const drops = Array.from({ length: 14 }, (_, i) => {
    const x = 1048 + (i % 7) * 50;
    const y = 115 + Math.floor(i / 7) * 130;
    return `<line x1="${x}" y1="${y}" x2="${x - 16}" y2="${y + 52}"/>`;
  }).join('');
  g.innerHTML = drops;
  return {
    g,
    pose(show, f) {
      vis(g, !!show);
      if (show) tf(g, `translate(${(-((f * 7) % 36)).toFixed(1)},${((f * 22) % 90).toFixed(1)})`);
    }
  };
}

function sparkleProp(parent) {
  const g = mk('g', {}, parent);
  const pts = [[695,385,18],[885,365,22],[742,275,16],[852,295,19],[790,235,24],[660,460,15],[920,455,16]];
  g.innerHTML = pts.map(([x, y, r]) =>
    `<path d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r} Z" fill="#fff6b8"/>`
  ).join('');
  return {
    g,
    pose(show, f) {
      vis(g, !!show);
      if (show) g.setAttribute('opacity', (0.62 + 0.38 * Math.sin(f * 0.65)).toFixed(2));
    }
  };
}
