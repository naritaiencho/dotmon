// js/monsters/*.js を1ファイルに連結して js/monsters.bundle.js を生成
// usage: node tools/bundle.js
const fs = require("fs");
const path = require("path");

const dir = path.resolve(__dirname, "..", "js", "monsters");
const out = path.resolve(__dirname, "..", "js", "monsters.bundle.js");

const files = fs.readdirSync(dir).filter((f) => /^m\d{3}\.js$/.test(f)).sort();
let body = "// 自動生成: node tools/bundle.js（直接編集禁止 — 元は js/monsters/*.js）\n";
for (const f of files) {
  body += "\n// ===== " + f + " =====\n";
  body += fs.readFileSync(path.join(dir, f), "utf8").replace(/^﻿/, "");
}
fs.writeFileSync(out, body, "utf8");
console.log(`bundle: ${files.length}ファイル → js/monsters.bundle.js (${(body.length / 1024).toFixed(0)}KB)`);
