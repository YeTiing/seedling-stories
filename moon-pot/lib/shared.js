/* shared.js — Attic stage, camera framing views & timing helpers for 碎掉的月亮花盆 (moon-pot). */
'use strict';

function sceneTimes(scene, what) {
  const T_ = TIMINGS[scene];
  if (!T_) throw new Error(`${what}: no scene '${scene}' in timings.js (${Object.keys(TIMINGS).join(', ')})`);
  return T_;
}
const clipAt = (scene, pre, clip, t = 0) => {
  const P_ = sceneTimes(scene, 'clipAt').parts || {};
  if (!(clip in P_)) throw new Error(`clipAt: no clip '${clip}' in ${scene}`);
  return pre + P_[clip] + t;
};
const tween = (q, t0, d, a, b) => a + (b - a) * span(q, t0, t0 + d);
const between = (q, a, b) => q >= a && q < b;
const lips = (q, scene, pre, ...clips) => {
  for (const c of clips) {
    const m = mouthAt(c, q - clipAt(scene, pre, c));
    if (m !== 'X') return m;
  }
  return 'X';
};

const MP_VIEWS = {
  wide:      { x: 800,  y: 455, z: 1.0  },
  choice:    { x: 800,  y: 645, z: 0.94 },  // lifts floor, shards & hedgehog cleanly above choice card!
  hhCU:      { x: 540,  y: 615, z: 1.92 },  // shallow-DOF close-up on Little Hedgehog
  gmCU:      { x: 1120, y: 555, z: 1.85 },  // shallow-DOF close-up on Grandma
  catCU:     { x: 1205, y: 315, z: 2.15 },  // close-up on Orange Cat on the moonlit sill
  potCU:     { x: 790,  y: 435, z: 2.15 },  // close-up on the Moon Pot on the table
  brokenCU:  { x: 790,  y: 720, z: 1.95 },  // close-up on shattered shards on the rug
  wardrobeCU:{ x: 295,  y: 545, z: 1.75 },  // close-up on walnut wardrobe
};

function atticStage(p, sceneId, initView = MP_VIEWS.wide) {
  const cam = paperCam(p, 'attic', initView);
  sfx(sceneId, 0, 'room', .22, { loop: true });
  const rain = rainProp(cam.stage);
  const closetMess = closetMessProp(cam.stage);
  const pot = moonPotProp(cam.stage);
  const ball = redBallProp(cam.stage);
  const cat = catPuppet(cam.stage);
  const hh = hedgehogPuppet(cam.stage);
  const gm = grandmaPuppet(cam.stage);
  const sparkles = sparkleProp(cam.stage);
  return { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles };
}
