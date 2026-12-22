/* scenes.js — 5 multi-shot cinematic scenes with shallow-DOF close-ups, lip-sync & SFX for 碎掉的月亮花盆 (moon-pot). */
'use strict';

const PRE_S1 = 0.45, PRE_B = 0.4;

/* ---------- BEAT 0: Opening Film (Intact Pot -> Ball Throw -> CRASH! -> Grandma Footsteps) ---------- */
function scene1(p, D) {
  const { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles } = atticStage(p, 'scene1', MP_VIEWS.wide);

  const tH1 = clipAt('scene1', PRE_S1, 's1_h1');
  const tH2 = clipAt('scene1', PRE_S1, 's1_h2');
  const tN2 = clipAt('scene1', PRE_S1, 's1_n2');
  const tG1 = clipAt('scene1', PRE_S1, 's1_g1');

  // Cinematic camera choreography: Wide establishing -> Pot close-up -> Wide ball play -> HH CU -> CRASH wide + shake -> Choice frame!
  cam.to(MP_VIEWS.potCU, 1.8, 1.4).soft(2.0, true);
  cam.cut(MP_VIEWS.wide, tH1 - 0.15).soft(tH1 - 0.15, false);
  cam.to(MP_VIEWS.hhCU, tH2 - 0.1, 0.45).soft(tH2, true);
  cam.cut(MP_VIEWS.wide, tN2 - 0.55).soft(tN2 - 0.55, false);
  cam.shake(tN2 + 0.05, 0.55, 16);
  cam.to(MP_VIEWS.choice, tG1 + 0.2, 1.2);

  // Synced Foley SFX!
  sfx('scene1', tH1 + 0.9, 'pop', .7);
  sfx('scene1', tH2 + 0.3, 'whoosh', .8);
  sfx('scene1', tN2 + 0.02, 'shatter', .95);
  sfx('scene1', tN2 + 3.8, 'patter', .75);

  stopClock(D, (q, f) => {
    const crashed = q >= tN2 + 0.02;
    rain.pose(false, f);
    closetMess.pose(false);
    sparkles.pose(false, f);
    gm.pose({ x: 1680, y: 805, s: 0.96, turn: -1 }, f); // still downstairs

    pot.pose(crashed ? 'broken' : 'intact', f);

    // Animated Red Ball: bounces playfully -> launches high -> smashes pot -> rolls to rest on table!
    if (q < tH2) {
      const bx = 625 + Math.sin(q * 3.0) * 58;
      const by = 772 - Math.abs(Math.sin(q * 5.6)) * 58;
      ball.pose(bx, by, q * 180, true);
    } else if (!crashed) {
      const u = span(q, tH2, tN2 + 0.02);
      const bx = 615 + u * 178;
      const by = 740 - Math.sin(u * Math.PI) * 340 - u * 270;
      ball.pose(bx, by, u * 540, true);
    } else {
      const u = span(q, tN2 + 0.02, tN2 + 1.1);
      ball.pose(793 + u * 112, 465 + Math.sin(u * Math.PI) * -32 + u * 28, 540 + u * 140, true);
    }

    // Orange Cat peacefully perched on the moonlit windowsill (startles when pot breaks!)
    cat.pose({
      x: 1205, y: 398, s: 0.86, turn: -1,
      bob: crashed && q < tN2 + 1.0 ? -Math.sin((q - tN2) * Math.PI) * 28 : Math.sin(q * 2.2) * 2,
      tail: Math.sin(q * 3.2) * 14,
      headR: crashed ? -12 : Math.sin(q * 1.4) * 5,
      shut: !crashed && blinking(q, [2.4, 6.8, 12.2]),
      mouth: crashed && q < tN2 + 1.2 ? 'O' : 'X',
      show: true,
    }, f);

    // Little Hedgehog: plays happily -> panics throwing ball -> freezes in shock!
    const hhM = lips(q, 'scene1', PRE_S1, 's1_h1', 's1_h2');
    const playWalk = q >= tH1 && q < tH2;
    hh.pose({
      x: crashed ? 515 : (playWalk ? 535 + Math.sin(q * 2.6) * 28 : 535),
      y: 805, s: 0.96, turn: 1,
      bob: playWalk ? -Math.abs(Math.sin(q * 5.2)) * 12 : Math.sin(q * 3) * 2.5,
      lean: crashed ? -8 : (between(q, tH2, tN2) ? -12 : 4),
      legSwing: playWalk ? Math.sin(q * 10) * 22 : 0,
      armL: crashed ? -95 : (playWalk ? Math.sin(q * 6) * 40 : 12),
      armR: crashed ? -105 : (between(q, tH2, tN2) ? -120 : -20 + Math.sin(q * 6) * 35),
      headR: crashed ? 10 : (between(q, tH2, tN2) ? -14 : 0),
      brow: crashed ? 1.0 : (between(q, tH2, tN2) ? 0.8 : -0.2),
      blush: !crashed && q < tH2,
      sweat: crashed,
      shut: blinking(q, [3.2, 9.5, 19.2, 27.4]),
      mouth: hhM !== 'X' ? hhM : (crashed ? 'O' : 'smile'),
    }, f);

    cam.apply(q, f);
  });
}

