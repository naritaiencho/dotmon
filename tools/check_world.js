// check_world.js — maps.js / encounters.js の検査スクリプト（実行: node tools/check_world.js）
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadData(file) {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'data', file), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: file, timeout: 1000 });
  return sandbox.window;
}

let failures = 0;
function check(name, ok, detail) {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : ''));
  if (!ok) failures++;
}

// ============================= maps.js =============================
console.log('=== maps.js ===');
const MAPS = loadData('maps.js').MAPS;
const world = MAPS.world;
const tiles = world.tiles;
const W = 64, H = 48;

check('48行ある', tiles.length === H, 'rows=' + tiles.length);
check('全行が64文字', tiles.every(r => r.length === W),
  '不正行=' + tiles.map((r, i) => r.length !== W ? i : -1).filter(i => i >= 0).join(',') || 'なし');

const WALKABLE = new Set(['.', ',', 'G', 'H', 'C', 'S', 'M', 'F', 'P', 'B']);
const BLOCK = new Set(['T', 'W', 'R']);

// 文字種チェック
const allChars = new Set();
for (const row of tiles) for (const ch of row) allChars.add(ch);
const unknown = [...allChars].filter(c => !WALKABLE.has(c) && !BLOCK.has(c));
check('未知のタイル文字がない', unknown.length === 0, unknown.join(','));

// 外周封鎖
let borderOk = true;
for (let x = 0; x < W; x++) if (!BLOCK.has(tiles[0][x]) || !BLOCK.has(tiles[H - 1][x])) borderOk = false;
for (let y = 0; y < H; y++) if (!BLOCK.has(tiles[y][0]) || !BLOCK.has(tiles[y][W - 1])) borderOk = false;
check('外周が全て通行不可(R/T/W)', borderOk);

// spawn
const sp = world.spawn;
check('spawnが歩行可能タイル上', WALKABLE.has(tiles[sp.y][sp.x]), 'spawn=(' + sp.x + ',' + sp.y + ') tile=' + tiles[sp.y][sp.x]);

// BFS到達性
const seen = Array.from({ length: H }, () => new Array(W).fill(false));
const q = [[sp.x, sp.y]];
seen[sp.y][sp.x] = true;
let reached = 0;
while (q.length) {
  const [x, y] = q.shift();
  reached++;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    if (seen[ny][nx] || !WALKABLE.has(tiles[ny][nx])) continue;
    seen[ny][nx] = true;
    q.push([nx, ny]);
  }
}
let totalWalkable = 0;
const isolated = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  if (WALKABLE.has(tiles[y][x])) {
    totalWalkable++;
    if (!seen[y][x]) isolated.push('(' + x + ',' + y + ')' + tiles[y][x]);
  }
}
check('全歩行可能タイルがspawnから到達可能', isolated.length === 0,
  '歩行可=' + totalWalkable + ' 到達=' + reached + (isolated.length ? ' 孤立=' + isolated.slice(0, 10).join(' ') : ''));

// タイル数
const count = {};
for (const row of tiles) for (const ch of row) count[ch] = (count[ch] || 0) + 1;
console.log('タイル数集計: ' + Object.keys(count).sort().map(k => k + '=' + count[k]).join(' '));
check('P(回復)が2つ以上', (count.P || 0) >= 2, 'P=' + (count.P || 0));
check('G(草むらA)が80以上', (count.G || 0) >= 80, 'G=' + (count.G || 0));
check('H(深い草むらB)が80以上', (count.H || 0) >= 80, 'H=' + (count.H || 0));
check('C(洞窟)が40以上', (count.C || 0) >= 40, 'C=' + (count.C || 0));
check('S(砂地)が40以上', (count.S || 0) >= 40, 'S=' + (count.S || 0));
check('M(月の祠)が30以上', (count.M || 0) >= 30, 'M=' + (count.M || 0));

// =========================== encounters.js ===========================
console.log('');
console.log('=== encounters.js ===');
const ENC = loadData('encounters.js').ENCOUNTERS;

// dex_skeleton.md 由来: No.10〜146 のうち stage0/stage1 の全65匹（野生に出すべき対象）
const REQUIRED = [
  10, 13, 16, 18, 20, 23, 25, 27, 29, 30, 33, 36, 38, 40, 43, 45, 47, 49,
  50, 53, 55, 57, 59, 60, 63, 66, 68, 70, 73, 75, 77, 79, 80, 83, 85, 87,
  89, 92, 94, 96, 98, 101, 104, 106, 107, 110, 112, 114, 115, 116, 119,
  122, 124, 125, 128, 130, 132, 133, 134, 137, 139, 141, 142, 143, 145
];
// shrine のみ許可される例外（stage2の月/星 + 伝説5匹）
const SHRINE_EXTRA = [144, 146, 147, 148, 149, 150, 151];

const ZONES = ['grass_a', 'grass_b', 'cave', 'sand', 'shrine'];
check('5ゾーン全て定義されている', ZONES.every(z => ENC[z] && Array.isArray(ENC[z].table)));

const appear = new Set();
let entryOk = true, starterFound = [], illegal = [];
for (const z of ZONES) {
  const zone = ENC[z];
  if (!(zone.rate > 0 && zone.rate < 1)) entryOk = false;
  for (const e of zone.table) {
    appear.add(e.no);
    if (!(e.w > 0 && e.min >= 1 && e.min <= e.max)) entryOk = false;
    if (e.no >= 1 && e.no <= 9) starterFound.push(z + ':' + e.no);
    const allowed = REQUIRED.includes(e.no) || (z === 'shrine' && SHRINE_EXTRA.includes(e.no));
    if (!allowed) illegal.push(z + ':' + e.no);
  }
}
check('rate/w/min/maxが全エントリで妥当', entryOk);
check('スターター(1-9)が野生に出ない', starterFound.length === 0, starterFound.join(','));
check('進化形が野生に出ない(shrine例外を除く)', illegal.length === 0, illegal.join(','));

const missing = REQUIRED.filter(no => !appear.has(no));
check('stage0/1全65匹(No.10-146)がテーブルに登場', missing.length === 0,
  '収録=' + REQUIRED.filter(no => appear.has(no)).length + '/65' + (missing.length ? ' 欠落=' + missing.join(',') : ''));
const legends = [147, 148, 149, 150, 151];
check('伝説5匹がshrineにw:1で登場',
  legends.every(no => ENC.shrine.table.some(e => e.no === no && e.w === 1)));

// レベル帯がゾーン難易度順
function band(z) {
  const t = ENC[z].table;
  const mins = t.map(e => e.min), maxs = t.map(e => e.max);
  return { lo: Math.min(...mins), hi: Math.max(...maxs), avg: t.reduce((s, e) => s + (e.min + e.max) / 2, 0) / t.length };
}
const order = ['grass_a', 'grass_b', 'sand', 'cave', 'shrine'];
let prev = -1, levelsOk = true;
for (const z of order) {
  const b = band(z);
  console.log('  ' + z + ': Lv' + b.lo + '-' + b.hi + ' (平均' + b.avg.toFixed(1) + ') rate=' + ENC[z].rate + ' 種類=' + ENC[z].table.length);
  if (b.avg <= prev) levelsOk = false;
  prev = b.avg;
}
check('平均レベルが難易度順(grass_a<grass_b<sand<cave<shrine)に上昇', levelsOk);

console.log('');
console.log('収録モンスター総数(ユニーク): ' + appear.size + '匹');
console.log(failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED');
process.exit(failures === 0 ? 0 : 1);
