// キーボード入力管理（タッチはtouch.jsがsetVirtual経由で注入）
const Input = (() => {
  const down = {};
  const pressedNow = {};

  window.addEventListener("keydown", (e) => {
    if (!down[e.code]) pressedNow[e.code] = true;
    down[e.code] = true;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
  });
  window.addEventListener("keyup", (e) => {
    down[e.code] = false;
  });

  // 論理ボタン → 物理キー（複数割当）
  const MAP = {
    up: ["ArrowUp", "KeyW"],
    down: ["ArrowDown", "KeyS"],
    left: ["ArrowLeft", "KeyA"],
    right: ["ArrowRight", "KeyD"],
    a: ["KeyZ", "Enter", "Space"],
    b: ["KeyX", "Escape"],
  };

  function anyDown(codes) { return codes.some((c) => !!down[c]); }
  function anyPressed(codes) { return codes.some((c) => !!pressedNow[c]); }

  function setVirtual(code, isDown) {
    if (isDown) {
      if (!down[code]) pressedNow[code] = true;
      down[code] = true;
    } else {
      down[code] = false;
    }
  }

  return {
    held: (name) => anyDown(MAP[name] || [name]),
    pressed: (name) => anyPressed(MAP[name] || [name]),
    setVirtual,
    endFrame: () => { for (const k of Object.keys(pressedNow)) delete pressedNow[k]; },
  };
})();