/* ---------- BEAT 1: Branch Glue (Messy Glue -> Grandma Waters -> Splits Again!) ---------- */
function branch_glue(p, D) {
  const { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles } = atticStage(p, 'branch_glue', MP_VIEWS.wide);

  const tG1 = clipAt('branch_glue', PRE_B, 'g_g1');
  const tN1 = clipAt('branch_glue', PRE_B, 'g_n1');

  cam.to(MP_VIEWS.potCU, 1.2, 1.0).soft(1.4, true);
  cam.cut(MP_VIEWS.wide, tG1 - 0.3).soft(tG1 - 0.3, false);
  cam.shake(tN1 + 0.1, 0.5, 14);
  cam.to(MP_VIEWS.hhCU, tN1 + 3.2, 1.2).soft(tN1 + 3.4, true);
  cam.to(MP_VIEWS.choice, D - 1.5, 1.1).soft(D - 1.4, false);

  sfx('branch_glue', tG1 - 0.4, 'door', .7);
  sfx('branch_glue', tN1 + 0.05, 'shatter', .92);
  sfx('branch_glue', tN1 + 1.2, 'sting', .65);

  stopClock(D, (q, f) => {
    const split = q >= tN1 + 0.05;
    rain.pose(false, f); closetMess.pose(false); sparkles.pose(false, f);
    ball.pose(905, 493, 40, true);
    pot.pose(split ? 'split' : 'glued', f);

    cat.pose({ x: 1205, y: 398, s: 0.86, turn: -1, tail: Math.sin(q * 2.6) * 12, shut: blinking(q, [4.2, 13.5]), show: true }, f);

    const gmX = tween(q, tG1 - 0.5, 1.6, 1540, 1085);
    const gmM = lips(q, 'branch_glue', PRE_B, 'g_g1');
    gm.pose({
      x: gmX, y: 805, s: 0.96, turn: -1,
      bob: q < tG1 + 1.1 ? -Math.abs(Math.sin(q * 6)) * 6 : Math.sin(q * 2.5) * 2,
      armR: between(q, tG1 + 2.4, tN1 + 0.4) ? -72 : -18,
      can: true,
      brow: split ? 0.9 : 0,
      shut: blinking(q, [9.2, 18.4]),
      mouth: gmM !== 'X' ? gmM : (split ? 'O' : 'smile'),
    }, f);

    const hhM = lips(q, 'branch_glue', PRE_B, 'g_h1');
    hh.pose({
      x: 505, y: 805, s: 0.96, turn: 1,
      lean: split ? 14 : -4,
      headR: split ? 20 : 0,
      armL: split ? 10 : -45, armR: split ? 10 : -65,
      brow: split ? 1.0 : 0.7, sweat: true,
      shut: blinking(q, [3.1, 11.4, 21.0]),
      mouth: hhM !== 'X' ? hhM : (split ? 'frown' : 'X'),
    }, f);

    cam.apply(q, f);
  });
}

