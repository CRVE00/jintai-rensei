const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let spd = 1, sc = { red: 0, blue: 0 }, setN = 1, wait = 0, over = false;

function initMap() {
  walls = [{ x: 385, y: 245, w: 30, h: 50 }];
  pads = [];
  [[140, 80, 35, 110], [250, 200, 90, 30], [110, 330, 70, 30], [340, 90, 30, 80]].forEach(([x, y, w, h]) => {
    walls.push({ x, y, w, h }, { x: W - x - w, y: H - y - h, w, h });
  });
  [[210, 120], [310, 350]].forEach(([x, y]) => {
    pads.push({ x, y, r: 22 }, { x: W - x, y: H - y, r: 22 });
  });
}

function initSet() {
  initMap(); bots = []; buls = []; mines = []; fxs = [];
  [[60, 110, 'SPEED'], [60, 270, 'SMALL'], [60, 430, 'SPEED']].forEach(([x, y, u], i) => {
    bots.push(new Bot(`r${i}`, 'red', i, x, y, u), new Bot(`b${i}`, 'blue', i, W - x, H - y, u));
  });
  document.getElementById('st').textContent = `SET ${setN}`;
}
function reset() { sc = { red: 0, blue: 0 }; setN = 1; over = false; wait = 0; updSc(); initSet(); }
function updSc() { document.getElementById('sr').textContent = sc.red; document.getElementById('sb').textContent = sc.blue; }

function step() {
  if (over) return;
  if (wait > 0) { if (--wait === 0) { setN++; initSet(); } return; }
  bots.forEach(b => b.update());

  for (let i = buls.length - 1; i >= 0; i--) {
    const b = buls[i];
    if (--b.life <= 0) { buls.splice(i, 1); continue; }
    let bnc = false;
    b.x += b.vx;
    if (b.x <= 4 || b.x >= W - 4 || walls.some(w => hitRect(b.x, b.y, 4, w))) { b.vx *= -1; b.x += b.vx; bnc = true; }
    b.y += b.vy;
    if (b.y <= 4 || b.y >= H - 4 || walls.some(w => hitRect(b.x, b.y, 4, w))) { b.vy *= -1; b.y += b.vy; bnc = true; }
    if (bnc && --b.bnc < 0) { buls.splice(i, 1); continue; }
    const hit = bots.find(t => t.alive && t.team !== b.team && dist(t, b) < t.r + 4);
    if (hit) { hit.dmg(18); fxs.push({ x: b.x, y: b.y, r: 2, mr: 12, c: '#fff', a: 1 }); buls.splice(i, 1); }
  }

  for (let i = mines.length - 1; i >= 0; i--) {
    const m = mines[i];
    if (--m.t <= 0) {
      fxs.push({ x: m.x, y: m.y, r: 5, mr: m.r, c: '#e83', a: 1 });
      bots.forEach(b => { if (b.alive && b.team !== m.team && dist(b, m) <= m.r + b.r) b.dmg(55); });
      mines.splice(i, 1);
    }
  }
  for (let i = fxs.length - 1; i >= 0; i--) {
    fxs[i].r += (fxs[i].mr - fxs[i].r) * 0.2;
    if ((fxs[i].a -= 0.05) <= 0) fxs.splice(i, 1);
  }

  const rA = bots.filter(b => b.team === 'red' && b.alive).length, bA = bots.filter(b => b.team === 'blue' && b.alive).length;
  if (!rA || !bA) {
    if (rA) sc.red++; else if (bA) sc.blue++;
    updSc();
    if (sc.red >= 5 || sc.blue >= 5) { over = true; document.getElementById('st').textContent = `WINNER: ${sc.red >= 5 ? 'RED' : 'BLUE'}!`; }
    else { wait = 120; document.getElementById('st').textContent = `SET ${setN} END`; }
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  pads.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = '#4b73'; ctx.fill(); ctx.strokeStyle = '#4b7'; ctx.stroke(); });
  walls.forEach(w => { ctx.fillStyle = '#2d3748'; ctx.fillRect(w.x, w.y, w.w, w.h); });
  mines.forEach(m => {
    const near = bots.some(b => b.alive && b.team !== m.team && dist(b, m) <= m.r + b.r + 8);
    ctx.globalAlpha = near ? 0.85 : 0.25;
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 7); ctx.strokeStyle = m.team === 'red' ? '#f55' : '#5af'; ctx.stroke();
    ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, 7); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
    ctx.globalAlpha = 1;
  });
  buls.forEach(b => { ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, 7); ctx.fillStyle = b.team === 'red' ? '#fbb' : '#9cf'; ctx.fill(); });
  bots.forEach(b => {
    if (!b.alive) return;
    if (b.uAct) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 4, 0, 7); ctx.strokeStyle = '#ec4'; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fillStyle = b.team === 'red' ? '#e33' : '#38c'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + Math.cos(b.ang) * (b.r + 6), b.y + Math.sin(b.ang) * (b.r + 6)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = '#4b7'; ctx.fillRect(b.x - 12, b.y - b.r - 8, 24 * (b.hp / 100), 3);
  });
  fxs.forEach(f => { ctx.globalAlpha = Math.max(0, f.a); ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.strokeStyle = f.c; ctx.stroke(); ctx.globalAlpha = 1; });

  ['red', 'blue'].forEach(t => {
    document.getElementById('p' + t[0]).innerHTML = bots.filter(b => b.team === t).map(b => {
      const u = b.uAct ? (b.uAct / 600) * 100 : (b.uChg / 600) * 100;
      const st = !b.alive ? '💀 観戦' : b.rel ? `🔄 ${(b.rel/60).toFixed(1)}s` : `🔫${b.ammo} 💣${2 - mines.filter(m => m.id === b.id).length}`;
      return `<div class="card ${t} ${b.alive ? '' : 'dead'}"><b>${b.name} [${b.ult}]</b><div class="bar"><div class="hp" style="width:${b.hp}%"></div></div>${st}<div class="bar"><div class="ult" style="width:${u}%"></div></div></div>`;
    }).join('');
  });
}

initSet();
(function loop() { for (let i = 0; i < spd; i++) step(); draw(); requestAnimationFrame(loop); })();
