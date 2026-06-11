// オーバーワールド: タイルマップ描画・プレイヤー移動・エンカウント
const Overworld = (() => {
  const TILE = 16;
  const VIEW_W = 640;
  const VIEW_H = 360;

  // ---- プレイヤースプライト（16x16 テキストグリッド） ----
  const P_PAL = {
    "o": "#202430", "c": "#e04038", "s": "#f0c8a0", "h": "#5a3a20",
    "b": "#3868c8", "p": "#2c3a5c", "d": "#403028", "w": "#ffffff",
  };
  const PLAYER_FRAMES = {
    down: [
      [
        "................",
        "....oooooo......",
        "...occcccco.....",
        "..occcccccco....",
        "..oooooooooo....",
        "...ossssssoo....",
        "...owssswso.....",
        "...ossssssoo....",
        "....oooooo......",
        "...obbbbbbo.....",
        "..osbbbbbbso....",
        "..osbbbbbbso....",
        "...obbbbbbo.....",
        "...oppoppoo.....",
        "...odd.ddo......",
        "................",
      ],
      [
        "................",
        "................",
        "....oooooo......",
        "...occcccco.....",
        "..occcccccco....",
        "..oooooooooo....",
        "...ossssssoo....",
        "...owssswso.....",
        "...ossssssoo....",
        "....oooooo......",
        "...obbbbbbo.....",
        "..osbbbbbbso....",
        "...obbbbbbo.....",
        "...opp.oppo.....",
        "...odd..ddo.....",
        "................",
      ],
    ],
    up: [
      [
        "................",
        "....oooooo......",
        "...occcccco.....",
        "..occcccccco....",
        "..occcccccco....",
        "...ohhhhhho.....",
        "...ohhhhhho.....",
        "...ohhhhhho.....",
        "....oooooo......",
        "...obbbbbbo.....",
        "..osbbbbbbso....",
        "..osbbbbbbso....",
        "...obbbbbbo.....",
        "...oppoppoo.....",
        "...odd.ddo......",
        "................",
      ],
      [
        "................",
        "................",
        "....oooooo......",
        "...occcccco.....",
        "..occcccccco....",
        "..occcccccco....",
        "...ohhhhhho.....",
        "...ohhhhhho.....",
        "...ohhhhhho.....",
        "....oooooo......",
        "...obbbbbbo.....",
        "..osbbbbbbso....",
        "...obbbbbbo.....",
        "...opp.oppo.....",
        "...odd..ddo.....",
        "................",
      ],
    ],
    side: [ // 右向き（左はflip）
      [
        "................",
        "....oooooo......",
        "...occcccco.....",
        "...occcccccoo...",
        "...ooooooooo....",
        "....osssswo.....",
        "....ossssso.....",
        "....osssso......",
        "....ooooo.......",
        "...obbbbbo......",
        "...obbbbbso.....",
        "...obbbbbo......",
        "...oppppo.......",
        "....oppo........",
        "....oddo........",
        "................",
      ],
      [
        "................",
        "................",
        "....oooooo......",
        "...occcccco.....",
        "...occcccccoo...",
        "...ooooooooo....",
        "....osssswo.....",
        "....ossssso.....",
        "....osssso......",
        "....ooooo.......",
        "...obbbbbo......",
        "...obbbbbso.....",
        "...op.bbbo......",
        "...op..ppo......",
        "...od..ddo......",
        "................",
      ],
    ],
  };

  let playerSprites = null;
  function buildPlayer() {
    if (playerSprites) return playerSprites;
    const mk = (rows) => Sprites.frameToCanvas(rows, P_PAL);
    playerSprites = {
      down: PLAYER_FRAMES.down.map(mk),
      up: PLAYER_FRAMES.up.map(mk),
      right: PLAYER_FRAMES.side.map(mk),
      left: PLAYER_FRAMES.side.map((r) => Sprites.flipped(mk(r))),
    };
    return playerSprites;
  }

  // ---- タイル描画（手続き生成、2フレームアニメ） ----
  let tileCache = null;
  function px(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  function makeTile(draw) {
    const frames = [];
    for (let f = 0; f < 2; f++) {
      const cv = document.createElement("canvas");
      cv.width = TILE; cv.height = TILE;
      draw(cv.getContext("2d"), f);
      frames.push(cv);
    }
    return frames;
  }
  function buildTiles() {
    if (tileCache) return tileCache;
    const T = {};
    T["."] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#c8b078");
      px(c, 3, 5, 2, 2, "#b89c60"); px(c, 11, 10, 2, 2, "#b89c60"); px(c, 7, 13, 2, 1, "#b89c60");
    });
    T[","] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#b0a068");
      px(c, 4, 4, 2, 2, "#988850"); px(c, 10, 9, 3, 2, "#988850");
    });
    T["G"] = makeTile((c, f) => {
      px(c, 0, 0, 16, 16, "#58a838");
      const o = f * 1;
      px(c, 2, 3 + o, 2, 4, "#3c8828"); px(c, 7, 1 + o, 2, 5, "#3c8828"); px(c, 12, 4 + o, 2, 4, "#3c8828");
      px(c, 4, 9, 2, 5, "#3c8828"); px(c, 9, 8 + o, 2, 6, "#3c8828"); px(c, 13, 11, 2, 4, "#3c8828");
      px(c, 0, 15, 16, 1, "#347820");
    });
    T["H"] = makeTile((c, f) => {
      px(c, 0, 0, 16, 16, "#347828");
      const o = f * 1;
      px(c, 1, 1 + o, 3, 7, "#205818"); px(c, 6, 0 + o, 3, 8, "#205818"); px(c, 11, 2 + o, 3, 7, "#205818");
      px(c, 3, 8, 3, 7, "#205818"); px(c, 8, 7 + o, 3, 8, "#205818"); px(c, 13, 9, 3, 6, "#205818");
    });
    T["C"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#6a5c70");
      px(c, 2, 2, 3, 2, "#564860"); px(c, 9, 5, 4, 2, "#564860"); px(c, 4, 11, 3, 2, "#564860"); px(c, 12, 12, 2, 2, "#7c6e84");
    });
    T["S"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#ecd890");
      px(c, 3, 4, 2, 1, "#d8bc6c"); px(c, 10, 7, 3, 1, "#d8bc6c"); px(c, 5, 12, 2, 1, "#d8bc6c");
    });
    T["M"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#9088b8");
      px(c, 0, 0, 16, 1, "#a8a0d0"); px(c, 0, 0, 1, 16, "#a8a0d0");
      px(c, 15, 0, 1, 16, "#6c6494"); px(c, 0, 15, 16, 1, "#6c6494");
      px(c, 6, 6, 4, 4, "#b8b0e0");
    });
    T["T"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#58a838"); // 草ベース
      px(c, 2, 0, 12, 11, "#1c6020");
      px(c, 1, 2, 14, 7, "#1c6020");
      px(c, 3, 1, 6, 4, "#2c7c30");
      px(c, 6, 10, 4, 6, "#6a4428");
      px(c, 6, 10, 1, 6, "#503018");
    });
    T["W"] = makeTile((c, f) => {
      px(c, 0, 0, 16, 16, "#3878c8");
      const o = f * 2;
      px(c, 1 + o, 3, 5, 1, "#68a8e8"); px(c, 9 - o, 8, 5, 1, "#68a8e8"); px(c, 3 + o, 13, 5, 1, "#68a8e8");
      px(c, 0, 0, 16, 1, "#2c64a8");
    });
    T["R"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#8a7a66");
      px(c, 0, 0, 16, 3, "#a89884");
      px(c, 2, 4, 5, 4, "#6e6052"); px(c, 9, 7, 5, 4, "#6e6052");
      px(c, 0, 13, 16, 3, "#564a3e");
    });
    T["F"] = makeTile((c, f) => {
      px(c, 0, 0, 16, 16, "#58a838");
      px(c, 0, 15, 16, 1, "#347820");
      const col = f ? "#f8d030" : "#f06878";
      px(c, 3, 3, 3, 3, col); px(c, 4, 2, 1, 1, "#fff"); px(c, 4, 6, 1, 3, "#2c7c30");
      px(c, 10, 8, 3, 3, f ? "#f06878" : "#f8d030"); px(c, 11, 7, 1, 1, "#fff"); px(c, 11, 11, 1, 3, "#2c7c30");
    });
    T["P"] = makeTile((c, f) => {
      px(c, 0, 0, 16, 16, "#d8d8e0");
      px(c, 1, 1, 14, 14, "#f0f0f8");
      px(c, 6, 3, 4, 10, f ? "#f06878" : "#e04858");
      px(c, 3, 6, 10, 4, f ? "#f06878" : "#e04858");
    });
    T["B"] = makeTile((c) => {
      px(c, 0, 0, 16, 16, "#3878c8");
      px(c, 0, 1, 16, 14, "#b08850");
      px(c, 0, 1, 16, 1, "#d0a868"); px(c, 0, 14, 16, 1, "#7c5c34");
      px(c, 4, 1, 1, 14, "#8a6a3c"); px(c, 11, 1, 1, 14, "#8a6a3c");
    });
    tileCache = T;
    return T;
  }

  const SOLID = { "T": 1, "W": 1, "R": 1 };
  const ZONE = { "G": "grass_a", "H": "grass_b", "C": "cave", "S": "sand", "M": "shrine" };

  // ---- 状態 ----
  function create(game) {
    const map = window.MAPS.world;
    const pos = game.data.pos || map.spawn;
    return {
      map,
      x: pos.x, y: pos.y,         // タイル座標
      px: pos.x * TILE, py: pos.y * TILE, // ピクセル座標（補間用）
      dir: "down",
      moving: false,
      moveT: 0,
      walkFrame: 0,
      t: 0,
      encounterCooldown: 30,
      rateOverride: null, // GAME.debug用
      healFlash: 0,
    };
  }

  function tileAt(ow, x, y) {
    const rows = ow.map.tiles;
    if (y < 0 || y >= rows.length || x < 0 || x >= rows[0].length) return "R";
    return rows[y][x];
  }

  function walkable(ow, x, y) {
    return !SOLID[tileAt(ow, x, y)];
  }

  // 戻り値: null | {type:"encounter", no, level} | {type:"heal"}
  function update(ow, game) {
    ow.t++;
    if (ow.healFlash > 0) ow.healFlash--;
    if (ow.encounterCooldown > 0) ow.encounterCooldown--;

    if (ow.moving) {
      ow.moveT += 2; // 16px / 2px = 8フレームで1タイル
      const t = ow.moveT / TILE;
      const dx = { left: -1, right: 1, up: 0, down: 0 }[ow.dir];
      const dy = { left: 0, right: 0, up: -1, down: 1 }[ow.dir];
      ow.px = (ow.x - dx) * TILE + dx * ow.moveT;
      ow.py = (ow.y - dy) * TILE + dy * ow.moveT;
      if (ow.moveT % 8 === 0) ow.walkFrame = 1 - ow.walkFrame;
      if (ow.moveT >= TILE) {
        ow.moving = false;
        ow.moveT = 0;
        ow.px = ow.x * TILE;
        ow.py = ow.y * TILE;
        return arrived(ow, game);
      }
      return null;
    }

    let dir = null;
    if (Input.held("up")) dir = "up";
    else if (Input.held("down")) dir = "down";
    else if (Input.held("left")) dir = "left";
    else if (Input.held("right")) dir = "right";
    if (!dir) {
      ow.walkFrame = 0;
      return null;
    }
    ow.dir = dir;
    const dx = { left: -1, right: 1, up: 0, down: 0 }[dir];
    const dy = { left: 0, right: 0, up: -1, down: 1 }[dir];
    if (walkable(ow, ow.x + dx, ow.y + dy)) {
      ow.x += dx;
      ow.y += dy;
      ow.moving = true;
      ow.moveT = 0;
    }
    return null;
  }

  function arrived(ow, game) {
    const ch = tileAt(ow, ow.x, ow.y);
    game.data.pos = { x: ow.x, y: ow.y };

    if (ch === "P") {
      return { type: "heal" };
    }

    const zone = ZONE[ch];
    if (!zone || ow.encounterCooldown > 0) return null;
    const enc = window.ENCOUNTERS && window.ENCOUNTERS[zone];
    if (!enc) return null;
    const rate = ow.rateOverride != null ? ow.rateOverride : enc.rate;
    if (Math.random() >= rate) return null;

    // 重み付き抽選（DEXに存在するものだけ）
    const candidates = enc.table.filter((e) => DexDB.byNo.has(e.no));
    if (!candidates.length) return null;
    let total = 0;
    for (const e of candidates) total += e.w;
    let r = Math.random() * total;
    let pick = candidates[0];
    for (const e of candidates) {
      r -= e.w;
      if (r <= 0) { pick = e; break; }
    }
    const level = pick.min + Math.floor(Math.random() * (pick.max - pick.min + 1));
    ow.encounterCooldown = 45;
    return { type: "encounter", no: pick.no, level };
  }

  function draw(ow, ctx) {
    const tiles = buildTiles();
    const sprites = buildPlayer();
    const rows = ow.map.tiles;
    const mapW = rows[0].length * TILE;
    const mapH = rows.length * TILE;
    const animF = (ow.t % 60) < 30 ? 0 : 1;

    // カメラ（プレイヤー中央、マップ端でクランプ）
    let camX = Math.round(ow.px + 8 - VIEW_W / 2);
    let camY = Math.round(ow.py + 8 - VIEW_H / 2);
    camX = Math.max(0, Math.min(mapW - VIEW_W, camX));
    camY = Math.max(0, Math.min(mapH - VIEW_H, camY));

    const x0 = Math.floor(camX / TILE);
    const y0 = Math.floor(camY / TILE);
    const x1 = Math.min(rows[0].length - 1, Math.ceil((camX + VIEW_W) / TILE));
    const y1 = Math.min(rows.length - 1, Math.ceil((camY + VIEW_H) / TILE));

    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const t = tiles[rows[y][x]] || tiles["."];
        ctx.drawImage(t[animF], x * TILE - camX, y * TILE - camY);
      }
    }

    // プレイヤー
    const fr = sprites[ow.dir][ow.moving ? ow.walkFrame : 0];
    ctx.drawImage(fr, Math.round(ow.px) - camX, Math.round(ow.py) - camY - 2);

    // 回復演出
    if (ow.healFlash > 0) {
      ctx.globalAlpha = (ow.healFlash / 40) * 0.5;
      ctx.fillStyle = "#a8e8ff";
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.globalAlpha = 1;
    }
  }

  return { create, update, draw, tileAt, TILE };
})();
