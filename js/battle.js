// ターン制バトルエンジン
// 演出は「ステップキュー」方式: steps[] を先頭から順に消化する。
// step: {m:text} | {anim:{side,kind,dur}} | {hp:{side,to}} | {wait:n} | {fn:()=>steps[]を先頭に挿入}
const Battle = (() => {
  const W = 640, H = 360;
  const MSG_Y = 272;

  function mkCombatant(def, level, saved) {
    const c = {
      def,
      level,
      maxHp: Calc.maxHp(def.stats, level),
      atk: Calc.stat(def.stats.atk, level),
      defense: Calc.stat(def.stats.def, level),
      spd: Calc.stat(def.stats.spd, level),
      stages: { atk: 0, def: 0, spd: 0 },
      status: saved ? saved.status : null,
      sprites: Sprites.build(def),
    };
    c.hp = saved ? Math.min(saved.hp, c.maxHp) : c.maxHp;
    c.dispHp = c.hp;
    return c;
  }

  function effAtk(c) { return Math.max(1, Math.floor(c.atk * Calc.stageMul(c.stages.atk) * (c.status === "burn" ? 0.7 : 1))); }
  function effDef(c) { return Math.max(1, Math.floor(c.defense * Calc.stageMul(c.stages.def))); }
  function effSpd(c) { return Math.max(1, Math.floor(c.spd * Calc.stageMul(c.stages.spd) * (c.status === "paralyze" ? 0.5 : 1))); }

  class B {
    constructor(game, wildNo, wildLevel) {
      this.game = game;
      this.t = 0;
      this.finished = false;
      this.outcome = null; // "win"|"lose"|"caught"|"run"
      this.steps = [];
      this.stepT = 0;
      this.phase = "intro";
      this.menuIdx = 0;
      this.moveIdx = 0;
      this.partyIdx = 0;
      this.partyMenuIdx = 0;
      this.runAttempts = 0;
      this.anims = { player: null, enemy: null }; // {kind, t, dur}
      this.ball = null; // {x,y,t,phase}
      this.enemyVisible = true;
      this.expGained = 0;
      this.debugCatchRoll = null;
      this.legend = false;

      const wildDef = DexDB.byNo.get(wildNo);
      this.enemy = mkCombatant(wildDef, wildLevel, null);
      this.legend = wildDef.stage === 9;

      // 先頭の生きてるパーティメンバー
      const party = game.data.party;
      this.partyIdx = Math.max(0, party.findIndex((p) => p.hp > 0));
      this.player = this.bindParty(this.partyIdx);

      // 図鑑「みつけた」登録
      if (!game.data.seen.includes(wildNo)) game.data.seen.push(wildNo);

      Msg.clear();
      this.steps = [
        { fn: () => { AudioSys.sfx("encounter"); return []; } },
        { m: `あっ！ やせいの ${wildDef.name}が とびだしてきた！` },
        { fn: () => { return []; } },
      ];
      this.afterScript = "menu";
    }

    bindParty(idx) {
      const saved = this.game.data.party[idx];
      const def = DexDB.byNo.get(saved.no);
      const c = mkCombatant(def, saved.level, saved);
      c.partyIdx = idx;
      return c;
    }

    // パーティへHP/状態を書き戻す
    syncParty() {
      const saved = this.game.data.party[this.player.partyIdx];
      saved.hp = this.player.hp;
      saved.status = this.player.status;
    }

    // ============ 更新 ============
    update() {
      this.t++;
      FX.update();
      // HPバーアニメ
      for (const c of [this.player, this.enemy]) {
        if (c.dispHp !== c.hp) {
          const d = c.hp - c.dispHp;
          c.dispHp += Math.abs(d) <= 1.2 ? d : d * 0.12;
        }
      }
      // アニメ進行
      for (const side of ["player", "enemy"]) {
        const a = this.anims[side];
        if (a && ++a.t >= a.dur) this.anims[side] = null;
      }
      if (this.ball) this.ball.t++;

      if (this.steps.length > 0) {
        this.runStep();
        return;
      }

      // スクリプト終了 → 次フェーズ
      if (this.phase === "script" || this.phase === "intro") {
        if (this.afterScript === "finish") {
          this.finished = true;
          return;
        }
        this.phase = this.afterScript || "menu";
        this.menuIdx = 0;
        return;
      }

      if (this.phase === "menu") this.updateMenu();
      else if (this.phase === "moves") this.updateMoves();
      else if (this.phase === "party") this.updateParty();
    }

    runStep() {
      const s = this.steps[0];
      if (s.m !== undefined) {
        if (this.stepT === 0) Msg.push(s.m);
        this.stepT++;
        Msg.updateAuto(24);
        if (!Msg.busy) { this.steps.shift(); this.stepT = 0; }
        return;
      }
      Msg.updateAuto(24);
      if (s.wait !== undefined) {
        if (++this.stepT >= s.wait) { this.steps.shift(); this.stepT = 0; }
        return;
      }
      if (s.anim !== undefined) {
        if (this.stepT === 0) this.anims[s.anim.side] = { kind: s.anim.kind, t: 0, dur: s.anim.dur };
        if (++this.stepT >= s.anim.dur) { this.steps.shift(); this.stepT = 0; }
        return;
      }
      if (s.hp !== undefined) {
        const c = s.hp.side === "player" ? this.player : this.enemy;
        if (this.stepT === 0) c.hp = s.hp.to;
        this.stepT++;
        if (Math.abs(c.dispHp - c.hp) < 1) { c.dispHp = c.hp; this.steps.shift(); this.stepT = 0; }
        return;
      }
      if (s.fn !== undefined) {
        this.steps.shift();
        const more = s.fn() || [];
        this.steps = more.concat(this.steps);
        this.stepT = 0;
        return;
      }
      this.steps.shift();
    }

    // ---- コマンドメニュー ----
    updateMenu() {
      const N = 4;
      const col = this.menuIdx % 2, row = (this.menuIdx / 2) | 0;
      let c = col, r = row;
      if (Input.pressed("left")) c = 0;
      if (Input.pressed("right")) c = 1;
      if (Input.pressed("up")) r = 0;
      if (Input.pressed("down")) r = 1;
      const ni = r * 2 + c;
      if (ni !== this.menuIdx) { this.menuIdx = ni; AudioSys.sfx("cursor"); }
      if (Input.pressed("a")) {
        AudioSys.sfx("select");
        if (this.menuIdx === 0) { this.phase = "moves"; this.moveIdx = 0; }
        else if (this.menuIdx === 1) this.tryBall();
        else if (this.menuIdx === 2) { this.phase = "party"; this.partyMenuIdx = 0; }
        else this.tryRun();
      }
    }

    updateMoves() {
      if (Input.pressed("b")) { AudioSys.sfx("cancel"); this.phase = "menu"; return; }
      const n = this.player.def.moves.length;
      if (Input.pressed("up") || Input.pressed("left")) { this.moveIdx = (this.moveIdx + n - 1) % n; AudioSys.sfx("cursor"); }
      if (Input.pressed("down") || Input.pressed("right")) { this.moveIdx = (this.moveIdx + 1) % n; AudioSys.sfx("cursor"); }
      if (Input.pressed("a")) {
        AudioSys.sfx("select");
        this.doTurn(this.player.def.moves[this.moveIdx]);
      }
    }

    updateParty() {
      const party = this.game.data.party;
      if (Input.pressed("b")) { AudioSys.sfx("cancel"); this.phase = "menu"; return; }
      if (Input.pressed("up")) { this.partyMenuIdx = (this.partyMenuIdx + party.length - 1) % party.length; AudioSys.sfx("cursor"); }
      if (Input.pressed("down")) { this.partyMenuIdx = (this.partyMenuIdx + 1) % party.length; AudioSys.sfx("cursor"); }
      if (Input.pressed("a")) {
        const target = party[this.partyMenuIdx];
        if (this.partyMenuIdx === this.player.partyIdx) { AudioSys.sfx("cancel"); return; }
        if (target.hp <= 0) { AudioSys.sfx("cancel"); return; }
        AudioSys.sfx("select");
        this.syncParty();
        const oldName = this.player.def.name;
        this.player = this.bindParty(this.partyMenuIdx);
        this.phase = "script";
        this.afterScript = "menu";
        this.steps = [
          { m: `もどれ ${oldName}！ いけっ ${this.player.def.name}！` },
          { fn: () => this.enemyAttackSteps() }, // 交代はターン消費
          { fn: () => this.endOfTurnSteps() },
        ];
      }
    }

    // ---- ターン処理 ----
    doTurn(move) {
      this.phase = "script";
      this.afterScript = "menu";
      const pFirst = effSpd(this.player) >= effSpd(this.enemy);
      const steps = [];
      if (pFirst) {
        steps.push({ fn: () => this.attackSteps(this.player, this.enemy, move, "player") });
        steps.push({ fn: () => (this.enemy.hp > 0 ? this.enemyAttackSteps() : []) });
      } else {
        steps.push({ fn: () => this.enemyAttackSteps() });
        steps.push({ fn: () => (this.player.hp > 0 ? this.attackSteps(this.player, this.enemy, move, "player") : []) });
      }
      steps.push({ fn: () => this.endOfTurnSteps() });
      this.steps = steps;
    }

    enemyAttackSteps() {
      // 重み付きAI: 威力×相性で選ぶ
      const moves = this.enemy.def.moves;
      let total = 0;
      const ws = moves.map((m) => {
        const eff = m.power > 0 ? TYPES.effectiveness(m.type, this.player.def.types) : 1;
        const w = m.power > 0 ? m.power * eff + 10 : 14;
        total += w;
        return w;
      });
      let r = Math.random() * total;
      let mv = moves[0];
      for (let i = 0; i < moves.length; i++) { r -= ws[i]; if (r <= 0) { mv = moves[i]; break; } }
      return this.attackSteps(this.enemy, this.player, mv, "enemy");
    }

    attackSteps(att, def, move, side) {
      const other = side === "player" ? "enemy" : "player";
      const steps = [];
      // まひで動けない
      if (att.status === "paralyze" && Math.random() < 0.2) {
        return [{ m: `${att.def.name}は からだが しびれて うごけない！` }];
      }
      steps.push({ m: `${att.def.name}の ${move.name}！` });
      steps.push({ anim: { side, kind: "lunge", dur: 16 } });
      steps.push({
        fn: () => {
          if (Math.random() * 100 >= move.acc) {
            return [{ m: "しかし うまく きまらなかった！" }];
          }
          const out = [];
          if (move.power > 0) {
            const eff = TYPES.effectiveness(move.type, def.def.types);
            const stab = att.def.types.includes(move.type) ? 1.5 : 1;
            let dmg = Math.floor((Math.floor((2 * att.level) / 5 + 2) * move.power * effAtk(att)) / effDef(def) / 50 + 2);
            dmg = Math.max(1, Math.floor(dmg * eff * stab * (0.85 + Math.random() * 0.15)));
            if (eff === 0) {
              out.push({ m: `${def.def.name}には こうかが ないようだ…` });
              return out;
            }
            const newHp = Math.max(0, def.hp - dmg);
            out.push({
              fn: () => {
                AudioSys.sfx(eff > 1 ? "hitSuper" : eff < 1 ? "hitWeak" : "hit");
                FX.addShake(eff > 1 ? 7 : 4);
                const [tx, ty] = this.spriteCenter(other);
                FX.spark(tx, ty, TYPES.colors[move.type] || "#fff", eff > 1 ? 18 : 10, eff > 1 ? 4.5 : 3);
                if (eff > 1) FX.flash(TYPES.colors[move.type] || "#fff", 8, 0.35);
                return [];
              },
            });
            out.push({ anim: { side: other, kind: "hurt", dur: 14 } });
            out.push({ hp: { side: other, to: newHp } });
            if (eff > 1) out.push({ m: "こうかは ばつぐんだ！" });
            else if (eff < 1) out.push({ m: "こうかは いまひとつ…" });
            // 追加効果（30%）
            if (move.effect !== "none" && Math.random() < 0.3 && newHp > 0) {
              out.push({ fn: () => this.applyEffect(att, def, move.effect, side) });
            }
            out.push({ fn: () => (newHp <= 0 ? this.faintSteps(other) : []) });
          } else {
            out.push({ fn: () => this.applyEffect(att, def, move.effect, side) });
          }
          return out;
        },
      });
      return steps;
    }

    applyEffect(att, def, effect, side) {
      const self = effect.endsWith("_up") || effect === "heal";
      const target = self ? att : def;
      const tName = target.def.name;
      const steps = [];
      const stat = effect.split("_")[0];
      const statName = { atk: "こうげき", def: "ぼうぎょ", spd: "すばやさ" }[stat];
      if (effect.endsWith("_up")) {
        if (target.stages[stat] >= 2) return [{ m: `${tName}の ${statName}は もう あがらない！` }];
        target.stages[stat]++;
        AudioSys.sfx("statUp");
        return [{ m: `${tName}の ${statName}が あがった！` }];
      }
      if (effect.endsWith("_down")) {
        if (target.stages[stat] <= -2) return [{ m: `${tName}の ${statName}は もう さがらない！` }];
        target.stages[stat]--;
        AudioSys.sfx("statDown");
        return [{ m: `${tName}の ${statName}が さがった！` }];
      }
      if (effect === "heal") {
        const amount = Math.floor(target.maxHp * 0.4);
        const to = Math.min(target.maxHp, target.hp + amount);
        AudioSys.sfx("heal");
        const [tx, ty] = this.spriteCenter(side);
        FX.rise(tx, ty, "#a8f8c0", 12);
        steps.push({ hp: { side: self ? side : (side === "player" ? "enemy" : "player"), to } });
        steps.push({ m: `${tName}は たいりょくを かいふくした！` });
        return steps;
      }
      if (effect === "burn") {
        if (target.status) return [];
        target.status = "burn";
        AudioSys.sfx("burn");
        return [{ m: `${tName}は やけどを おった！` }];
      }
      if (effect === "paralyze") {
        if (target.status) return [];
        target.status = "paralyze";
        AudioSys.sfx("paralyze");
        return [{ m: `${tName}は まひして わざが でにくくなった！` }];
      }
      return [];
    }

    endOfTurnSteps() {
      const steps = [];
      for (const [side, c] of [["player", this.player], ["enemy", this.enemy]]) {
        if (c.status === "burn" && c.hp > 0) {
          const to = Math.max(0, c.hp - Math.max(1, Math.floor(c.maxHp / 12)));
          steps.push({ m: `${c.def.name}は やけどの ダメージを うけている！` });
          steps.push({ fn: () => { AudioSys.sfx("burn"); return []; } });
          steps.push({ hp: { side, to } });
          steps.push({ fn: () => (to <= 0 ? this.faintSteps(side) : []) });
        }
      }
      return steps;
    }

    faintSteps(side) {
      const c = side === "player" ? this.player : this.enemy;
      const steps = [
        { fn: () => { AudioSys.sfx("faint"); return []; } },
        { anim: { side, kind: "faint", dur: 34 } },
        { m: `${c.def.name}は たおれた！` },
      ];
      if (side === "enemy") {
        steps.push({ fn: () => this.victorySteps() });
      } else {
        steps.push({
          fn: () => {
            this.syncParty();
            const party = this.game.data.party;
            const nextIdx = party.findIndex((p) => p.hp > 0);
            if (nextIdx < 0) {
              this.outcome = "lose";
              this.afterScript = "finish";
              return [{ m: "めのまえが まっくらに なった…" }, { fn: () => { AudioSys.sfx("lose"); return []; } }];
            }
            this.player = this.bindParty(nextIdx);
            this.anims.player = null;
            return [{ m: `いけっ ${this.player.def.name}！` }];
          },
        });
      }
      return steps;
    }

    victorySteps() {
      this.afterScript = "finish";
      this.outcome = "win";
      const gain = Calc.expGain(this.enemy.level, true);
      const steps = [
        { m: `やせいの ${this.enemy.def.name}を たおした！` },
        { m: `${this.player.def.name}は けいけんち ${gain}を てにいれた！` },
        { fn: () => this.gainExpSteps(gain) },
        { fn: () => { AudioSys.sfx("win"); return []; } },
      ];
      return steps;
    }

    gainExpSteps(gain) {
      const saved = this.game.data.party[this.player.partyIdx];
      saved.exp += gain;
      const steps = [];
      while (saved.exp >= Calc.expToNext(saved.level) && saved.level < 60) {
        saved.exp -= Calc.expToNext(saved.level);
        saved.level++;
        const lv = saved.level;
        steps.push({
          fn: () => {
            AudioSys.sfx("levelup");
            const oldMax = this.player.maxHp;
            this.player = this.bindParty(this.player.partyIdx);
            // レベルアップ分だけ回復
            this.player.hp = Math.min(this.player.maxHp, saved.hp + (this.player.maxHp - oldMax));
            saved.hp = this.player.hp;
            this.player.dispHp = this.player.hp;
            const [tx, ty] = this.spriteCenter("player");
            FX.rise(tx, ty, "#ffe066", 14);
            return [];
          },
        });
        steps.push({ m: `${this.player.def.name}は レベル${lv}に あがった！` });
        // 進化チェック
        const def = DexDB.byNo.get(saved.no);
        if (def.evolvesTo && lv >= def.evolvesTo.level && DexDB.byId.has(def.evolvesTo.id)) {
          steps.push({
            fn: () => {
              this.game.pendingEvolve = { partyIdx: this.player.partyIdx, toId: def.evolvesTo.id };
              return [];
            },
          });
        }
      }
      this.syncParty();
      return steps;
    }

    // ---- 捕獲 ----
    tryBall() {
      this.phase = "script";
      this.afterScript = "menu";
      const e = this.enemy;
      this.steps = [
        { m: "モンスターボールを なげた！" },
        {
          fn: () => {
            AudioSys.sfx("ballThrow");
            this.ball = { t: 0, phase: "throw" };
            return [{ wait: 28 }];
          },
        },
        {
          fn: () => {
            this.ball.phase = "absorb";
            this.ball.t = 0;
            this.enemyVisible = false;
            return [{ wait: 20 }];
          },
        },
        {
          fn: () => {
            const hpRatio = e.hp / e.maxHp;
            const bonus = e.status ? 1.3 : 1;
            let p = (e.def.catchRate / 255) * (1 - 0.7 * hpRatio) * bonus;
            p = Math.max(0.05, Math.min(0.95, p));
            const roll = this.debugCatchRoll != null ? this.debugCatchRoll : Math.random();
            const success = roll < p;
            const shakes = success ? 3 : 1 + Math.floor(Math.random() * 2);
            const seq = [];
            this.ball.phase = "idle";
            for (let i = 0; i < shakes; i++) {
              seq.push({ fn: () => { AudioSys.sfx("ballShake"); this.ball.phase = "shake"; this.ball.t = 0; return [{ wait: 26 }]; } });
            }
            if (success) {
              seq.push({
                fn: () => {
                  AudioSys.sfx("catchOk");
                  this.ball.phase = "caught";
                  const [tx, ty] = this.spriteCenter("enemy");
                  FX.ring(tx, ty, "#ffe066", 60);
                  this.registerCatch();
                  return [];
                },
              });
              seq.push({ m: `やったー！ ${e.def.name}を つかまえた！` });
              seq.push({
                fn: () => {
                  if (!this.game.data.caught.includes(e.def.no)) { /* registerCatch済み */ }
                  this.outcome = "caught";
                  this.afterScript = "finish";
                  return this.victoryExpAfterCatch();
                },
              });
            } else {
              seq.push({
                fn: () => {
                  AudioSys.sfx("catchFail");
                  this.ball = null;
                  this.enemyVisible = true;
                  return [];
                },
              });
              seq.push({ m: `ああっ！ ${e.def.name}が ボールから でてきた！` });
              seq.push({ fn: () => this.enemyAttackSteps() });
              seq.push({ fn: () => this.endOfTurnSteps() });
            }
            return seq;
          },
        },
      ];
    }

    victoryExpAfterCatch() {
      const gain = Math.floor(Calc.expGain(this.enemy.level, true) / 2);
      return [
        { m: `${this.enemy.def.name}の データが ずかんに とうろくされた！` },
        { fn: () => this.gainExpSteps(gain) },
      ];
    }

    registerCatch() {
      const no = this.enemy.def.no;
      const d = this.game.data;
      if (!d.caught.includes(no)) d.caught.push(no);
      if (!d.seen.includes(no)) d.seen.push(no);
      const mon = { no, level: this.enemy.level, exp: 0, hp: this.enemy.maxHp, status: null };
      if (d.party.length < 6) d.party.push(mon);
      else d.box.push({ no, level: this.enemy.level });
    }

    // ---- にげる ----
    tryRun() {
      this.runAttempts++;
      const p = 0.5 + (effSpd(this.player) - effSpd(this.enemy)) / 200 + this.runAttempts * 0.1;
      this.phase = "script";
      if (Math.random() < p) {
        this.outcome = "run";
        this.afterScript = "finish";
        this.steps = [
          { fn: () => { AudioSys.sfx("run"); return []; } },
          { m: "うまく にげきれた！" },
        ];
      } else {
        this.afterScript = "menu";
        this.steps = [
          { m: "にげられなかった！" },
          { fn: () => this.enemyAttackSteps() },
          { fn: () => this.endOfTurnSteps() },
        ];
      }
    }

    // ============ 描画 ============
    spriteCenter(side) {
      if (side === "enemy") return [474, 110];
      return [162, 212];
    }

    animOffset(side) {
      const a = this.anims[side];
      if (!a) return [0, 0, 1];
      const dirX = side === "player" ? 1 : -1;
      if (a.kind === "lunge") {
        const p = Math.sin((a.t / a.dur) * Math.PI);
        return [p * 18 * dirX, 0, 1];
      }
      if (a.kind === "hurt") {
        return [((a.t % 4) < 2 ? 3 : -3), 0, 1];
      }
      if (a.kind === "faint") {
        const p = a.t / a.dur;
        return [0, p * 40, 1 - p];
      }
      return [0, 0, 1];
    }

    draw(ctx) {
      const [sx, sy] = FX.offset();
      ctx.save();
      ctx.translate(sx, sy);

      // 背景
      const g = ctx.createLinearGradient(0, 0, 0, MSG_Y);
      if (this.legend) { g.addColorStop(0, "#2c1c4c"); g.addColorStop(1, "#6c548c"); }
      else { g.addColorStop(0, "#a8e0f8"); g.addColorStop(1, "#d8f0c8"); }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, MSG_Y);
      // 足場
      ctx.fillStyle = this.legend ? "#54447464" : "rgba(120,160,90,0.55)";
      ctx.beginPath(); ctx.ellipse(474, 168, 110, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(166, 276, 120, 26, 0, 0, Math.PI * 2); ctx.fill();

      // イントロのスライドイン
      let introOff = 0;
      if (this.phase === "intro") introOff = Math.max(0, 1 - this.t / 36);

      // 敵スプライト（front 4倍）
      if (this.enemyVisible) {
        const [ox, oy, alpha] = this.animOffset("enemy");
        ctx.globalAlpha = alpha;
        const bob = Math.sin(this.t / 26) * 2;
        UI.sprite(ctx, this.enemy.sprites.front, 410 + ox + introOff * 240, 42 + oy + bob, 4);
        ctx.globalAlpha = 1;
      }
      // ボール
      if (this.ball) this.drawBall(ctx);

      // 自分スプライト（back 4.5倍）
      {
        const [ox, oy, alpha] = this.animOffset("player");
        ctx.globalAlpha = alpha;
        UI.sprite(ctx, this.player.sprites.back, 90 + ox - introOff * 240, 140 + oy, 4.5);
        ctx.globalAlpha = 1;
      }

      FX.draw(ctx);

      // 敵情報パネル
      this.drawInfo(ctx, this.enemy, 10, 10, 236, false);
      // 自分情報パネル
      this.drawInfo(ctx, this.player, 384, 176, 246, true);

      // メッセージ窓
      Msg.draw(ctx, 0, MSG_Y, this.phase === "menu" ? 396 : 640, H - MSG_Y);
      if (this.phase === "menu") this.drawMenu(ctx);
      if (this.phase === "moves") this.drawMoves(ctx);
      if (this.phase === "party") this.drawParty(ctx);

      FX.drawFlashes(ctx, W, H);
      ctx.restore();
    }

    drawInfo(ctx, c, x, y, w, mine) {
      UI.panel(ctx, x, y, w, mine ? 88 : 70);
      UI.TP(ctx, c.def.name, x + 14, y + 11, 16, "#1a1a26");
      UI.TP(ctx, `Lv${c.level}`, x + w - 16, y + 11, 14, "#1a1a26", "right");
      c.def.types.forEach((t, i) => UI.typeBadge(ctx, t, x + 14 + i * 56, y + 30, true));
      UI.hpBar(ctx, x + 14, y + 48, w - 30, 8, c.dispHp / c.maxHp);
      if (c.status) {
        const tag = c.status === "burn" ? "やけど" : "まひ";
        const col = c.status === "burn" ? "#e04838" : "#d8b020";
        ctx.fillStyle = col;
        ctx.fillRect(x + w - 62, y + 26, 48, 15);
        UI.TP(ctx, tag, x + w - 38, y + 28, 11, "#fff", "center");
      }
      if (mine) {
        UI.TP(ctx, `${Math.max(0, Math.round(c.dispHp))}/${c.maxHp}`, x + w - 16, y + 60, 13, "#1a1a26", "right");
        const saved = this.game.data.party[c.partyIdx];
        UI.expBar(ctx, x + 14, y + 78, w - 30, saved.exp / Calc.expToNext(saved.level));
      }
    }

    drawMenu(ctx) {
      const x = 396, y = MSG_Y, w = 244, h = H - MSG_Y;
      UI.panel(ctx, x, y, w, h);
      const items = ["たたかう", "ボール", "いれかえ", "にげる"];
      items.forEach((it, i) => {
        const ix = x + 26 + (i % 2) * 116;
        const iy = y + 18 + ((i / 2) | 0) * 36;
        if (i === this.menuIdx) UI.TP(ctx, "▶", ix - 18, iy, 14, "#e04038");
        UI.TP(ctx, it, ix, iy, 16, "#1a1a26");
      });
    }

    drawMoves(ctx) {
      UI.panel(ctx, 0, MSG_Y, 640, H - MSG_Y);
      const moves = this.player.def.moves;
      moves.forEach((m, i) => {
        const ix = 40 + (i % 2) * 300;
        const iy = MSG_Y + 16 + ((i / 2) | 0) * 34;
        if (i === this.moveIdx) UI.TP(ctx, "▶", ix - 22, iy, 14, "#e04038");
        UI.TP(ctx, m.name, ix, iy, 16, "#1a1a26");
        UI.typeBadge(ctx, m.type, ix + 150, iy + 1, true);
        UI.TP(ctx, m.power > 0 ? `い${m.power}` : "へんか", ix + 208, iy + 2, 12, "#586068");
      });
    }

    drawParty(ctx) {
      UI.panel(ctx, 0, MSG_Y, 640, H - MSG_Y);
      const party = this.game.data.party;
      party.forEach((p, i) => {
        const def = DexDB.byNo.get(p.no);
        const ix = 40 + (i % 3) * 200;
        const iy = MSG_Y + 14 + ((i / 3) | 0) * 36;
        if (i === this.partyMenuIdx) UI.TP(ctx, "▶", ix - 22, iy, 14, "#e04038");
        const dead = p.hp <= 0;
        UI.TP(ctx, `${def.name} Lv${p.level}`, ix, iy, 14, dead ? "#a0a0a8" : "#1a1a26");
        UI.hpBar(ctx, ix, iy + 18, 140, 5, p.hp / Calc.maxHp(def.stats, p.level));
      });
    }

    drawBall(ctx) {
      const b = this.ball;
      let bx = 474, by = 110;
      if (b.phase === "throw") {
        const p = Math.min(1, b.t / 26);
        bx = 160 + (474 - 160) * p;
        by = 200 - Math.sin(p * Math.PI) * 130 - p * 60;
      } else if (b.phase === "shake") {
        bx = 474 + Math.sin(b.t / 3) * 4;
        by = 150;
      } else {
        by = 150;
      }
      // ボール本体（12px）
      ctx.fillStyle = "#1a1a26";
      ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = b.phase === "caught" ? "#a0a0a8" : "#e04038";
      ctx.beginPath(); ctx.arc(bx, by, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#f8f8f0";
      ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI); ctx.fill();
      ctx.fillStyle = "#1a1a26";
      ctx.fillRect(bx - 7, by - 1, 14, 2);
      ctx.fillStyle = "#f8f8f0";
      ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, Math.PI * 2); ctx.fill();
      // 吸い込みの光
      if (b.phase === "absorb") {
        ctx.globalAlpha = 0.7 * (1 - b.t / 20);
        ctx.fillStyle = "#ffe066";
        ctx.beginPath(); ctx.arc(474, 110, 50 * (1 - b.t / 20) + 8, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  return B;
})();
