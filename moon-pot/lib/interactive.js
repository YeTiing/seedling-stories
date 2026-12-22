/* interactive.js — Zero-preach interactive branching choices & ending collector for 碎掉的月亮花盆 (moon-pot). */
'use strict';

const MP_BRANCHES = [
  { id: 'glue',   label: '胶水偷粘' },
  { id: 'closet', label: '藏进衣柜' },
  { id: 'cat',    label: '推给小猫' },
  { id: 'honest', label: '星空花盆 ★' },
];
const MP_KEY = 'papermorph:moon-pot:branches';

function mpGetVisited() {
  try { const a = JSON.parse(localStorage.getItem(MP_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; }
}
function mpMark(id) {
  const arr = [...new Set([...mpGetVisited(), id])];
  try { localStorage.setItem(MP_KEY, JSON.stringify(arr)); } catch {}
  updateMpHud();
  return arr;
}

(function injectMpCss() {
  const st = document.createElement('style');
  st.textContent = `
    .mp-hud {
      position: absolute; top: 18px; left: 22px; z-index: 30; pointer-events: none;
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      background: rgba(251, 245, 232, .92); color: #362214;
      border: 2.5px solid #bfa074; border-radius: 999px;
      padding: 7px 18px; font: 700 18px/1.2 "PingFang SC","Microsoft YaHei",sans-serif;
      box-shadow: 0 6px 20px rgba(42, 22, 8, .28);
    }
    .mp-hud .chip { background: #ead9bc; color: #7a6046; padding: 2px 10px; border-radius: 999px; font-size: 15px; }
    .mp-hud .chip.got { background: #4c8a56; color: #fffaf0; }
    .mp-card {
      position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%);
      width: 1180px; max-width: 92%; z-index: 40; pointer-events: auto;
      background: rgba(251, 245, 232, .96); color: #352113;
      border: 3px solid #8f6338; border-radius: 18px; padding: 14px 20px 16px;
      box-shadow: 0 16px 42px rgba(28, 14, 4, .46), inset 0 0 0 2px #efe1c4;
      font-family: "PingFang SC","Microsoft YaHei",sans-serif;
      animation: mpPop .26s cubic-bezier(.22,1,.36,1) both;
    }
    @keyframes mpPop { from { opacity: 0; transform: translate(-50%, 24px) scale(.97); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }
    .mp-tag {
      display: inline-block; background: #3b6b8c; color: #fff8eb;
      font-size: 16px; font-weight: 800; padding: 4px 14px; border-radius: 999px; margin-bottom: 8px;
    }
    .mp-tag.warm { background: #c44a24; }
    .mp-q { font-size: 24px; font-weight: 800; margin: 0 0 13px; color: #2b1a0e; }
    .mp-grid { display: grid; gap: 11px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .mp-btn {
      display: flex; align-items: flex-start; gap: 12px; text-align: left;
      background: #fffaf0; color: #2f1d10; border: 2.5px solid #d4b68a; border-radius: 14px;
      padding: 12px 16px; cursor: pointer; transition: transform .13s, border-color .13s, background .13s;
      font: 700 19px/1.3 "PingFang SC","Microsoft YaHei",sans-serif;
    }
    .mp-btn:hover { background: #fff2d6; border-color: #c44a24; transform: translateY(-2px); }
    .mp-btn.honest { background: #eef7f4; border-color: #3b7d7a; }
    .mp-btn.honest:hover { background: #dcf0ea; border-color: #245c59; }
    .mp-key {
      flex: 0 0 auto; width: 32px; height: 32px; border-radius: 9px;
      background: #362214; color: #fbf4e4; display: inline-flex; align-items: center; justify-content: center;
      font-size: 17px; font-weight: 800; margin-top: 2px;
    }
    .mp-sub { display: block; font-size: 14.5px; font-weight: 500; color: #7a5f46; margin-top: 3px; }
    .mp-end {
      position: absolute; left: 50%; bottom: 28px; transform: translateX(-50%);
      width: 1020px; max-width: 92%; z-index: 45; pointer-events: auto; text-align: center;
      background: rgba(251, 245, 232, .97); color: #352113;
      border: 3.5px solid #c44a24; border-radius: 22px; padding: 20px 28px 22px;
      box-shadow: 0 22px 56px rgba(0,0,0,.55);
      font-family: "PingFang SC","Microsoft YaHei",sans-serif;
      animation: mpPop .3s cubic-bezier(.22,1,.36,1) both;
    }
    .mp-end-title { font-size: 29px; font-weight: 800; margin: 6px 0 8px; color: #2b1a0e; }
    .mp-end-desc { font-size: 19px; color: #5e4430; margin: 0 0 14px; line-height: 1.5; }
    .mp-pills { display: flex; justify-content: center; gap: 9px; flex-wrap: wrap; margin-bottom: 14px; }
    .mp-pill { padding: 4px 14px; border-radius: 999px; font-size: 16px; font-weight: 700; border: 2px solid #d5bf9c; background: #f2e8d4; color: #8c755c; }
    .mp-pill.got { background: #fbe3b2; border-color: #d48926; color: #6e3b09; }
    .mp-pill.now { background: #c44a24; border-color: #9e3d14; color: #fff8eb; }
    .mp-parent {
      text-align: left; margin: 0 auto 14px; max-width: 820px;
      background: #f3e8d2; border: 2px dashed #b9936a; border-radius: 12px; padding: 9px 14px;
      font-size: 15px; color: #5e442f; line-height: 1.5;
    }
    .mp-parent summary { cursor: pointer; font-weight: 800; color: #8c5a2b; }
    .mp-acts { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .mp-act {
      padding: 11px 22px; border-radius: 999px; font: 700 19px/1.2 "PingFang SC","Microsoft YaHei",sans-serif;
      cursor: pointer; border: 2.5px solid #362214; transition: transform .13s; text-decoration: none; display: inline-block;
    }
    .mp-act.primary { background: #3b7d7a; border-color: #245754; color: #fffaf0; }
    .mp-act.warm { background: #c44a24; border-color: #993414; color: #fffaf0; }
    .mp-act.sec { background: #fffaf0; color: #362214; }
    .mp-act:hover { transform: translateY(-2px); }
  `;
  document.head.appendChild(st);
})();

let MP_HUD = null;
function updateMpHud() {
  const ui = $('ui');
  if (!ui) return;
  if (!MP_HUD || !ui.contains(MP_HUD)) {
    MP_HUD = document.createElement('div');
    MP_HUD.className = 'mp-hud';
    ui.appendChild(MP_HUD);
  }
  const vis = mpGetVisited();
  MP_HUD.innerHTML = `<span>🌙 碎掉的月亮花盆</span>` + MP_BRANCHES.map(b =>
    `<span class="chip ${vis.includes(b.id) ? 'got' : ''}">${vis.includes(b.id) ? '★' : '○'} ${b.label}</span>`
  ).join('');
}

function mpClearCards() {
  document.querySelectorAll('.mp-card, .mp-end').forEach(el => el.remove());
}

function mpMountWhenWaiting(buildFn) {
  const gen = P.gen, ui = $('ui');
  let el = null;
  const clear = () => { el?.remove(); el = null; if (P.gen === gen) P.keys = null; };
  const iv = setInterval(() => {
    if (P.gen !== gen) { clearInterval(iv); clear(); return; }
    if (P.waiting && !el) {
      updateMpHud();
      el = buildFn(() => { clearInterval(iv); clear(); });
      if (el) ui.appendChild(el);
    } else if (!P.waiting && el) clear();
  }, 60);
}

function jumpBeat(id) {
  mpClearCards();
  const idx = BEATS.findIndex(b => b.id === id);
  if (idx >= 0) start(idx, true);
}

function buildChoiceCard(closeFn) {
  const visited = mpGetVisited();
  const card = document.createElement('div');
  card.className = 'mp-card';
  const opts = [
    { go: 'branch_glue',   cls: '',       txt: `🧴 偷偷涂白胶水粘起来${visited.includes('glue') ? '（已体验）' : ''}`,   sub: '摆回桌子上，盼着外婆别仔细看' },
    { go: 'branch_closet', cls: '',       txt: `🚪 扫进大衣柜里藏起来${visited.includes('closet') ? '（已体验）' : ''}`, sub: '先把碎片藏好，装作什么都没发生' },
    { go: 'branch_cat',    cls: '',       txt: `🐱 推给窗台上的小橘猫${visited.includes('cat') ? '（已体验）' : ''}`,    sub: '说是小橘猫米团跳上桌子碰碎的' },
    { go: 'branch_honest', cls: 'honest', txt: `💛 深呼吸，马上告诉外婆${visited.includes('honest') ? '（已达成 ★）' : ''}`, sub: '鼓起勇气说出真相，主动一起收拾' },
  ];
  card.innerHTML = `
    <span class="mp-tag warm">👣 外婆正端着水壶走上楼梯…</span>
    <div class="mp-q">月亮花盆摔碎了！如果你是小刺猬豆豆，现在你会怎么做？</div>
    <div class="mp-grid"></div>
  `;
  const grid = card.querySelector('.mp-grid');
  opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mp-btn ' + o.cls;
    btn.innerHTML = `<span class="mp-key">${i + 1}</span><div>${o.txt}<span class="mp-sub">${o.sub}</span></div>`;
    btn.onclick = () => { closeFn?.(); jumpBeat(o.go); };
    grid.appendChild(btn);
  });
  P.keys = e => {
    const k = parseInt(e.key, 10);
    if (k >= 1 && k <= opts.length) { closeFn?.(); jumpBeat(opts[k - 1].go); return true; }
    return false;
  };
  return card;
}

