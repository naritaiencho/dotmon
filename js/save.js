// セーブ/ロード（localStorage）+ パーティ計算ユーティリティ
const Save = (() => {
  const KEY = "dotmon_save_v1";

  function fresh() {
    return {
      starterChosen: false,
      seen: [],      // 図鑑番号の配列（出会った）
      caught: [],    // 図鑑番号の配列（捕まえた）
      party: [],     // [{no, level, exp, hp(現在値), status(null|"burn"|"paralyze")}]
      box: [],       // パーティ溢れ [{no, level}]
      pos: null,     // {x, y}
      lastHeal: null // {x, y}
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      const d = JSON.parse(raw);
      return Object.assign(fresh(), d);
    } catch (e) {
      return fresh();
    }
  }

  function store(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) { /* プライベートモード等は黙って無視 */ }
  }

  function clear() {
    try { localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  }

  return { load, store, clear, fresh };
})();

// レベル依存の実ステータス計算（種族値 → 実値）
const Calc = (() => {
  function maxHp(base, lv) {
    return Math.floor((base.hp * (30 + lv)) / 45) + 10 + lv;
  }
  function stat(v, lv) {
    return Math.floor((v * (30 + lv)) / 60) + 5;
  }
  function expToNext(lv) {
    return lv * lv * 4 + 10;
  }
  function expGain(enemyLv, isWild) {
    return Math.floor(enemyLv * (isWild ? 8 : 11)) + 15;
  }
  // ステータス段階(-2..+2)倍率
  function stageMul(s) {
    return s >= 0 ? (2 + s) / 2 : 2 / (2 - s);
  }
  return { maxHp, stat, expToNext, expGain, stageMul };
})();
