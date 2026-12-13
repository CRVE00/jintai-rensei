const W = 800, H = 540;
let walls = [], pads = [], bots = [], buls = [], mines = [], fxs = [];

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hitRect = (cx, cy, r, w) => {
  const dx = cx - Math.max(w.x, Math.min(cx, w.x + w.w)), dy = cy - Math.max(w.y, Math.min(cy, w.y + w.h));
  return dx * dx + dy * dy < r * r;
};
const blockLine = (x1, y1, x2, y2) => {
  for (let i = 1; i < 12; i++) {
    const px = x1 + (x2 - x1) * (i / 12), py = y1 + (y2 - y1) * (i / 12);
    if (walls.some(w => px >= w.x && px <= w.x + w.w && py >= w.y && py <= w.y + w.h)) return true;
  }
  return false;
};

class Bot {
  constructor(id, team, i, x, y, ult) {
    Object.assign(this, { id, team, name: `${team[0].toUpperCase()}${i+1}`, x, y, vx: 0, vy: 0, r: 13, hp: 100, alive: true,
      ang: team === 'red' ? 0 : Math.PI, ammo: 16, rel: 0, cd: 0, mCd: 0, ult, uChg: 0, uAct: 0, bst: 0, aiT: 0, dir: { x: 0, y: 0 }, stop: false });
  }
  update() {
    if (!this.alive) return;
    if (this.cd > 0) this.cd--;
    if (this.mCd > 0) this.mCd--;
    if (this.bst > 0) this.bst--;
    if (this.rel > 0 && --this.rel === 0) this.ammo = 16;
    if (this.uAct > 0) this.uAct--;
    this.r = (this.uAct > 0 && this.ult === 'SMALL') ? 7 : 13;

    const en = bots.filter(b => b.alive && b.team !== this.team);
    if (!en.length) return;
    let near = en.sort((a, b) => dist(this, a) - dist(this, b))[0];
    let vis = en.find(e => !blockLine(this.x, this.y, e.x, e.y));
    const tgt = vis || near, dTgt = dist(this, tgt);

    let dx = 0, dy = 0, danger = false;
    mines.forEach(m => {
      const d = dist(this, m);
      if (m.team !== this.team && d < m.r + this.r + 8) { dx += (this.x - m.x) / (d || 1) * 3; dy += (this.y - m.y) / (d || 1) * 3; danger = true; }
    });
    buls.forEach(b => {
      const d = dist(this, b);
      if (b.team !== this.team && d < 120 && (this.x - b.x) * b.vx + (this.y - b.y) * b.vy > 0) {
        const s = ((this.x - b.x) * -b.vy + (this.y - b.y) * b.vx) >= 0 ? 1 : -1;
        dx += (-b.vy / 4.3) * s * 2; dy += (b.vx / 4.3) * s * 2; danger = true;
      }
    });

    if (--this.aiT <= 0) {
      this.aiT = 40 + Math.random() * 35;
      this.stop = !vis && !danger && this.uChg < 600 && !this.uAct && Math.random() < 0.55;
      const a = Math.random() * Math.PI * 2;
      this.dir = { x: Math.cos(a), y: Math.sin(a) };
    }

    let mx = 0, my = 0;
    if (danger) { this.stop = false; mx = dx; my = dy; }
    else if (!this.stop || vis) {
      this.stop = false;
      const want = this.rel > 0 ? 300 : (this.uAct && this.ult === 'SPEED' ? 110 : 190);
      const push = dTgt > want + 40 ? 0.8 : (dTgt < want - 40 ? -0.8 : 0);
      mx = ((tgt.x - this.x) / (dTgt || 1)) * push + this.dir.x * 0.6;
      my = ((tgt.y - this.y) / (dTgt || 1)) * push + this.dir.y * 0.6;
      pads.forEach(p => { if (dist(this, p) < 110 && !this.bst) { mx += (p.x - this.x) / 110; my += (p.y - this.y) / 110; } });
      bots.forEach(a => { if (a !== this && a.alive && a.team === this.team && dist(this, a) < 50) { mx += (this.x - a.x) / 50; my += (this.y - a.y) / 50; } });
    }

    const ml = Math.hypot(mx, my);
    if (ml > 1) { mx /= ml; my /= ml; }
    if (ml < 0.05 && !this.uAct && this.uChg < 600) this.uChg++;

    let s = 2.1 * (this.uAct && this.ult === 'SPEED' ? 1.55 : 1) * (this.bst ? 1.45 : 1);
    this.vx = this.vx * 0.82 + mx * s * 0.18;
    this.vy = this.vy * 0.82 + my * s * 0.18;

    this.x = Math.max(this.r, Math.min(W - this.r, this.x + this.vx));
    walls.forEach(w => { if (hitRect(this.x, this.y, this.r, w)) this.x = this.vx > 0 ? w.x - this.r : w.x + w.w + this.r; });
    this.y = Math.max(this.r, Math.min(H - this.r, this.y + this.vy));
    walls.forEach(w => { if (hitRect(this.x, this.y, this.r, w)) this.y = this.vy > 0 ? w.y - this.r : w.y + w.h + this.r; });
    pads.forEach(p => { if (dist(this, p) < p.r + this.r) this.bst = 90; });

    let canShoot = false;
    if (vis) {
      const t = dist(this, vis) / 4.3;
      this.ang = Math.atan2(vis.y + vis.vy * t * 0.7 - this.y, vis.x + vis.vx * t * 0.7 - this.x);
      canShoot = true;
    } else {
      const m = [[near.x, -near.y], [near.x, 2 * H - near.y], [-near.x, near.y], [2 * W - near.x, near.y]]
        .map(([x, y]) => Math.atan2(y - this.y, x - this.x))
        .find(a => !blockLine(this.x, this.y, this.x + Math.cos(a) * 180, this.y + Math.sin(a) * 180));
      this.ang = m ?? Math.atan2(near.y - this.y, near.x - this.x);
      canShoot = m !== undefined;
    }

    if (canShoot && !this.rel && !this.cd && this.ammo > 0) {
      if (--this.ammo <= 0) this.rel = 90;
      this.cd = 14;
      const a = this.ang + (Math.random() - 0.5) * 0.08;
      buls.push({ x: this.x + Math.cos(a) * (this.r + 5), y: this.y + Math.sin(a) * (this.r + 5), vx: Math.cos(a) * 4.3, vy: Math.sin(a) * 4.3, team: this.team, bnc: 2, life: 240 });
      this.vx -= Math.cos(a) * 2.1; this.vy -= Math.sin(a) * 2.1;
    }
    if (!this.mCd && mines.filter(m => m.id === this.id).length < 2 && dTgt < 230 && Math.random() < 0.07) {
      this.mCd = 180;
      mines.push({ x: this.x, y: this.y, id: this.id, team: this.team, t: 600, r: 44 });
    }
    if (this.uChg >= 600 && !this.uAct && (danger || vis || dTgt < 240)) {
      this.uChg = 0; this.uAct = 600;
      fxs.push({ x: this.x, y: this.y, r: 10, mr: 45, c: '#ec4', a: 1 });
    }
  }
  dmg(v) {
    if (!this.alive) return;
    if ((this.hp -= v) <= 0) { this.hp = 0; this.alive = false; fxs.push({ x: this.x, y: this.y, r: 8, mr: 40, c: this.team === 'red' ? '#f55' : '#5af', a: 1 }); }
  }
}