function askMoonPotChoice() {
  updateMpHud();
  mpMountWhenWaiting(close => buildChoiceCard(close));
}

function showChoiceMenuNow() {
  mpClearCards();
  $('ui')?.appendChild(buildChoiceCard(() => mpClearCards()));
}

function askBranchAftermath({ id, tag, title, desc, honestLabel }) {
  mpMountWhenWaiting(close => {
    mpMark(id);
    const visited = mpGetVisited();
    const card = document.createElement('div');
    card.className = 'mp-end';
    card.innerHTML = `
      <span class="mp-tag">${tag}</span>
      <div class="mp-end-title">${title}</div>
      <div class="mp-end-desc">${desc}</div>
      <div class="mp-pills">
        ${MP_BRANCHES.map(b => `<span class="mp-pill ${b.id === id ? 'now' : (visited.includes(b.id) ? 'got' : '')}">${visited.includes(b.id) ? '★ ' : ''}${b.label}</span>`).join('')}
      </div>
      <div class="mp-acts">
        <button class="mp-act primary" id="goHonest">${honestLabel || '💛 不藏了，现在向外婆坦白！'}</button>
        <button class="mp-act sec" id="goBack">⏪ 时光倒流，试试别的做法</button>
      </div>
    `;
    card.querySelector('#goHonest').onclick = () => { close(); jumpBeat('branch_honest'); };
    card.querySelector('#goBack').onclick = () => { close(); showChoiceMenuNow(); };
    return card;
  });
}