/* ---------- BEAT 2: Branch Closet (Stuffed in Wardrobe -> Soil Leaks -> Heart Pounding!) ---------- */
function branch_closet(p, D) {
  const { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles } = atticStage(p, 'branch_closet', MP_VIEWS.wardrobeCU);

  const tG1 = clipAt('branch_closet', PRE_B, 'c_g1');
  const tN1 = clipAt('branch_closet', PRE_B, 'c_n1');

  cam.soft(0, true);
  cam.cut(MP_VIEWS.wide, tG1 - 0.3).soft(tG1 - 0.3, false);
  cam.to(MP_VIEWS.wardrobeCU, tN1 + 0.2, 1.0).soft(tN1 + 0.4, true);
  cam.to(MP_VIEWS.choice, D - 1.6, 1.2).soft(D - 1.5, false);

  sfx('branch_closet', 0.6, 'whoosh', .65);
  sfx('branch_closet', tG1 - 0.4, 'door', .7);
  sfx('branch_closet', tN1 + 0.8, 'sting', .6);

  stopClock(D, (q, f) => {
    rain.pose(false, f); sparkles.pose(false, f);
    closetMess.pose(true);
    pot.pose('none', f);
    ball.pose(905, 493, 40, true);
    cat.pose({ x: 1205, y: 398, s: 0.86, turn: -1, tail: Math.sin(q * 2.5) * 10, shut: blinking(q, [5.1, 15.2]), show: true }, f);

    const gmX = tween(q, tG1 - 0.5, 1.6, 1540, 1085);
    const gmM = lips(q, 'branch_closet', PRE_B, 'c_g1');
    gm.pose({
      x: gmX, y: 805, s: 0.96, turn: -1,
      headR: Math.sin(q * 2.2) * 8,
      can: true, brow: 0.8,
      shut: blinking(q, [10.4, 20.1]),
      mouth: gmM !== 'X' ? gmM : 'frown',
    }, f);

    const hhM = lips(q, 'branch_closet', PRE_B, 'c_h1');
    const tremble = q >= tG1 ? Math.sin(q * 28) * 3.5 : 0;
    hh.pose({
      x: 475 + tremble, y: 805, s: 0.96, turn: 1,
      lean: q >= tG1 ? 10 : -6, headR: q >= tN1 ? 18 : 4,
      armL: -30, armR: -30, brow: 1.0, sweat: true,
      shut: blinking(q, [3.5, 12.1, 22.4]),
      mouth: hhM !== 'X' ? hhM : 'frown',
    }, f);

    cam.apply(q, f);
  });
}

/* ---------- BEAT 3: Branch Cat (Blames Orange Cat -> Rain Falls -> Cat Runs Away Sad!) ---------- */
function branch_cat(p, D) {
  const { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles } = atticStage(p, 'branch_cat', MP_VIEWS.wide);

  const tC1 = clipAt('branch_cat', PRE_B, 'k_c1');
  const tN1 = clipAt('branch_cat', PRE_B, 'k_n1');

  cam.to(MP_VIEWS.catCU, tC1 - 0.1, 0.7).soft(tC1, true);
  cam.cut(MP_VIEWS.wide, tN1 - 0.2).soft(tN1 - 0.2, false);
  cam.to(MP_VIEWS.hhCU, tN1 + 3.2, 1.2).soft(tN1 + 3.4, true);
  cam.to(MP_VIEWS.choice, D - 1.5, 1.1).soft(D - 1.4, false);

  sfx('branch_cat', tN1 + 0.1, 'sting', .65);

  stopClock(D, (q, f) => {
    const raining = q >= tN1;
    const catLeft = q >= tN1 + 2.4;
    rain.pose(raining, f);
    closetMess.pose(false); sparkles.pose(false, f);
    pot.pose('broken', f);
    ball.pose(905, 493, 40, true);

    const catM = lips(q, 'branch_cat', PRE_B, 'k_c1');
    const catX = catLeft ? tween(q, tN1 + 2.4, 1.5, 1205, 1480) : 1205;
    cat.pose({
      x: catX, y: 398, s: 0.86, turn: catLeft ? 1 : -1,
      earDroop: q >= tC1 - 0.2 ? 1 : 0,
      tear: q >= tC1,
      headR: 12,
      mouth: catM !== 'X' ? catM : 'frown',
      show: q < tN1 + 3.8,
    }, f);

    gm.pose({
      x: 1095, y: 805, s: 0.96, turn: -1,
      headR: q >= tC1 ? -14 : 0,
      can: true, brow: 0.6,
      shut: blinking(q, [5.4, 15.8]),
      mouth: 'X',
    }, f);

    const hhM = lips(q, 'branch_cat', PRE_B, 'k_h1');
    hh.pose({
      x: 505, y: 805, s: 0.96, turn: 1,
      lean: raining ? 16 : 4, headR: raining ? 22 : -4,
      armR: q < tC1 ? -105 : 10,
      brow: 1.0, sweat: true,
      shut: blinking(q, [4.0, 14.5]),
      mouth: hhM !== 'X' ? hhM : 'frown',
    }, f);

    cam.apply(q, f);
  });
}

