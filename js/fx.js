// エフェクト: パーティクル・画面揺れ・フラッシュ
const FX = (() => {
  let parts = [];
  let shake = 0;
  let flashes = []; // {color, t, dur, alpha}

  function spark(x, y, color, n = 10, power = 3.5) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = power * (0.4 + Math.random() * 0.8);
      parts.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 1.2,
        life: 14 + (Math.random() * 10) | 0,
        color,
        size: 2 + (Math.random() * 3) | 0,
        grav: 0.18,
      });
    }
  }

  // 輪状に広がる（捕獲成功・進化など）
  function ring(x, y, color, radius) {
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      parts.push({
        x: x + Math.cos(a) * 6,
        y: y + Math.sin(a) * 6,
        vx: Math.cos(a) * (radius / 12),
        vy: Math.sin(a) * (radius / 12),
        life: 18,
        color,
        size: 3,
        grav: 0,
      });
    }
  }

  // 上昇するキラキラ（回復・レベルアップ）
  function rise(x, y, color, n = 8) {
    for (let i = 0; i < n; i++) {
      parts.push({
        x: x + (Math.random() - 0.5) * 50,
        y: y - Math.random() * 16,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -1.5 - Math.random() * 2,
        life: 24 + (Math.random() * 14) | 0,
        color,
        size: 2 + (Math.random() * 2) | 0,
        grav: 0.02,
      });
    }
  }

  function addShake(v) {
    shake = Math.max(shake, v);
  }

  // 全画面フラッシュ（エンカウント・効果抜群など）
  function flash(color, dur = 10, alpha = 0.7) {
    flashes.push({ color, t: 0, dur, alpha });
  }

  function update() {
    shake *= 0.86;
    if (shake < 0.3) shake = 0;
    parts = parts.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.grav;
      p.life--;
      return p.life > 0;
    });
    flashes = flashes.filter((f) => ++f.t < f.dur);
  }

  function draw(ctx) {
    for (const p of parts) {
      ctx.fillStyle = p.color;
      const s = p.life < 5 ? Math.max(1, p.size - 1) : p.size;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
  }

  function drawFlashes(ctx, w, h) {
    for (const f of flashes) {
      ctx.globalAlpha = f.alpha * (1 - f.t / f.dur);
      ctx.fillStyle = f.color;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }
  }

  function offset() {
    if (shake <= 0) return [0, 0];
    return [(Math.random() - 0.5) * shake * 2, (Math.random() - 0.5) * shake * 1.4];
  }

  function clear() {
    parts = [];
    shake = 0;
    flashes = [];
  }

  return { spark, ring, rise, addShake, flash, update, draw, drawFlashes, offset, clear };
})();