function askStarryEnding() {
  mpMountWhenWaiting(close => {
    mpMark('honest');
    const visited = mpGetVisited();
    const card = document.createElement('div');
    card.className = 'mp-end';
    card.innerHTML = `
      <span class="mp-tag warm">🌙✨ 暖心真结局 · 金缮星空花盆</span>
      <div class="mp-end-title">碎掉的花盆，变成了全世界独一无二的星空！</div>
      <div class="mp-end-desc">深呼吸说出真话以后，小刺猬心里沉甸甸的大石头一下子消失了。外婆拿出的金粉胶水让每一道裂缝都发出了星光，小橘猫也开心地跳回了窗台！</div>
      <div class="mp-pills">
        ${MP_BRANCHES.map(b => `<span class="mp-pill ${b.id === 'honest' ? 'now' : (visited.includes(b.id) ? 'got' : '')}">${visited.includes(b.id) ? '★ ' : ''}${b.label}</span>`).join('')}
      </div>
      <details class="mp-parent">
        <summary>👨‍👩‍👧 家长共读小提示（点击展开，小朋友玩时默认收起）</summary>
        <div style="margin-top:6px">可以和孩子轻松聊一句：「刚才试着涂胶水、藏衣柜或推给小猫的时候，小刺猬心里是什么感觉呀？以后如果不小心打碎东西，我们也可以像外婆和豆豆一样，先深呼吸说出来，再一起想办法修补哦！」</div>
      </details>
      <div class="mp-acts">
        <button class="mp-act warm" id="tryOthers">⏪ 探索其他选择结局</button>
        <button class="mp-act sec" id="replayAll">🎬 从头再看一遍</button>
        <a class="mp-act sec" href="../../values-garden/">🌱 去小种子绘本馆</a>
      </div>
    `;
    card.querySelector('#tryOthers').onclick = () => { close(); showChoiceMenuNow(); };
    card.querySelector('#replayAll').onclick = () => { close(); jumpBeat('scene1'); };
    return card;
  });
}
