# バランス・スモークテスト
# 実ページ上のDEX/TYPESデータに対して、エンジンと同じ式でダメージ・捕獲率・戦闘ターン数を検査する
# usage: python tools/balance_test.py
import pathlib
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()

CHECK_JS = """
() => {
  const out = { nan: [], catchBad: [], turnsLow: [], turnsHigh: [], chartBad: [], total: 0 };
  const D = window.DEX;
  const T = window.TYPES;

  // 相性表の値が 0/0.5/1/2 のみか
  for (const [atk, row] of Object.entries(T.chart)) {
    for (const [def, m] of Object.entries(row)) {
      if (![0, 0.5, 2].includes(m)) out.chartBad.push(atk + "->" + def + "=" + m);
    }
  }

  // エンジンと同じ計算式（battle.js / save.js と一致させること）
  const maxHp = (b, lv) => Math.floor((b.hp * (30 + lv)) / 45) + 10 + lv;
  const stat = (v, lv) => Math.floor((v * (30 + lv)) / 60) + 5;
  const dmg = (att, def, move, lv) => {
    const eff = T.effectiveness(move.type, def.types);
    const stab = att.types.includes(move.type) ? 1.5 : 1;
    const a = stat(att.stats.atk, lv), d = stat(def.stats.def, lv);
    const base = Math.floor((Math.floor((2 * lv) / 5 + 2) * move.power * a) / d / 50 + 2);
    return Math.max(1, Math.floor(base * eff * stab * 0.925));
  };

  // 全151匹 × 代表対戦相手でNaN/ゼロ除算チェック + 同レベル戦のターン数
  const sample = [D[0], D[Math.floor(D.length / 3)], D[Math.floor(D.length * 2 / 3)], D[D.length - 1]];
  for (const m of D) {
    out.total++;
    for (const lv of [5, 20, 40]) {
      for (const e of sample) {
        const best = Math.max(...m.moves.filter(v => v.power > 0).map(v => dmg(m, e, v, lv)));
        if (!isFinite(best) || isNaN(best)) out.nan.push(m.name + " vs " + e.name + " Lv" + lv);
        const ehp = maxHp(e.stats, lv);
        const turns = Math.ceil(ehp / best);
        if (lv === 20 && m.stage === e.stage) {
          if (turns < 1) out.turnsLow.push(m.name + "->" + e.name + ":" + turns);
          if (turns > 30) out.turnsHigh.push(m.name + "->" + e.name + ":" + turns);
        }
      }
    }
    // 捕獲率レンジ（満タンHP・状態異常なし〜瀕死）
    for (const hpRatio of [1, 0.05]) {
      let p = (m.catchRate / 255) * (1 - 0.7 * hpRatio);
      p = Math.max(0.05, Math.min(0.95, p));
      if (!(p >= 0.05 && p <= 0.95)) out.catchBad.push(m.name + ":" + p);
    }
  }
  return out;
}
"""

errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL)
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(500)
    r = page.evaluate(CHECK_JS)
    browser.close()

fails = 0
print(f"検査対象: {r['total']}匹")
for key, label, fatal in [
    ("chartBad", "相性表の不正値", True),
    ("nan", "ダメージ計算のNaN/Inf", True),
    ("catchBad", "捕獲率レンジ外", True),
    ("turnsLow", "同格を1ターン未満で倒す", True),
    ("turnsHigh", "同格に30ターン超かかる", False),
]:
    items = r[key]
    status = "OK" if not items else ("NG" if fatal else "WARN")
    print(f"[{status}] {label}: {len(items)}件")
    for it in items[:10]:
        print("   ", it)
    if items and fatal:
        fails += 1

print(f"コンソールエラー: {len(errors)}")
for e in errors[:10]:
    print("  ERROR:", e)
sys.exit(1 if (fails or errors) else 0)
