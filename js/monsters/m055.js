// No.055 モコビリ — 静電気をためたモコモコひつじ（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 55,
  id: "mokobiri",
  name: "モコビリ",
  category: "せいでんきモンスター",
  desc: "ウールに せいでんきが たっぷり たまっている。なでようと すると パチッと はぜるので きを つけよう。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 60, atk: 40, def: 55, spd: 35 },
  catchRate: 220,
  evolvesTo: { id: "goromokon", level: 17 },
  moves: [
    { name: "せいでんき",       type: "electric", power: 40, acc: 100, effect: "paralyze" },
    { name: "もこもこタックル", type: "normal",   power: 45, acc: 95,  effect: "none" },
    { name: "もこガード",       type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "パチパチウール",   type: "electric", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#f0cc40",
  palette: {
    "o": "#3a2c08",  // アウトライン
    "y": "#f0cc40",  // ウールの黄
    "d": "#c89c20",  // ウールの影
    "h": "#fcf0a8",  // ハイライト
    "c": "#f8e8c8",  // かお
    "k": "#8a5a28",  // みみ・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "....e......................e....",
    "............oooo................",
    ".........oooyhhyooo.............",
    ".......ohhyyyyyyyyydo...e.......",
    "......ohyyyyyyyyyyyydo..........",
    ".....ohyyyyyyyyyyyyyydo.........",
    "...ooohyyooooooooooyydooo.......",
    "..okkohyyoccccccccoyydokko......",
    "...ooohyyocowccowcoyydooo.......",
    ".....ohyyocowccowcoyydo.........",
    "..e..ohyyoppcoocppoyydo.........",
    ".....ohyyooooooooooyydo.........",
    ".....ohyyyyyyyyyyyyyydo.oo......",
    ".....ohyyyyyyyyyyyydddooyo......",
    "......oyyyyyyyyyyyyddo..oo......",
    ".......oyyyyyyyyyyddo...........",
    "........oooooooooooo............",
    "..........okko..okko............",
    "..........okko..okko............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "....e......................e....",
    "............oooo................",
    ".........oooyhhyooo.............",
    ".......ohhyyyyyyyyydo...e.......",
    "......ohyyyyyyyyyyyydo..........",
    ".....ohyyyyyyyyyyyyyydo.........",
    "...ooohyyyyyyyyyyyyyydooo.......",
    "..okkohyyyyyyyyyyyyyydokko......",
    "...ooohyyyyyyyyyyyyyydooo.......",
    ".....ohyyyyyyyyyyyyyydo.........",
    "..e..ohyyyyyyyyyyyyyydo.........",
    ".....ohyyyyyyooooyyyydo.........",
    ".....ohyyyyyohhyoyyyydo.........",
    ".....ohyyyyyyoooyyydddo.........",
    "......oyyyyyyyyyyyyddo..........",
    ".......oyyyyyyyyyyddo...........",
    "........oooooooooooo............",
    "..........okko..okko............",
    "..........okko..okko............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ]
});
