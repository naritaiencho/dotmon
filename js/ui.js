// UI描画ユーティリティ + メッセージシステム
const UI = (() => {
  function T(ctx, text, x, y, size, color, align) {
    ctx.font = `bold ${size}px "MS Gothic", "ＭＳ ゴシック", monospace`;
    ctx.textAlign = align || "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#1a1a26";
    ctx.fillText(text, x + 1, y + 1);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.textAlign = "left";
  }

  // 影なしテキスト（暗背景・小サイズ用）
  function TP(ctx, text, x, y, size, color, align) {
    ctx.font = `bold ${size}px "MS Gothic", "ＭＳ ゴシック", monospace`;
    ctx.textAlign = align || "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.textAlign = "left";
  }

  // クラシックなメッセージ窓（白地・二重枠）
  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = "#f8f8f0";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#30303c";
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5);
    ctx.strokeStyle = "#8890a0";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 6.5, y + 6.5, w - 13, h - 13);
  }

  // 暗色パネル（図鑑・タイトル用）
  function darkPanel(ctx, x, y, w, h) {
    ctx.fillStyle = "rgba(16,20,34,0.92)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#5868a0";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  }

  function hpBar(ctx, x, y, w, h, ratio) {
    ratio = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "#30303c";
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = "#585860";
    ctx.fillRect(x, y, w, h);
    const col = ratio > 0.5 ? "#58c858" : ratio > 0.2 ? "#f0c030" : "#e84838";
    ctx.fillStyle = col;
    ctx.fillRect(x, y, Math.round(w * ratio), h);
  }

  function expBar(ctx, x, y, w, ratio) {
    ratio = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "#585860";
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = "#48a8e8";
    ctx.fillRect(x, y, Math.round(w * ratio), 3);
  }

  function typeBadge(ctx, type, x, y, small) {
    const w = small ? 52 : 64;
    const h = small ? 13 : 16;
    ctx.fillStyle = TYPES.colors[type] || "#888";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#1a1a26";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    TP(ctx, TYPES.names[type] || type, x + w / 2, y + (small ? 2 : 3), small ? 10 : 11, "#fff", "center");
  }

  // 拡大スプライト描画（ニアレストネイバー）
  function sprite(ctx, cv, x, y, scale) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cv, x, y, cv.width * scale, cv.height * scale);
  }

  return { T, TP, panel, darkPanel, hpBar, expBar, typeBadge, sprite };
})();

// タイプライター式メッセージキュー
const Msg = (() => {
  let queue = [];      // 表示待ちテキスト
  let current = null;  // 表示中テキスト
  let chars = 0;       // 表示済み文字数
  let t = 0;
  let waitA = false;   // ▼でA待ち

  function push(text) {
    queue.push(text);
  }

  function clear() {
    queue = [];
    current = null;
    chars = 0;
    waitA = false;
  }

  function update() {
    t++;
    if (!current) {
      if (queue.length) {
        current = queue.shift();
        chars = 0;
        waitA = false;
      }
      return;
    }
    if (chars < current.length) {
      chars += 2; // 1フレーム2文字
      if (Input.pressed("a")) chars = current.length; // スキップ
      if (chars >= current.length) {
        chars = current.length;
        waitA = true;
      }
    } else if (waitA) {
      if (Input.pressed("a") || Input.pressed("b")) {
        AudioSys.sfx("cursor");
        current = null;
        waitA = false;
      }
    }
  }

  // 自動送り版update（A待ちせず一定時間で次へ。バトル演出用）
  let autoWait = 0;
  function updateAuto(holdFrames) {
    t++;
    if (!current) {
      if (queue.length) {
        current = queue.shift();
        chars = 0;
        autoWait = 0;
      }
      return;
    }
    if (chars < current.length) {
      chars += 2;
    } else {
      autoWait++;
      if (autoWait >= (holdFrames || 26)) {
        current = null;
      }
    }
  }

  function draw(ctx, x, y, w, h) {
    UI.panel(ctx, x, y, w, h);
    if (!current) return;
    const shown = current.slice(0, chars);
    // 2行折り返し
    const perLine = Math.floor((w - 36) / 16);
    UI.TP(ctx, shown.slice(0, perLine), x + 18, y + 14, 16, "#1a1a26");
    if (shown.length > perLine) {
      UI.TP(ctx, shown.slice(perLine, perLine * 2), x + 18, y + 38, 16, "#1a1a26");
    }
    if (waitA && (t % 40) < 25) {
      UI.TP(ctx, "▼", x + w - 26, y + h - 22, 14, "#e04038");
    }
  }

  return {
    push, clear, update, updateAuto, draw,
    get busy() { return !!current || queue.length > 0; },
  };
})();
