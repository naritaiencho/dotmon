// モンスターデータ検証ツール（1ファイル用）
// usage: node tools/validate.js js/monsters/m001.js
const path = require("path");

const file = process.argv[2];
if (!file) {
  console.error("usage: node tools/validate.js <monster.js>");
  process.exit(2);
}

global.window = {};
require(path.resolve(__dirname, "..", "js", "data", "types.js"));
const TYPES = global.window.TYPES;

global.window.DEX = [];
try {
  require(path.resolve(file));
} catch (e) {
  console.error("FAIL: ファイルの読み込みでエラー:", e.message);
  process.exit(1);
}

const list = global.window.DEX;
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

if (!Array.isArray(list) || list.length !== 1) {
  console.error("FAIL: window.DEX に1匹だけ push してください (現在 " + (list ? list.length : 0) + "匹)");
  process.exit(1);
}
const c = list[0];

// --- 基本フィールド ---
if (!Number.isInteger(c.no) || c.no < 1 || c.no > 151) err("no は1〜151の整数にしてください");
const base = path.basename(file);
const expected = "m" + String(c.no).padStart(3, "0") + ".js";
if (base !== expected) err(`ファイル名は ${expected} にしてください (現在 ${base})`);
if (typeof c.id !== "string" || !/^[a-z0-9_]+$/.test(c.id)) err("id は英小文字/数字/_ のみの文字列にしてください");
if (typeof c.name !== "string" || !/^[ァ-ヶー]{2,7}$/.test(c.name)) err(`name はカタカナ2〜7文字にしてください: "${c.name}"`);
if (typeof c.category !== "string" || !/モンスター$/.test(c.category)) err('category は「〜モンスター」の形にしてください');
if (typeof c.themeColor !== "string" || !/^#[0-9a-fA-F]{6}$/.test(c.themeColor)) err("themeColor は #rrggbb 形式");

// --- desc ---
if (typeof c.desc !== "string") {
  err("desc がありません");
} else {
  const len = [...c.desc].length;
  if (len < 35 || len > 70) err(`desc は35〜70文字 (現在 ${len}文字)`);
  if (!/^[ぁ-んァ-ヶー。 　]+$/.test(c.desc)) err("desc はひらがな・カタカナ・「ー」・「。」・スペースのみ使用可（漢字/英数字は禁止）");
}

// --- stage ---
const STAGES = [0, 1, 2, 3, 9];
if (!STAGES.includes(c.stage)) err("stage は 0/1/2/3/9 のいずれか");

// --- types ---
if (!Array.isArray(c.types) || c.types.length < 1 || c.types.length > 2) {
  err("types は1〜2個の配列");
} else {
  for (const t of c.types) {
    if (!TYPES.list.includes(t)) err(`types に不正なタイプ: "${t}"`);
  }
  if (new Set(c.types).size !== c.types.length) err("types が重複しています");
}

// --- stats ---
const BUDGET = { 1: [180, 230], 2: [240, 300], 3: [310, 370], 0: [250, 330], 9: [380, 420] };
if (!c.stats || typeof c.stats !== "object") {
  err("stats がありません");
} else {
  let total = 0;
  for (const k of ["hp", "atk", "def", "spd"]) {
    const v = c.stats[k];
    if (!Number.isInteger(v)) { err(`stats.${k} が整数ではありません`); continue; }
    if (v < 20 || v > 130) err(`stats.${k}=${v} は 20〜130 の範囲外`);
    total += v;
  }
  const b = BUDGET[c.stage];
  if (b && (total < b[0] || total > b[1])) err(`stats合計=${total} は stage${c.stage} のバジェット ${b[0]}〜${b[1]} の範囲外`);
}

// --- catchRate ---
const CATCH = { 1: [180, 255], 2: [90, 150], 3: [30, 70], 0: [60, 160], 9: [10, 45] };
if (!Number.isInteger(c.catchRate)) {
  err("catchRate が整数ではありません");
} else {
  const r = CATCH[c.stage];
  if (r && (c.catchRate < r[0] || c.catchRate > r[1])) err(`catchRate=${c.catchRate} は stage${c.stage} のレンジ ${r[0]}〜${r[1]} の範囲外`);
}

// --- evolvesTo ---
if (c.evolvesTo !== null) {
  if (!c.evolvesTo || typeof c.evolvesTo !== "object") {
    err("evolvesTo は null か {id, level} オブジェクト");
  } else {
    if (typeof c.evolvesTo.id !== "string" || !/^[a-z0-9_]+$/.test(c.evolvesTo.id)) err("evolvesTo.id が不正");
    const lv = c.evolvesTo.level;
    if (!Number.isInteger(lv)) err("evolvesTo.level が整数ではありません");
    else if (c.stage === 1 && (lv < 14 || lv > 20)) err(`evolvesTo.level=${lv} はstage1→2の範囲 14〜20 外`);
    else if (c.stage === 2 && (lv < 30 || lv > 38)) err(`evolvesTo.level=${lv} はstage2→3の範囲 30〜38 外`);
  }
  if (c.stage === 3 || c.stage === 0 || c.stage === 9) err(`stage${c.stage} は evolvesTo: null にしてください`);
} else {
  // stage2 は2段階ファミリーの最終形がありうる（dex_skeleton/validate_all と整合）ので null を許容
  if (c.stage === 1) err(`stage${c.stage} には evolvesTo が必要です`);
}

// --- moves ---
if (!Array.isArray(c.moves) || c.moves.length !== 4) {
  err(`moves はちょうど4つ必要 (現在 ${Array.isArray(c.moves) ? c.moves.length : typeof c.moves})`);
} else {
  let stab = false;
  const names = new Set();
  c.moves.forEach((m, i) => {
    if (typeof m.name !== "string" || !/^[ぁ-んァ-ヶー]{2,8}$/.test(m.name)) err(`moves[${i}].name はひらがな/カタカナ/ー 2〜8文字: "${m && m.name}"`);
    if (names.has(m.name)) err(`moves[${i}].name が重複: "${m.name}"`);
    names.add(m.name);
    if (!TYPES.list.includes(m.type)) err(`moves[${i}].type が不正: "${m.type}"`);
    if (Array.isArray(c.types) && c.types.includes(m.type)) stab = true;
    if (!Number.isInteger(m.power) || m.power < 0 || m.power > 90) err(`moves[${i}].power は0〜90の整数`);
    if (!Number.isInteger(m.acc) || m.acc < 70 || m.acc > 100) err(`moves[${i}].acc は70〜100の整数`);
    if (!TYPES.effects.includes(m.effect)) err(`moves[${i}].effect が不正: "${m.effect}"`);
    if (m.power === 0 && m.effect === "none") err(`moves[${i}]: power 0 の技は effect が必要`);
  });
  if (!stab) err("自分のタイプの技を最低1つ含めてください");
}

// --- palette ---
function luminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}
if (!c.palette || typeof c.palette !== "object") {
  err("palette がありません");
} else {
  let hasDark = false;
  for (const [ch, col] of Object.entries(c.palette)) {
    if (ch.length !== 1) err(`palette キーは1文字: "${ch}"`);
    if (ch === ".") err('palette キーに "." は使えません（透明予約）');
    if (!/^#[0-9a-fA-F]{6}$/.test(col)) err(`palette["${ch}"] は #rrggbb 形式: ${col}`);
    else if (luminance(col) < 100) hasDark = true;
  }
  const n = Object.keys(c.palette).length;
  if (n < 4) err(`パレットは4色以上 (現在 ${n}色)`);
  if (n > 12) err(`パレットは12色以下 (現在 ${n}色)`);
  if (!hasDark) err("暗いアウトライン色（輝度100未満）を1色含めてください");
}

// --- front / back ---
function checkSprite(rows, label, minSolid) {
  if (!Array.isArray(rows) || rows.length !== 32) {
    err(`${label}: 32行の配列である必要があります (現在 ${Array.isArray(rows) ? rows.length + "行" : typeof rows})`);
    return;
  }
  let solid = 0;
  let feet = 0;
  let minX = 32, maxX = -1;
  rows.forEach((row, y) => {
    if (typeof row !== "string" || row.length !== 32) {
      err(`${label} 行${y}: 32文字の文字列である必要があります (現在 ${typeof row === "string" ? row.length + "文字" : typeof row})`);
      return;
    }
    for (let x = 0; x < 32; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      if (!c.palette || !(ch in c.palette)) {
        err(`${label} 行${y}: パレットにない文字 "${ch}"`);
        return;
      }
      solid++;
      if (y >= 28) feet++;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
  });
  if (solid < minSolid) err(`${label}: 非透明ピクセルが少なすぎます (${solid}個 / 最低${minSolid}個)`);
  if (feet === 0) warn(`${label}: 下4行にピクセルがありません（足元が浮いて見えるかも）`);
  if (maxX >= 0 && (maxX - minX) < 10) warn(`${label}: 横幅が細すぎるかも (${maxX - minX + 1}px)`);
}
checkSprite(c.front, "front", 140);
checkSprite(c.back, "back", 120);

// --- 結果 ---
for (const w of warns) console.log("WARN:", w);
if (errors.length) {
  for (const e of errors) console.log("ERROR:", e);
  console.log(`\nFAIL: ${errors.length} 件のエラー`);
  process.exit(1);
}
console.log(`\nPASS: No.${c.no} ${c.name} (${c.id}) — エラーなし、警告 ${warns.length} 件`);
