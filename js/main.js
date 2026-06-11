// 図鑑データベース（全モジュールから参照するグローバル）
const DexDB = (() => {
  const list = (window.DEX || []).slice().sort((a, b) => a.no - b.no);
  const byNo = new Map();
  const byId = new Map();
  for (const d of list) {
    byNo.set(d.no, d);
    byId.set(d.id, d);
  }
  return { list, byNo, byId };
})();

// メインループ・シーン管理
(() => {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const W = 640, H = 360;

  const game = {
    data: Save.load(),
    pendingEvolve: null,
  };

  let state = "title"; // title | starter | overworld | encounterFx | battle | dex | evolve
  let t = 0;
  let menuIdx = 0;
  let ow = null;
  let battle = null;
  let dex = null;
  let starterSel = 1;
  let encFx = null;   // {no, level, t}
  let evolve = null;  // {partyIdx, fromDef, toDef, t, done}
  let toast = null;   // {lines:[], t}
  let started = false;

  const STARTERS = [1, 4, 7];

  function autosave() {
    Save.store(game.data);
  }

  function showToast(lines, dur) {
    toast = { lines: Array.isArray(lines) ? lines : [lines], t: dur || 130 };
  }

  // ---- オーディオ起動（初回入力） ----
  let audioReady = false;
  function bootAudio() {
    if (audioReady) return;
    AudioSys.init();
    audioReady = true;
    if (state === "title") AudioSys.playBgm("title");
  }
  window.addEventListener("keydown", bootAudio);
  window.addEventListener("pointerdown", bootAudio);

  // ---- シーン遷移 ----
  function enterTitle() {
    state = "title";
    t = 0;
    menuIdx = 0;
    if (audioReady) AudioSys.playBgm("title");
  }

  function enterStarter() {
    state = "starter";
    t = 0;
    starterSel = 1;
    Msg.clear();
    Msg.push("ドットモンの せかいへ ようこそ！");
    Msg.push("そうげんで であった ３びきの ドットモン。");
    Msg.push("いっしょに たびをする あいぼうを えらぼう！");
  }

  function enterOverworld() {
    state = "overworld";
    t = 0;
    ow = ow || Overworld.create(game);
    if (audioReady && AudioSys.track !== "overworld") AudioSys.playBgm("overworld");
  }

  function enterEncounterFx(no, level) {
    state = "encounterFx";
    t = 0;
    encFx = { no, level, t: 0 };
    AudioSys.sfx("encounter");
    AudioSys.stopBgm();
  }

  function enterBattle(no, level) {
    state = "battle";
    t = 0;
    battle = new Battle(game, no, level);
    if (audioReady) AudioSys.playBgm(battle.legend ? "legend" : "battle");
  }

  function enterDex() {
    state = "dex";
    t = 0;
    dex = DexScene.create(game);
    AudioSys.sfx("dexOpen");
  }

  function enterEvolve(pe) {
    const saved = game.data.party[pe.partyIdx];
    const fromDef = DexDB.byNo.get(saved.no);
    const toDef = DexDB.byId.get(pe.toId);
    state = "evolve";
    t = 0;
    evolve = { partyIdx: pe.partyIdx, fromDef, toDef, t: 0, phase: "anim" };
    Msg.clear();
    Msg.push(`おや…！？ ${fromDef.name}の ようすが…！`);
    if (audioReady) AudioSys.playBgm("evolve");
  }

  function finishBattle() {
    battle.syncParty();
    const outcome = battle.outcome;
    battle = null;
    Msg.clear();
    AudioSys.stopBgm();
    if (outcome === "lose") {
      // 全回復して回復ポイントへ
      healParty();
      const p = game.data.lastHeal || window.MAPS.world.spawn;
      game.data.pos = { x: p.x, y: p.y };
      ow = Overworld.create(game);
      showToast(["きずついた ドットモンたちを いやした。", "つぎは がんばろう！"]);
    }
    autosave();
    if (game.pendingEvolve) {
      const pe = game.pendingEvolve;
      game.pendingEvolve = null;
      enterEvolve(pe);
      return;
    }
    enterOverworld();
  }

  function healParty() {
    for (const p of game.data.party) {
      const def = DexDB.byNo.get(p.no);
      p.hp = Calc.maxHp(def.stats, p.level);
      p.status = null;
    }
  }

  function chooseStarter(no) {
    const def = DexDB.byNo.get(no);
    game.data.party = [{ no, level: 5, exp: 0, hp: Calc.maxHp(def.stats, 5), status: null }];
    game.data.caught.push(no);
    game.data.seen.push(no);
    game.data.starterChosen = true;
    game.data.lastHeal = window.MAPS.world.spawn;
    autosave();
  }

  // ============ 更新 ============
  function update() {
    t++;
    if (toast && --toast.t <= 0) toast = null;

    switch (state) {
      case "title": {
        const hasSave = game.data.starterChosen;
        const N = hasSave ? 2 : 1;
        if (Input.pressed("up") || Input.pressed("down")) {
          menuIdx = (menuIdx + 1) % N;
          AudioSys.sfx("cursor");
        }
        if (Input.pressed("a")) {
          AudioSys.sfx("start");
          if (hasSave && menuIdx === 0) {
            enterOverworld();
          } else if (hasSave && menuIdx === 1) {
            Save.clear();
            game.data = Save.fresh();
            ow = null;
            enterStarter();
          } else {
            enterStarter();
          }
        }
        break;
      }
      case "starter": {
        Msg.update();
        if (Msg.busy) break;
        if (Input.pressed("left")) { starterSel = (starterSel + 2) % 3; AudioSys.sfx("cursor"); }
        if (Input.pressed("right")) { starterSel = (starterSel + 1) % 3; AudioSys.sfx("cursor"); }
        if (Input.pressed("a")) {
          const no = STARTERS[starterSel];
          const def = DexDB.byNo.get(no);
          AudioSys.sfx("catchOk");
          chooseStarter(no);
          showToast([`${def.name}と あいぼうに なった！`, "くさむらで ドットモンを さがそう！ Xで ずかん"], 200);
          ow = Overworld.create(game);
          enterOverworld();
        }
        break;
      }
      case "overworld": {
        const ev = Overworld.update(ow, game);
        FX.update();
        if (ev) {
          if (ev.type === "heal") {
            healParty();
            game.data.lastHeal = { x: ow.x, y: ow.y };
            ow.healFlash = 40;
            AudioSys.sfx("heal");
            autosave();
            showToast(["ドットモンたちが げんきになった！", "ぼうけんを きろくした。"]);
          } else if (ev.type === "encounter") {
            enterEncounterFx(ev.no, ev.level);
            break;
          }
        }
        if (Input.pressed("b")) enterDex();
        break;
      }
      case "encounterFx": {
        encFx.t++;
        if (encFx.t === 1 || encFx.t === 14) FX.flash("#ffffff", 10, 0.9);
        FX.update();
        if (encFx.t >= 42) {
          enterBattle(encFx.no, encFx.level);
          encFx = null;
        }
        break;
      }
      case "battle": {
        battle.update();
        if (battle.finished) finishBattle();
        break;
      }
      case "dex": {
        const r = DexScene.update(dex);
        if (r === "close") {
          dex = null;
          enterOverworld();
        }
        break;
      }
      case "evolve": {
        evolve.t++;
        Msg.updateAuto(30);
        FX.update();
        if (evolve.phase === "anim" && evolve.t > 240) {
          evolve.phase = "done";
          const saved = game.data.party[evolve.partyIdx];
          const ratio = saved.hp / Calc.maxHp(evolve.fromDef.stats, saved.level);
          saved.no = evolve.toDef.no;
          saved.hp = Math.max(1, Math.round(Calc.maxHp(evolve.toDef.stats, saved.level) * ratio));
          if (!game.data.caught.includes(evolve.toDef.no)) game.data.caught.push(evolve.toDef.no);
          if (!game.data.seen.includes(evolve.toDef.no)) game.data.seen.push(evolve.toDef.no);
          autosave();
          AudioSys.stopBgm();
          AudioSys.sfx("evolve");
          FX.ring(W / 2, 160, "#ffe066", 90);
          Msg.clear();
          Msg.push(`おめでとう！ ${evolve.fromDef.name}は ${evolve.toDef.name}に しんかした！`);
        }
        if (evolve.phase === "done" && evolve.t > 300 && !Msg.busy) {
          evolve = null;
          if (game.pendingEvolve) {
            const pe = game.pendingEvolve;
            game.pendingEvolve = null;
            enterEvolve(pe);
          } else {
            enterOverworld();
          }
        }
        break;
      }
    }
    Input.endFrame();
  }

  // ============ 描画 ============
  function drawTitle() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#101a3c");
    g.addColorStop(0.6, "#28386c");
    g.addColorStop(1, "#4c3068");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // 星
    for (let i = 0; i < 40; i++) {
      const sx = (i * 137 + 31) % W;
      const sy = (i * 73 + 17) % 200;
      const tw = ((t / 12 + i) % 8) < 4 ? 1 : 2;
      ctx.fillStyle = i % 3 ? "#aebde8" : "#ffe066";
      ctx.fillRect(sx, sy, tw, tw);
    }
    // ロゴ
    const bounce = Math.sin(t / 30) * 4;
    UI.T(ctx, "ドットモン", W / 2, 58 + bounce, 58, "#ffe066", "center");
    UI.T(ctx, "151", W / 2 + 150, 38 + bounce, 36, "#ff8c5a", "center");
    UI.T(ctx, "〜 きみだけの ずかんを かんせいさせよう 〜", W / 2, 128, 15, "#bfd8ff", "center");

    // スターター3匹（読み込めていれば）
    STARTERS.forEach((no, i) => {
      const def = DexDB.byNo.get(no);
      if (!def) return;
      const s = Sprites.build(def);
      const hop = Math.abs(Math.sin(t / 22 + i * 1.1)) * 8;
      UI.sprite(ctx, s.front, W / 2 - 144 + i * 100, 168 - hop, 3);
    });

    const hasSave = game.data.starterChosen;
    if (hasSave) {
      const items = ["つづきから", "さいしょから"];
      items.forEach((it, i) => {
        const y = 288 + i * 26;
        if (i === menuIdx) UI.T(ctx, "▶", W / 2 - 76, y, 15, "#ffe066", "left");
        UI.T(ctx, it, W / 2, y, 16, i === menuIdx ? "#fff" : "#8c98c0", "center");
      });
    } else if ((t % 60) < 38) {
      UI.T(ctx, "− Zキーで スタート −", W / 2, 300, 17, "#fff", "center");
    }
    UI.TP(ctx, `ぜんこくずかん ${DexDB.list.length}しゅるい`, W / 2, 338, 11, "#7c88b0", "center");
  }

  function drawStarter() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#a8e0f8");
    g.addColorStop(1, "#bce8a8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    UI.T(ctx, "あいぼうを えらぼう！", W / 2, 24, 24, "#205028", "center");
    STARTERS.forEach((no, i) => {
      const def = DexDB.byNo.get(no);
      if (!def) return;
      const x = 110 + i * 210;
      const selected = i === starterSel;
      // 台座
      ctx.fillStyle = selected ? "rgba(255,224,102,0.7)" : "rgba(255,255,255,0.45)";
      ctx.beginPath(); ctx.ellipse(x, 196, 64, 16, 0, 0, Math.PI * 2); ctx.fill();
      const s = Sprites.build(def);
      const hop = selected ? Math.abs(Math.sin(t / 14)) * 10 : 0;
      const scale = selected ? 3.6 : 3;
      UI.sprite(ctx, s.front, x - 16 * scale, 184 - 32 * scale - hop, scale);
      if (selected) {
        UI.T(ctx, "▼", x, 64, 18, "#e04038", "center");
        UI.T(ctx, def.name, x, 222, 18, "#1a1a26", "center");
        def.types.forEach((ty, k) => UI.typeBadge(ctx, ty, x - 32 + k * 68, 248, false));
      } else {
        UI.T(ctx, def.name, x, 222, 14, "#5a6858", "center");
      }
    });
    if (Msg.busy) Msg.draw(ctx, 0, H - 88, W, 88);
    else if ((t % 50) < 32) UI.T(ctx, "← → で えらんで Zキーで けってい", W / 2, H - 40, 15, "#205028", "center");
  }

  function drawOverworldHud() {
    // 先頭モンスターの状態
    const p = game.data.party[0];
    if (p) {
      const def = DexDB.byNo.get(p.no);
      const maxHp = Calc.maxHp(def.stats, p.level);
      ctx.fillStyle = "rgba(16,20,34,0.78)";
      ctx.fillRect(8, 8, 190, 44);
      const s = Sprites.build(def);
      UI.sprite(ctx, s.front, 12, 12, 1.1);
      UI.TP(ctx, `${def.name} Lv${p.level}`, 52, 13, 13, "#fff");
      UI.hpBar(ctx, 52, 32, 130, 6, p.hp / maxHp);
    }
    // 図鑑カウント
    ctx.fillStyle = "rgba(16,20,34,0.78)";
    ctx.fillRect(W - 158, 8, 150, 24);
    UI.TP(ctx, `ずかん ${game.data.caught.length}／${DexDB.list.length}`, W - 83, 13, 13, "#ffe066", "center");

    if (toast) {
      const h = 16 + toast.lines.length * 20;
      ctx.fillStyle = "rgba(16,20,34,0.85)";
      ctx.fillRect(70, H - h - 14, W - 140, h);
      toast.lines.forEach((ln, i) => UI.TP(ctx, ln, W / 2, H - h - 4 + i * 20, 14, "#fff", "center"));
    }
  }

  function drawEvolve() {
    const e = evolve;
    const flicker = e.phase === "anim" && e.t > 60;
    ctx.fillStyle = flicker ? (Math.floor(e.t / 6) % 2 ? "#e8e8ff" : "#c8d8ff") : "#dce8ff";
    ctx.fillRect(0, 0, W, H);
    // 加速しながら新旧スプライトが入れ替わる
    let def = e.fromDef;
    if (e.phase === "done") {
      def = e.toDef;
    } else if (e.t > 60) {
      const speed = Math.max(4, 26 - ((e.t - 60) / 10) | 0);
      def = Math.floor((e.t - 60) / speed) % 2 ? e.toDef : e.fromDef;
    }
    const s = Sprites.build(def);
    const glow = e.phase === "done" ? 1 : 0.5 + Math.sin(e.t / 8) * 0.2;
    ctx.globalAlpha = 1;
    if (e.phase === "anim" && e.t > 60) {
      ctx.globalAlpha = glow;
    }
    UI.sprite(ctx, s.front, W / 2 - 80, 60, 5);
    ctx.globalAlpha = 1;
    FX.draw(ctx);
    if (Msg.busy) Msg.draw(ctx, 0, H - 88, W, 88);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (DexDB.list.length === 0) {
      ctx.fillStyle = "#101018";
      ctx.fillRect(0, 0, W, H);
      UI.T(ctx, "モンスターデータが よみこめません", W / 2, 160, 18, "#ff4a2e", "center");
      return;
    }
    switch (state) {
      case "title": drawTitle(); break;
      case "starter": drawStarter(); break;
      case "overworld": {
        const [sx, sy] = FX.offset();
        ctx.save();
        ctx.translate(sx, sy);
        Overworld.draw(ow, ctx);
        ctx.restore();
        drawOverworldHud();
        FX.drawFlashes(ctx, W, H);
        break;
      }
      case "encounterFx": {
        Overworld.draw(ow, ctx);
        // 渦巻きワイプ
        const p = encFx.t / 42;
        ctx.fillStyle = "#101018";
        const n = 28;
        for (let i = 0; i < n; i++) {
          const ang = (i / n) * Math.PI * 2 + p * 3;
          const r = p * 480;
          ctx.beginPath();
          ctx.arc(W / 2 + Math.cos(ang) * (480 - r) * 0.7, H / 2 + Math.sin(ang) * (300 - r * 0.6) * 0.7, p * 70, 0, Math.PI * 2);
          ctx.fill();
        }
        if (p > 0.75) { ctx.fillStyle = "#101018"; ctx.fillRect(0, 0, W, H); }
        FX.drawFlashes(ctx, W, H);
        break;
      }
      case "battle": battle.draw(ctx); break;
      case "dex": DexScene.draw(dex, ctx); break;
      case "evolve": drawEvolve(); break;
    }
  }

  // 図鑑のタッチスクロール
  DexScene.attachPointer(canvas, () => (state === "dex" ? dex : null));

  // ---- デバッグ/テスト用フック ----
  window.GAME = {
    get state() { return state; },
    get battle() { return battle; },
    get data() { return game.data; },
    get ow() { return ow; },
    get dexScene() { return dex; },
    debug: {
      forceEncounter(no, level) {
        if (state !== "overworld") return false;
        enterEncounterFx(no, level || 5);
        return true;
      },
      setEncounterRate(r) { if (ow) ow.rateOverride = r; },
      setCatchRoll(v) { if (battle) battle.debugCatchRoll = v; },
      warp(x, y) {
        if (!ow) return;
        ow.x = x; ow.y = y;
        ow.px = x * Overworld.TILE; ow.py = y * Overworld.TILE;
        ow.moving = false;
        game.data.pos = { x, y };
      },
      addMon(no, level) {
        const def = DexDB.byNo.get(no);
        if (!def) return false;
        const mon = { no, level: level || 5, exp: 0, hp: Calc.maxHp(def.stats, level || 5), status: null };
        if (game.data.party.length < 6) game.data.party.push(mon);
        else game.data.box.push({ no, level: level || 5 });
        if (!game.data.seen.includes(no)) game.data.seen.push(no);
        if (!game.data.caught.includes(no)) game.data.caught.push(no);
        return true;
      },
      healAll() { healParty(); },
      clearSave() { Save.clear(); game.data = Save.fresh(); },
      openDex() { if (state === "overworld") enterDex(); },
      // 撮影用: 図鑑を全解放（みつけた+つかまえた）
      completeDex() {
        for (const d of DexDB.list) {
          if (!game.data.seen.includes(d.no)) game.data.seen.push(d.no);
          if (!game.data.caught.includes(d.no)) game.data.caught.push(d.no);
        }
        autosave();
        return game.data.caught.length;
      },
    },
  };

  // ============ 60fps固定ループ ============
  let last = performance.now();
  let acc = 0;
  const STEP = 1000 / 60;

  function loop(now) {
    acc += Math.min(100, now - last);
    last = now;
    while (acc >= STEP) {
      update();
      acc -= STEP;
    }
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
