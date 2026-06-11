// スプライトのテキストプレビュー（シルエット確認用）
// usage: node tools/preview.js js/monsters/m001.js [front|back]
const path = require("path");

const file = process.argv[2];
const key = process.argv[3];
if (!file) {
  console.error("usage: node tools/preview.js <monster.js> [front|back]");
  process.exit(2);
}

global.window = {};
require(path.resolve(__dirname, "..", "js", "data", "types.js"));
global.window.DEX = [];
require(path.resolve(file));
const c = global.window.DEX[0];
if (!c) { console.error("モンスターが読み込めません"); process.exit(1); }

function hexToRgb(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}

function show(rows, palette, label) {
  console.log(`--- ${label} ---`);
  for (const row of rows) {
    let line = "";
    for (const ch of row) {
      if (ch === "." || !(ch in palette)) {
        line += "  ";
      } else {
        const [r, g, b] = hexToRgb(palette[ch]);
        line += `\x1b[48;2;${r};${g};${b}m  \x1b[0m`;
      }
    }
    console.log(line);
  }
}

if (key) {
  if (!c[key]) { console.error(`${key} がありません`); process.exit(1); }
  show(c[key], c.palette, `No.${c.no} ${c.name} ${key}`);
} else {
  show(c.front, c.palette, `No.${c.no} ${c.name} front`);
  show(c.back, c.palette, `No.${c.no} ${c.name} back`);
}
