// ドット絵スプライト構築（テキストグリッド → Canvas）
const Sprites = (() => {
  function frameToCanvas(rows, palette) {
    const h = rows.length;
    const w = rows[0].length;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === ".") continue;
        const col = palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
    return cv;
  }

  function flipped(cv) {
    const out = document.createElement("canvas");
    out.width = cv.width;
    out.height = cv.height;
    const ctx = out.getContext("2d");
    ctx.translate(cv.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(cv, 0, 0);
    return out;
  }

  // 単色シルエット（図鑑の「みつけた（未捕獲）」表示用）
  function silhouette(rows, color) {
    const h = rows.length;
    const w = rows[0].length;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = color || "#283040";
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (rows[y][x] !== ".") ctx.fillRect(x, y, 1, 1);
      }
    }
    return cv;
  }

  // モンスター定義からスプライト一式を構築（遅延キャッシュ）
  const cache = new Map();
  function mon(def) {
    let s = cache.get(def.no);
    if (!s) {
      s = {
        front: frameToCanvas(def.front, def.palette),
        back: frameToCanvas(def.back, def.palette),
        sil: silhouette(def.front),
      };
      cache.set(def.no, s);
    }
    return s;
  }

  return { build: mon, frameToCanvas, flipped, silhouette };
})();
