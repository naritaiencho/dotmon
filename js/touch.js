// ============================================================
// ドットモン151 タッチ操作レイヤー（自己完結型）
// スマホ用の仮想十字キー + A/B ボタンを生成し、
// Input.setVirtual() 経由でキーボードと同等の入力を注入する。
// 有効化条件: タッチデバイス、または URL に ?touch=1
// レイアウトはドット魂 touch.js の方式を踏襲:
//   下空間が広い → ゲーム画面を上寄せ・ボタンはフレーム外（下置きモード）
//   下空間が狭い → 四隅・小さめ・半透明（オーバーレイモード）
// ============================================================
(() => {
  "use strict";

  if (window.__DM_TOUCH_LOADED__) return;
  window.__DM_TOUCH_LOADED__ = true;

  const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
  const forced = /[?&]touch=1\b/.test(window.location.search);
  if (!isTouchDevice && !forced) return;

  function vKey(code, isDown) {
    /* global Input */
    if (typeof Input !== "undefined" && Input && typeof Input.setVirtual === "function") {
      Input.setVirtual(code, isDown);
    }
  }

  const CSS = `
#dm-root {
  position: fixed; inset: 0; z-index: 9999;
  pointer-events: none;
  font-family: "MS Gothic", "ＭＳ ゴシック", monospace;
  -webkit-user-select: none; user-select: none;
  -webkit-touch-callout: none;
  --dm-b: clamp(56px, 13vmin, 92px);
  --dm-bottom: calc(2.2vh + env(safe-area-inset-bottom, 0px));
}
#dm-root * { box-sizing: border-box; }
body.dm-touch #help { display: none !important; }
body.dm-touch.dm-bottom { justify-content: flex-start; }
body.dm-touch.dm-bottom #frame { margin-top: calc(0.8vh + env(safe-area-inset-top, 0px)); }

.dm-btn {
  pointer-events: auto;
  touch-action: none;
  display: flex; align-items: center; justify-content: center;
  color: #f5e9d0;
  cursor: pointer;
  text-shadow: 0 1px 0 rgba(0,0,0,0.7);
  transition: transform 0.05s ease-out, filter 0.05s ease-out, opacity 0.08s ease-out;
}
.dm-btn.dm-pressed { transform: scale(0.9) translateY(2px); filter: brightness(0.72); }

/* 十字キー */
.dm-dir {
  position: absolute;
  width: var(--dm-b); height: var(--dm-b);
  font-size: calc(var(--dm-b) * 0.44);
  border-radius: 18%;
  background: linear-gradient(160deg, rgba(110,120,150,0.92), rgba(40,46,66,0.92));
  border: 3px solid rgba(210,215,235,0.7);
  box-shadow: inset 0 3px 3px rgba(255,255,255,0.28), inset 0 -5px 6px rgba(0,0,0,0.55), 0 4px 9px rgba(0,0,0,0.55);
  color: #fff;
}

/* A（赤）/ B（青） */
.dm-act {
  position: absolute;
  width: var(--dm-b); height: var(--dm-b);
  font-size: calc(var(--dm-b) * 0.42);
  font-weight: bold;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, rgba(255,128,110,0.95), rgba(190,40,40,0.92) 55%, rgba(110,16,14,0.92));
  border: 2px solid rgba(255,180,150,0.5);
  box-shadow: inset 0 3px 4px rgba(255,255,255,0.30), inset 0 -5px 7px rgba(0,0,0,0.45), 0 5px 10px rgba(0,0,0,0.5);
}
.dm-b-btn {
  background: radial-gradient(circle at 32% 28%, rgba(150,180,255,0.95), rgba(60,80,190,0.92) 55%, rgba(24,34,110,0.92));
  border: 2px solid rgba(170,195,255,0.5);
  width: calc(var(--dm-b) * 0.88); height: calc(var(--dm-b) * 0.88);
}

/* 左下: 十字キークラスター（3x3グリッド配置） */
#dm-left {
  position: fixed;
  left: clamp(8px, 2.5vw, 28px);
  bottom: var(--dm-bottom);
  width: calc(var(--dm-b) * 2.9);
  height: calc(var(--dm-b) * 2.9);
  pointer-events: none;
}
#dm-up    { left: calc(var(--dm-b) * 0.95); top: 0; }
#dm-down  { left: calc(var(--dm-b) * 0.95); bottom: 0; }
#dm-lf    { left: 0; top: calc(var(--dm-b) * 0.95); }
#dm-rt    { right: 0; top: calc(var(--dm-b) * 0.95); }

/* 右下: A/B */
#dm-right {
  position: fixed;
  right: clamp(8px, 2.5vw, 28px);
  bottom: var(--dm-bottom);
  width: calc(var(--dm-b) * 2.4);
  height: calc(var(--dm-b) * 2.2);
  pointer-events: none;
}
#dm-a { right: 0; top: calc(var(--dm-b) * 0.3); }
#dm-b { left: 0; bottom: 0; }

/* オーバーレイモード */
#dm-root.dm-overlay { --dm-b: clamp(44px, 10.5vmin, 72px); }
#dm-root.dm-overlay .dm-btn { opacity: 0.55; }
#dm-root.dm-overlay .dm-btn.dm-pressed { opacity: 0.95; }
#dm-root.dm-overlay #dm-left { left: clamp(4px, 1vw, 12px); bottom: calc(0.8vh + env(safe-area-inset-bottom, 0px)); }
#dm-root.dm-overlay #dm-right { right: clamp(4px, 1vw, 12px); bottom: calc(0.8vh + env(safe-area-inset-bottom, 0px)); }
`;

  function el(tag, cls, text, id) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (id) e.id = id;
    return e;
  }

  function bindButton(btn, code) {
    const activeIds = new Set();
    const press = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (activeIds.has(e.pointerId)) return;
      activeIds.add(e.pointerId);
      try { btn.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
      if (activeIds.size === 1) {
        btn.classList.add("dm-pressed");
        vKey(code, true);
      }
    };
    const release = (e) => {
      if (!activeIds.has(e.pointerId)) return;
      activeIds.delete(e.pointerId);
      if (activeIds.size === 0) {
        btn.classList.remove("dm-pressed");
        vKey(code, false);
      }
    };
    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("pointerleave", release);
    btn.addEventListener("lostpointercapture", release);
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  function makeButton(label, code, cls, id) {
    const btn = el("div", "dm-btn " + cls, label, id);
    bindButton(btn, code);
    return btn;
  }

  function build() {
    const style = document.createElement("style");
    style.id = "dm-style";
    style.textContent = CSS;
    document.head.appendChild(style);
    document.body.classList.add("dm-touch");

    const root = el("div", null, null, "dm-root");

    const left = el("div", null, null, "dm-left");
    left.appendChild(makeButton("▲", "ArrowUp", "dm-dir", "dm-up"));
    left.appendChild(makeButton("▼", "ArrowDown", "dm-dir", "dm-down"));
    left.appendChild(makeButton("◀", "ArrowLeft", "dm-dir", "dm-lf"));
    left.appendChild(makeButton("▶", "ArrowRight", "dm-dir", "dm-rt"));
    root.appendChild(left);

    const right = el("div", null, null, "dm-right");
    right.appendChild(makeButton("A", "KeyZ", "dm-act", "dm-a"));
    right.appendChild(makeButton("B", "KeyX", "dm-act dm-b-btn", "dm-b"));
    root.appendChild(right);

    document.body.appendChild(root);

    root.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
    root.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
    root.addEventListener("contextmenu", (e) => e.preventDefault());

    // レイアウト判定（下置き / オーバーレイ）
    const frameEl = document.getElementById("frame");
    const MIN_ZONE = 190;

    function layout() {
      const h = window.innerHeight;
      const fh = frameEl ? frameEl.getBoundingClientRect().height : h * 0.6;
      const topPad = Math.max(8, h * 0.01);
      const potential = h - fh - topPad;
      const bottomMode = potential >= MIN_ZONE;
      document.body.classList.toggle("dm-bottom", bottomMode);
      root.classList.toggle("dm-bottom", bottomMode);
      root.classList.toggle("dm-overlay", !bottomMode);
      if (bottomMode) {
        const f = frameEl.getBoundingClientRect();
        const zoneH = h - f.bottom;
        const w = window.innerWidth;
        const widthBound = (w - 44) / 5.6;
        const heightBound = (zoneH - 30) / 2.9;
        const B = Math.round(Math.min(104, Math.max(42, Math.min(widthBound, heightBound))));
        root.style.setProperty("--dm-b", B + "px");
      } else {
        root.style.removeProperty("--dm-b");
      }
    }

    layout();
    setTimeout(layout, 100);
    window.addEventListener("resize", layout);
    window.addEventListener("orientationchange", layout);

    // 画面サイズ変化の保険ポーリング
    let lastSig = "";
    setInterval(() => {
      const fb = frameEl ? Math.round(frameEl.getBoundingClientRect().bottom) : 0;
      const sig = window.innerWidth + "x" + window.innerHeight + "@" + fb;
      if (sig !== lastSig) {
        layout();
        lastSig = sig;
      }
    }, 300);
  }

  if (document.body) {
    build();
  } else {
    document.addEventListener("DOMContentLoaded", build);
  }
})();
