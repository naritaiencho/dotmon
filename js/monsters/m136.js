// No.136 マグネグモ — 浮いた岩の足場に君臨する巨大磁場蜘蛛（でんき/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 136,
  id: "magunegumo",
  name: "マグネグモ",
  category: "じばモンスター",
  desc: "うかせた いわの あしばの うえに すわり うごかない。じばが みだれた ひは そらに いなずまが はしる。",
  stage: 3,
  types: ["electric", "rock"],
  stats: { hp: 78, atk: 85, def: 95, spd: 70 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "マグネストーム", type: "electric", power: 75, acc: 90,  effect: "none" },
    { name: "いわなだれ",     type: "rock",     power: 65, acc: 90,  effect: "none" },
    { name: "じばのオリ",     type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "おおきば",       type: "normal",   power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#d83a2a",
  palette: {
    "o": "#2a161a",  // アウトライン
    "r": "#d83a2a",  // メインの赤（磁石）
    "s": "#9c2418",  // 赤の影
    "h": "#ff7a5a",  // 赤ハイライト
    "m": "#c8d0da",  // 銀（磁石の先）
    "t": "#7d8794",  // 銀の影
    "w": "#ffffff",  // 白目・きば
    "y": "#ffd84a",  // 火花・ひとみ
    "g": "#8d8478",  // 岩の足場
    "d": "#5c554c"   // 岩の影
  },
  front: [
    "................................",
    ".........o............o.........",
    ".........oooooooooooooo.........",
    ".......oorrrrrrrrrrrrrroo.......",
    "......orhhrrrrrrrrrrrrssso......",
    "......orroooorrrrrroooosso......",
    "......orrwwwwrrrrrrwwwwsso......",
    "......orrwyywrrrrrrwyywsso......",
    "......orrowworrrrrrowwosso......",
    "......orrrrrrrrrrrrrrrssso......",
    "......orrrroooooooooorrsso......",
    "......orrrso.w....w.orrsso......",
    ".....oorrrso........orrsoo......",
    "....o.orrrso...yy...orrso.o.....",
    "...o..orrrso........orrso..o....",
    "..o...oooooo........oooooo...o..",
    ".o....owmtto........ommtto....o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto...yy...ommttoo...o.",
    ".o...oooooooo......oooooooo...o.",
    ".o...o..y..............y..o...o.",
    ".o...o....................o...o.",
    ".oooooooooooo......oooooooooooo.",
    ".ogggggggggdo......ogggggggggdo.",
    ".oggogggggddo......oggggodggddo.",
    ".oggggggddddo..yy..ogggggdddddo.",
    ".oggggggddddo......oggggggddddo.",
    ".oooooooooooo......oooooooooooo.",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".........o............o.........",
    ".........oooooooooooooo.........",
    ".......oorrrrrrrrrrrrrroo.......",
    "......orhhrrrrrrrrrrrrssso......",
    "......orrrrrrrryyrrrrrrsso......",
    "......orrrrrrryyrrrrrrssso......",
    "......orrrrrrrryyrrrrrrsso......",
    "......orrrrrrrryrrrrrrssso......",
    "......orrrrrrrrrrrrrrrssso......",
    "......orrrroooooooooorrsso......",
    "......orrrso........orrsso......",
    ".....oorrrso........orrsoo......",
    "....o.orrrso...yy...orrso.o.....",
    "...o..orrrso........orrso..o....",
    "..o...oooooo........oooooo...o..",
    ".o....owmtto........ommtto....o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto...yy...ommttoo...o.",
    ".o...oooooooo......oooooooo...o.",
    ".o...o..y..............y..o...o.",
    ".o...o....................o...o.",
    ".oooooooooooo......oooooooooooo.",
    ".ogggggggggdo......ogggggggggdo.",
    ".oggogggggddo......oggggodggddo.",
    ".oggggggddddo..yy..ogggggdddddo.",
    ".oggggggddddo......oggggggddddo.",
    ".oooooooooooo......oooooooooooo.",
    "................................",
    "................................",
    "................................"
  ]
});
