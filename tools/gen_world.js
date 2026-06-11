// gen_world.js — js/data/maps.js を生成する開発用スクリプト（実行: node tools/gen_world.js）
// マップは乱数を使わず、全領域を座標指定で設計的に配置する。
'use strict';
const fs = require('fs');
const path = require('path');

const W = 64, H = 48;
const g = [];
for (let y = 0; y < H; y++) g.push(new Array(W).fill('T')); // 基本地形は森(T)

function rect(x1, y1, x2, y2, ch) {
  for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) g[y][x] = ch;
}
function put(x, y, ch) { g[y][x] = ch; }

// ---- 外周（岩壁で完全封鎖） ----
rect(0, 0, W - 1, 0, 'R');
rect(0, H - 1, W - 1, H - 1, 'R');
rect(0, 0, 0, H - 1, 'R');
rect(W - 1, 0, W - 1, H - 1, 'R');

// ---- 中央南: 始まりの広場（安全地帯） ----
rect(22, 31, 40, 44, '.');
put(30, 33, 'P');                 // 回復ポイント（spawn のすぐ北）
put(28, 33, 'F'); put(32, 33, 'F'); // Pの両脇に花
rect(25, 37, 26, 38, 'F');        // 花壇（西）
rect(35, 37, 36, 38, 'F');        // 花壇（東）
put(29, 36, ','); put(33, 36, ',');
put(31, 40, ','); put(26, 42, ','); put(36, 42, ',');

// ---- 北の草むらルート（grass_a） ----
rect(22, 18, 41, 30, 'G');
rect(30, 18, 32, 30, '.');        // 縦の道（広場→北）
rect(22, 24, 29, 25, '.');        // 横の道（→西の森）
put(23, 19, 'F'); put(40, 19, 'F'); put(23, 29, 'F');
put(25, 21, ','); put(38, 27, ',');

// ---- 西の森（grass_b、木に囲まれた深い草むら） ----
rect(4, 17, 18, 33, 'H');
rect(8, 21, 9, 22, 'T');          // 森の中の木立
rect(13, 27, 14, 28, 'T');
put(6, 30, 'T'); put(16, 20, 'T');
put(7, 19, ','); put(15, 31, ',');
put(11, 25, 'F');
rect(19, 24, 21, 25, '.');        // 森の入口（草むらルートと接続）

// ---- 北の街道（草むらルート→北西の祠 / 北東の洞窟） ----
rect(31, 6, 32, 17, '.');         // 縦の道（草むら→街道）
rect(16, 6, 42, 7, '.');          // 横の街道
put(20, 6, ','); put(26, 7, ','); put(36, 6, ',');

// ---- 北西: 月の祠（shrine、岩壁に囲まれたレアエリア） ----
rect(3, 2, 15, 10, 'R');          // 祠の外壁
rect(4, 3, 14, 9, 'M');           // 祠の床
put(15, 6, 'M'); put(15, 7, 'M'); // 東側の入口（街道と接続）
put(9, 6, 'P');                   // 祠の回復ポイント
put(5, 4, 'F'); put(13, 4, 'F');

// ---- 北東: 岩山と洞窟（cave） ----
rect(43, 1, 62, 23, 'R');         // 岩山の山塊
rect(43, 6, 57, 7, 'C');          // 入口の坑道（街道と接続）
rect(56, 8, 57, 15, 'C');         // 縦穴
rect(47, 16, 59, 20, 'C');        // 大広間
rect(43, 18, 46, 19, 'C');        // 西へ抜ける坑道
rect(42, 18, 42, 19, '.');        // 洞窟の裏口（草むらルート東端と接続）
put(50, 18, ','); put(55, 17, ',');

// ---- 東: 湖と橋・砂浜（sand） ----
rect(57, 26, 62, 44, 'S');        // 砂浜（東の帯）
rect(44, 41, 62, 44, 'S');        // 砂浜（南の帯）
rect(44, 28, 56, 40, 'W');        // 湖
rect(44, 33, 56, 33, 'B');        // 橋（湖を横断）
rect(41, 33, 43, 33, '.');        // 広場→橋への道
rect(41, 42, 43, 43, '.');        // 広場→南の砂浜への道
put(59, 29, 'T'); put(58, 38, 'T'); put(60, 42, 'T'); // 浜辺の木
put(58, 31, ','); put(60, 35, ',');

// ---- 出力 ----
const rows = g.map(function (r) { return r.join(''); });
const lines = [];
lines.push('// ドットモン151 ワールドマップデータ');
lines.push('// 1文字=1タイル（16px）。タイル文字の意味:');
lines.push('//   . 道/地面   , 暗い地面(飾り)   G 草むらA   H 深い草むらB   C 洞窟の床');
lines.push('//   S 砂地      M 月の祠の床       T 木(不可)  W 水(不可)      R 岩壁(不可)');
lines.push('//   F 花        P 回復ポイント     B 橋(水の上を歩行可)');
lines.push('window.MAPS = {');
lines.push('  world: {');
lines.push('    name: "ドットモンのせかい",');
lines.push('    tileSize: 16,');
lines.push('    spawn: { x: 30, y: 35 },');
lines.push('    tiles: [');
for (let y = 0; y < H; y++) {
  lines.push('      "' + rows[y] + '"' + (y < H - 1 ? ',' : ''));
}
lines.push('    ]');
lines.push('  }');
lines.push('};');

const out = path.join(__dirname, '..', 'js', 'data', 'maps.js');
fs.writeFileSync(out, lines.join('\n') + '\n', 'utf8');
console.log('wrote ' + out);
console.log(rows.join('\n'));
