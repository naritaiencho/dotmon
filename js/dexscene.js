// ずかん画面（151匹グリッド + 詳細パネル）— 動画の見せ場なのでスクロールの滑らかさ最優先
const DexScene = (() => {
  const W = 640, H = 360;
  const GRID_X = 8, GRID_Y = 44, GRID_W = 372;
  const COLS = 5;
  const CELL = 72;

  function create(game) {
    return {
      game,
      sel: 0,
      scrollY: 0,       // 表示中スクロール
      scrollV: 0,       // 慣性速度
      targetY: null,    // キー操作時の追従先
      t: 0,
      drag: null,       // {lastY, moved}
    };
  }

  function rowOf(i) { return (i / COLS) | 0; }
  function maxScroll() {
    const rows = Math.ceil(DexDB.list.length / COLS);
    return Math.max(0, rows * CELL - (H - GRID_Y - 8));
  }

  function update(dex) {
    dex.t++;
    const n = DexDB.list.length;

    let moved = false;
    if (Input.pressed("left")) { dex.sel = Math.max(0, dex.sel - 1); moved = true; }
    if (Input.pressed("right")) { dex.sel = Math.min(n - 1, dex.sel + 1); moved = true; }
    if (Input.pressed("up")) { dex.sel = Math.max(0, dex.sel - COLS); moved = true; }
    if (Input.pressed("down")) { dex.sel = Math.min(n - 1, dex.sel + COLS); moved = true; }
    if (moved) {
      AudioSys.sfx("cursor");
      // 選択が見えるようにスクロール目標を設定
      const top = rowOf(dex.sel) * CELL;
      const viewH = H - GRID_Y - 8;
      if (top < dex.scrollY + 8) dex.targetY = top - 8;
      if (top + CELL > dex.scrollY + viewH - 8) dex.targetY = top + CELL - viewH + 8;
      dex.scrollV = 0;
    }

    // キー追従スクロール
    if (dex.targetY != null) {
      dex.targetY = Math.max(0, Math.min(maxScroll(), dex.targetY));
      dex.scrollY += (dex.targetY - dex.scrollY) * 0.3;
      if (Math.abs(dex.targetY - dex.scrollY) < 0.5) {
        dex.scrollY = dex.targetY;
        dex.targetY = null;
      }
    } else if (!dex.drag) {
      // 慣性
      dex.scrollY += dex.scrollV;
      dex.scrollV *= 0.93;
      if (Math.abs(dex.scrollV) < 0.1) dex.scrollV = 0;
      if (dex.scrollY < 0) { dex.scrollY = 0; dex.scrollV = 0; }
      if (dex.scrollY > maxScroll()) { dex.scrollY = maxScroll(); dex.scrollV = 0; }
    }

    if (Input.pressed("b")) {
      AudioSys.sfx("cancel");
      return "close";
    }
    return null;
  }

  // タッチ/マウスのフリックスクロール（main.jsから一度だけ呼ぶ）
  function attachPointer(canvas, getDex) {
    function toLocal(e) {
      const r = canvas.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
    }
    canvas.addEventListener("pointerdown", (e) => {
      const dex = getDex();
      if (!dex) return;
      const [x, y] = toLocal(e);
      if (x > GRID_X + GRID_W) return;
      dex.drag = { lastY: y, startY: y, startX: x, moved: false };
      dex.scrollV = 0;
      dex.targetY = null;
    });
    canvas.addEventListener("pointermove", (e) => {
      const dex = getDex();
      if (!dex || !dex.drag) return;
      const [, y] = toLocal(e);
      const dy = y - dex.drag.lastY;
      dex.drag.lastY = y;
      if (Math.abs(y - dex.drag.startY) > 6) dex.drag.moved = true;
      dex.scrollY = Math.max(0, Math.min(maxScroll(), dex.scrollY - dy));
      dex.scrollV = -dy;
    });
    canvas.addEventListener("pointerup", (e) => {
      const dex = getDex();
      if (!dex || !dex.drag) return;
      if (!dex.drag.moved) {
        // タップ選択
        const [x, y] = toLocal(e);
        if (x >= GRID_X && x <= GRID_X + GRID_W && y >= GRID_Y) {
          const col = Math.min(COLS - 1, Math.max(0, ((x - GRID_X) / (GRID_W / COLS)) | 0));
          const row = ((y - GRID_Y + dex.scrollY) / CELL) | 0;
          const i = row * COLS + col;
          if (i >= 0 && i < DexDB.list.length) {
            dex.sel = i;
            AudioSys.sfx("cursor");
          }
        }
      }
      dex.drag = null;
    });
    canvas.addEventListener("pointercancel", () => {
      const dex = getDex();
      if (dex) dex.drag = null;
    });
  }

  function draw(dex, ctx) {
    const d = dex.game.data;
    // 背景
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#16203c");
    g.addColorStop(1, "#0c1226");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // ヘッダー
    UI.TP(ctx, "ドットモンずかん", 16, 12, 20, "#ffe066");
    UI.TP(ctx, `みつけた ${d.seen.length}　つかまえた ${d.caught.length}／${DexDB.list.length}`, 624, 16, 14, "#bfd8ff", "right");

    // グリッド（クリップ）
    ctx.save();
    ctx.beginPath();
    ctx.rect(GRID_X, GRID_Y, GRID_W, H - GRID_Y - 6);
    ctx.clip();

    const cw = GRID_W / COLS;
    const firstRow = Math.max(0, ((dex.scrollY / CELL) | 0) - 1);
    const lastRow = Math.min(Math.ceil(DexDB.list.length / COLS), firstRow + Math.ceil((H - GRID_Y) / CELL) + 2);
    for (let row = firstRow; row < lastRow; row++) {
      for (let col = 0; col < COLS; col++) {
        const i = row * COLS + col;
        if (i >= DexDB.list.length) break;
        const def = DexDB.list[i];
        const x = GRID_X + col * cw;
        const y = GRID_Y + row * CELL - dex.scrollY;
        const caught = d.caught.includes(def.no);
        const seen = d.seen.includes(def.no);

        // セル
        ctx.fillStyle = i === dex.sel ? "rgba(255,224,102,0.22)" : "rgba(255,255,255,0.05)";
        ctx.fillRect(x + 2, y + 2, cw - 4, CELL - 4);
        if (i === dex.sel) {
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 2.5, y + 2.5, cw - 5, CELL - 5);
        }

        const s = Sprites.build(def);
        const bounce = i === dex.sel ? Math.sin(dex.t / 8) * 2 : 0;
        if (caught) {
          UI.sprite(ctx, s.front, x + (cw - 48) / 2, y + 4 + bounce, 1.5);
        } else if (seen) {
          ctx.globalAlpha = 0.85;
          UI.sprite(ctx, s.sil, x + (cw - 48) / 2, y + 4 + bounce, 1.5);
          ctx.globalAlpha = 1;
        } else {
          UI.TP(ctx, "？", x + cw / 2, y + 18, 24, "#3c4868", "center");
        }
        UI.TP(ctx, "No." + String(def.no).padStart(3, "0"), x + cw / 2, y + CELL - 16, 10, caught ? "#ffe066" : "#7c88a8", "center");
      }
    }
    ctx.restore();

    // スクロールバー
    const ms = maxScroll();
    if (ms > 0) {
      const viewH = H - GRID_Y - 6;
      const barH = Math.max(24, (viewH / (ms + viewH)) * viewH);
      const barY = GRID_Y + (dex.scrollY / ms) * (viewH - barH);
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.fillRect(GRID_X + GRID_W + 2, barY, 4, barH);
    }

    // 詳細パネル
    drawDetail(dex, ctx);
  }

  function drawDetail(dex, ctx) {
    const x = 392, y = 44, w = 240, h = 308;
    UI.darkPanel(ctx, x, y, w, h);
    const def = DexDB.list[dex.sel];
    if (!def) return;
    const d = dex.game.data;
    const caught = d.caught.includes(def.no);
    const seen = d.seen.includes(def.no);

    UI.TP(ctx, "No." + String(def.no).padStart(3, "0"), x + 14, y + 12, 13, "#ffe066");
    UI.TP(ctx, caught ? def.name : seen ? def.name : "？？？？？", x + 64, y + 10, 17, "#f8f8f0");

    const s = Sprites.build(def);
    const bob = Math.sin(dex.t / 18) * 3;
    if (caught) {
      UI.sprite(ctx, s.front, x + (w - 128) / 2, y + 34 + bob, 4);
    } else if (seen) {
      UI.sprite(ctx, s.sil, x + (w - 128) / 2, y + 34 + bob, 4);
    } else {
      UI.TP(ctx, "？", x + w / 2, y + 70, 64, "#26304c", "center");
    }

    if (caught) {
      def.types.forEach((t, i) => UI.typeBadge(ctx, t, x + 14 + i * 70, y + 170, false));
      UI.TP(ctx, def.category, x + w - 14, y + 172, 12, "#bfd8ff", "right");
      // 説明文（折り返し）
      const perLine = 13;
      for (let i = 0; i < 4; i++) {
        const line = def.desc.slice(i * perLine, (i + 1) * perLine);
        if (!line) break;
        UI.TP(ctx, line, x + 14, y + 196 + i * 19, 14, "#e8eef8");
      }
      // ステータスバー
      const stats = [["HP", def.stats.hp], ["こうげき", def.stats.atk], ["ぼうぎょ", def.stats.def], ["すばやさ", def.stats.spd]];
      stats.forEach(([name, v], i) => {
        const sy = y + 276 - 1 + (i % 2) * 16;
        const sx = x + 14 + ((i / 2) | 0) * 116;
        UI.TP(ctx, name, sx, sy, 10, "#8c98b8");
        ctx.fillStyle = "#26304c";
        ctx.fillRect(sx + 52, sy + 3, 54, 6);
        ctx.fillStyle = v >= 90 ? "#ff8c5a" : v >= 60 ? "#ffe066" : "#6cd86c";
        ctx.fillRect(sx + 52, sy + 3, Math.min(54, (v / 130) * 54), 6);
      });
    } else if (seen) {
      UI.TP(ctx, "つかまえると くわしい", x + w / 2, y + 200, 14, "#8c98b8", "center");
      UI.TP(ctx, "データが きろくされる", x + w / 2, y + 222, 14, "#8c98b8", "center");
    } else {
      UI.TP(ctx, "まだ みつけていない", x + w / 2, y + 200, 14, "#5c6888", "center");
    }
  }

  return { create, update, draw, attachPointer };
})();
