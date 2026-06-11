# ゲームフロー E2E テスト
# 起動 → スターター選択 → 歩行 → 強制エンカウント → バトル → 捕獲 → 図鑑 → セーブ復元
# usage: python tools/e2e_test.py [期待するDEX数]
import pathlib
import sys
import time
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
SHOT = ROOT / "tools" / "shots"
SHOT.mkdir(exist_ok=True)

EXPECT_DEX = int(sys.argv[1]) if len(sys.argv) > 1 else None

errors = []
fails = []


def check(name, cond, detail=""):
    status = "PASS" if cond else "FAIL"
    print(f"  [{status}] {name} {detail}")
    if not cond:
        fails.append(name)


def wait_for(page, expr, timeout=8.0, interval=0.1):
    """page.evaluateがtruthyになるまで待つ"""
    deadline = time.time() + timeout
    while time.time() < deadline:
        if page.evaluate(expr):
            return True
        time.sleep(interval)
    return False


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 760})
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto(URL)
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(600)

    # --- 1. 起動・DEX読み込み ---
    n = page.evaluate("window.DEX ? window.DEX.length : -1")
    print(f"図鑑データ: {n}匹")
    check("DEX読み込み", n >= 3)
    if EXPECT_DEX:
        check(f"DEX数=={EXPECT_DEX}", n == EXPECT_DEX, f"(実際: {n})")

    # まっさらな状態から開始
    page.evaluate("GAME.debug.clearSave()")
    page.reload()
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(600)
    check("タイトル表示", page.evaluate("GAME.state === 'title'"))
    page.screenshot(path=str(SHOT / "01_title.png"))

    # --- 2. スターター選択 ---
    page.keyboard.press("KeyZ")
    page.wait_for_timeout(300)
    check("スターター画面", page.evaluate("GAME.state === 'starter'"))
    # メッセージ3つを送る
    for _ in range(8):
        page.keyboard.press("KeyZ")
        page.wait_for_timeout(350)
    page.keyboard.press("ArrowRight")  # 2匹目（ヒグマル）を選択
    page.wait_for_timeout(200)
    page.screenshot(path=str(SHOT / "02_starter.png"))
    page.keyboard.press("KeyZ")
    page.wait_for_timeout(500)
    check("オーバーワールド遷移", page.evaluate("GAME.state === 'overworld'"))
    party0 = page.evaluate("GAME.data.party[0] ? GAME.data.party[0].no : -1")
    check("スターター加入", party0 == 4, f"(no={party0})")
    page.screenshot(path=str(SHOT / "03_overworld.png"))

    # --- 3. 歩行 ---
    pos0 = page.evaluate("JSON.stringify(GAME.data.pos)")
    page.keyboard.down("ArrowUp")
    page.wait_for_timeout(700)
    page.keyboard.up("ArrowUp")
    page.wait_for_timeout(300)
    pos1 = page.evaluate("JSON.stringify(GAME.data.pos)")
    check("歩行で座標変化", pos0 != pos1, f"({pos0} → {pos1})")
    page.screenshot(path=str(SHOT / "04_walk.png"))

    # --- 4. 強制エンカウント → バトル ---
    wild_no = page.evaluate("window.DEX.length >= 151 ? 10 : 1")
    ok = page.evaluate(f"GAME.debug.forceEncounter({wild_no}, 3)")
    check("forceEncounter受理", bool(ok))
    check("バトル遷移", wait_for(page, "GAME.state === 'battle'", 5))
    check("コマンドメニュー到達", wait_for(page, "GAME.battle && GAME.battle.phase === 'menu'", 15))
    page.screenshot(path=str(SHOT / "05_battle.png"))

    # --- 5. たたかう → 技 → ダメージ ---
    ehp0 = page.evaluate("GAME.battle.enemy.hp")
    page.keyboard.press("KeyZ")  # たたかう
    page.wait_for_timeout(250)
    check("わざ選択画面", page.evaluate("GAME.battle.phase === 'moves'"))
    page.keyboard.press("KeyZ")  # わざ1
    check("ターン解決→メニュー復帰", wait_for(page, "GAME.battle && GAME.battle.phase === 'menu' || (GAME.battle && GAME.battle.finished) || GAME.state !== 'battle'", 25))
    in_battle = page.evaluate("GAME.state === 'battle' && GAME.battle && !GAME.battle.finished")
    if in_battle:
        ehp1 = page.evaluate("GAME.battle.enemy.hp")
        check("敵HP減少", ehp1 < ehp0, f"({ehp0} → {ehp1})")
        page.screenshot(path=str(SHOT / "06_battle_attack.png"))

        # --- 6. 捕獲（確率を固定） ---
        page.evaluate("GAME.debug.setCatchRoll(0)")
        page.keyboard.press("ArrowRight")  # ボール
        page.wait_for_timeout(200)
        page.keyboard.press("KeyZ")
        check("捕獲完了→オーバーワールド", wait_for(page, "GAME.state === 'overworld'", 30))
        caught = page.evaluate(f"GAME.data.caught.includes({wild_no})")
        check("図鑑に登録", bool(caught))
        page.screenshot(path=str(SHOT / "07_after_catch.png"))
    else:
        # 敵を一撃で倒してしまった場合（弱い敵相手では正常）
        check("バトル終了→オーバーワールド", wait_for(page, "GAME.state === 'overworld'", 20))
        print("  (敵を撃破したため捕獲テストは再エンカウントで実施)")
        page.evaluate(f"GAME.debug.forceEncounter({wild_no}, 2)")
        wait_for(page, "GAME.battle && GAME.battle.phase === 'menu'", 15)
        page.evaluate("GAME.debug.setCatchRoll(0)")
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(200)
        page.keyboard.press("KeyZ")
        check("捕獲完了→オーバーワールド", wait_for(page, "GAME.state === 'overworld'", 30))
        check("図鑑に登録", page.evaluate(f"GAME.data.caught.includes({wild_no})"))

    # --- 7. 図鑑 ---
    page.keyboard.press("KeyX")
    page.wait_for_timeout(400)
    check("図鑑オープン", page.evaluate("GAME.state === 'dex'"))
    page.screenshot(path=str(SHOT / "08_dex.png"))
    for _ in range(6):
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(120)
    page.screenshot(path=str(SHOT / "09_dex_scroll.png"))
    page.keyboard.press("KeyX")
    page.wait_for_timeout(300)
    check("図鑑クローズ", page.evaluate("GAME.state === 'overworld'"))

    # --- 8. セーブ復元 ---
    saved_caught = page.evaluate("GAME.data.caught.length")
    page.reload()
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(600)
    check("リロード後タイトル", page.evaluate("GAME.state === 'title'"))
    restored = page.evaluate("GAME.data.caught.length")
    check("セーブ復元", restored == saved_caught, f"(捕獲数 {saved_caught} → {restored})")
    page.keyboard.press("KeyZ")  # つづきから
    page.wait_for_timeout(500)
    check("つづきから再開", page.evaluate("GAME.state === 'overworld'"))

    browser.close()

print(f"\nコンソールエラー: {len(errors)}")
for e in errors:
    print("  ERROR:", e)
print(f"FAIL項目: {len(fails)}")
sys.exit(1 if (errors or fails) else 0)
