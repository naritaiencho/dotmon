// 全モンスター横断検証ツール（統合ゲート）
// usage: node tools/validate_all.js [--expect 151]
// 個別検証(validate.js)がPASSしている前提で、横断的な整合性のみ検査する。
const fs = require("fs");
const path = require("path");

const expectIdx = process.argv.indexOf("--expect");
const EXPECT = expectIdx > 0 ? parseInt(process.argv[expectIdx + 1], 10) : 151;

global.window = {};
require(path.resolve(__dirname, "..", "js", "data", "types.js"));
global.window.DEX = [];

const dir = path.resolve(__dirname, "..", "js", "monsters");
const files = fs.readdirSync(dir).filter((f) => /^m\d{3}\.js$/.test(f)).sort();
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

for (const f of files) {
  const before = global.window.DEX.length;
  try {
    require(path.join(dir, f));
  } catch (e) {
    err(`${f}: 読み込みエラー: ${e.message}`);
    continue;
  }
  if (global.window.DEX.length !== before + 1) err(`${f}: 1匹だけ push してください`);
}

const dex = global.window.DEX;
console.log(`読み込み: ${files.length}ファイル / ${dex.length}匹`);

// --- 図鑑番号の過不足・重複 ---
const byNo = new Map();
const byId = new Map();
const byName = new Map();
for (const c of dex) {
  if (byNo.has(c.no)) err(`No.${c.no} が重複: ${byNo.get(c.no).id} と ${c.id}`);
  byNo.set(c.no, c);
  if (byId.has(c.id)) err(`id "${c.id}" が重複: No.${byId.get(c.id).no} と No.${c.no}`);
  byId.set(c.id, c);
  if (byName.has(c.name)) err(`name "${c.name}" が重複: No.${byName.get(c.name).no} と No.${c.no}`);
  byName.set(c.name, c);
}
const missing = [];
for (let i = 1; i <= EXPECT; i++) if (!byNo.has(i)) missing.push(i);
if (missing.length) err(`欠番: ${missing.join(", ")}`);

// --- 進化整合 ---
for (const c of dex) {
  if (!c.evolvesTo) continue;
  const next = byId.get(c.evolvesTo.id);
  if (!next) { err(`No.${c.no} ${c.name}: 進化先 "${c.evolvesTo.id}" が存在しません`); continue; }
  if (next.no <= c.no) err(`No.${c.no} ${c.name}: 進化先 No.${next.no} は自分より後の番号にしてください`);
  if (next.stage !== c.stage + 1) err(`No.${c.no} ${c.name}(stage${c.stage}) → No.${next.no} ${next.name}(stage${next.stage}): stageが+1ではありません`);
  const sum = (m) => m.stats.hp + m.stats.atk + m.stats.def + m.stats.spd;
  if (sum(next) <= sum(c)) err(`No.${c.no} ${c.name}: 進化後のstats合計(${sum(next)})が進化前(${sum(c)})以下`);
  if (next.types[0] !== c.types[0]) warn(`No.${c.no} ${c.name}: 進化で主タイプが変わっています (${c.types[0]} → ${next.types[0]})`);
}

// --- 進化チェーンの循環検出 ---
for (const c of dex) {
  const seen = new Set([c.id]);
  let cur = c;
  while (cur.evolvesTo) {
    const next = byId.get(cur.evolvesTo.id);
    if (!next) break;
    if (seen.has(next.id)) { err(`進化チェーンが循環: ${[...seen].join(" → ")} → ${next.id}`); break; }
    seen.add(next.id);
    cur = next;
  }
}

// --- stage2/3 に進化元がいるか ---
const hasParent = new Set();
for (const c of dex) if (c.evolvesTo) hasParent.add(c.evolvesTo.id);
for (const c of dex) {
  if ((c.stage === 2 || c.stage === 3) && !hasParent.has(c.id)) {
    err(`No.${c.no} ${c.name}(stage${c.stage}): 進化元が存在しません`);
  }
}

// --- themeColor の近似クラスタ警告（色相距離） ---
function hue(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx === mn) return -1; // 無彩色
  let h;
  if (mx === r) h = (60 * (g - b)) / (mx - mn);
  else if (mx === g) h = 120 + (60 * (b - r)) / (mx - mn);
  else h = 240 + (60 * (r - g)) / (mx - mn);
  return (h + 360) % 360;
}
const families = new Map(); // 進化ファミリーは同系色OKなので根のidでまとめる
const rootOf = new Map();
for (const c of dex) rootOf.set(c.id, c.id);
for (const c of dex) if (c.evolvesTo && byId.has(c.evolvesTo.id)) rootOf.set(c.evolvesTo.id, rootOf.get(c.id) || c.id);
for (const c of dex) {
  const root = rootOf.get(c.id);
  if (!families.has(root)) families.set(root, c);
}
const reps = [...families.values()];
let closePairs = 0;
for (let i = 0; i < reps.length; i++) {
  for (let j = i + 1; j < reps.length; j++) {
    const h1 = hue(reps[i].themeColor), h2 = hue(reps[j].themeColor);
    if (h1 < 0 || h2 < 0) continue;
    const d = Math.min(Math.abs(h1 - h2), 360 - Math.abs(h1 - h2));
    if (d < 4 && reps[i].types[0] === reps[j].types[0]) closePairs++;
  }
}
if (closePairs > 12) warn(`同タイプ・近似色のファミリーペアが多め (${closePairs}組) — 図鑑の色がかぶって見えるかも`);

// --- encounters.js の参照整合（存在すれば） ---
const encPath = path.resolve(__dirname, "..", "js", "data", "encounters.js");
if (fs.existsSync(encPath)) {
  try {
    require(encPath);
    const enc = global.window.ENCOUNTERS;
    if (enc) {
      const referenced = new Set();
      for (const [area, def] of Object.entries(enc)) {
        for (const e of def.table || []) {
          if (!byNo.has(e.no)) err(`encounters "${area}": 存在しないNo.${e.no} を参照`);
          referenced.add(e.no);
        }
      }
      // 野生で出会えない非伝説モンスター（進化形は除く）をチェック
      const unreachable = dex.filter((c) => (c.stage === 1 || c.stage === 0) && !referenced.has(c.no) && c.no > 9);
      if (unreachable.length) warn(`野生で出会えないstage1/単独: ${unreachable.map((c) => "No." + c.no).join(", ")}`);
    }
  } catch (e) {
    err(`encounters.js 読み込みエラー: ${e.message}`);
  }
}

// --- 結果 ---
for (const w of warns) console.log("WARN:", w);
if (errors.length) {
  for (const e of errors) console.log("ERROR:", e);
  console.log(`\nFAIL: ${errors.length} 件のエラー`);
  process.exit(1);
}
console.log(`\nPASS: ${dex.length}匹 — 横断検証エラーなし、警告 ${warns.length} 件`);