/* ---------- BEAT 4: True Ending — Honest Confession -> Golden Kintsugi Starry Moon Pot! ---------- */
function branch_honest(p, D) {
  const { cam, rain, closetMess, pot, ball, cat, hh, gm, sparkles } = atticStage(p, 'branch_honest', MP_VIEWS.wide);

  const tG1 = clipAt('branch_honest', PRE_B, 'h_g1');
  const tN1 = clipAt('branch_honest', PRE_B, 'h_n1');

  cam.to(MP_VIEWS.hhCU, 0.5, 0.8).soft(0.7, true);
  cam.cut(MP_VIEWS.gmCU, tG1 - 0.15).soft(tG1 - 0.15, true);
  cam.cut(MP_VIEWS.wide, tN1 - 0.25).soft(tN1 - 0.25, false);
  cam.to(MP_VIEWS.potCU, tN1 + 2.2, 1.3).soft(tN1 + 2.5, true);
  cam.to(MP_VIEWS.choice, D - 2.2, 1.4).soft(D - 2.0, false);

  sfx('branch_honest', tG1 + 4.8, 'chime', .85);
  sfx('branch_honest', tN1 + 1.8, 'chime', .95);
  sfx('branch_honest', tN1 + 5.2, 'applause', .55);

  stopClock(D, (q, f) => {
    const fixed = q >= tN1 + 1.6;
    rain.pose(false, f); closetMess.pose(false);
    sparkles.pose(fixed, f);
    ball.pose(905, 493, 40, true);
    pot.pose(fixed ? 'starry' : 'broken', f);

    // Cat leaps joyfully back onto the sill as starry pot blooms!
    cat.pose({
      x: 1205, y: 398, s: 0.86, turn: -1,
      bob: fixed ? -Math.abs(Math.sin(q * 5)) * 10 : Math.sin(q * 2.5) * 2,
      tail: Math.sin(q * 4.5) * 18,
      shut: blinking(q, [4.2, 13.8, 25.0]),
      mouth: fixed ? 'smile' : 'X',
      show: true,
    }, f);

    const gmM = lips(q, 'branch_honest', PRE_B, 'h_g1');
    gm.pose({
      x: 1080, y: 805, s: 0.96, turn: -1,
      bob: Math.sin(q * 2.6) * 2.5,
      armR: q >= tG1 + 3.5 ? -82 : -22,
      can: false,
      goldGlue: q >= tG1 + 3.2,
      brow: -0.3,
      shut: blinking(q, [8.4, 17.5, 29.0]),
      mouth: gmM !== 'X' ? gmM : 'smile',
    }, f);

    const hhM = lips(q, 'branch_honest', PRE_B, 'h_h1');
    hh.pose({
      x: fixed ? 560 : 515, y: 805, s: 0.96, turn: 1,
      bob: fixed ? -Math.abs(Math.sin(q * 5.2)) * 10 : Math.sin(q * 3) * 2,
      lean: q < tG1 ? 6 : 0,
      armL: fixed ? -115 : 15, armR: fixed ? -120 : -28,
      brow: q < tG1 ? 0.6 : -0.3,
      blush: q >= tG1,
      sweat: false,
      shut: blinking(q, [4.1, 14.2, 24.6]),
      mouth: hhM !== 'X' ? hhM : (q >= tG1 ? 'smile' : 'X'),
    }, f);

    cam.apply(q, f);
  });
}
