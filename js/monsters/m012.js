// No.012 サボテラス — 巨大柱サボテン。花の冠、ガンマンのような風格（くさ・最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 12,
  id: "saboterasu",
  name: "サボテラス",
  category: "さばくおうモンスター",
  desc: "さばくの ぬしと よばれる おおサボテン。トゲを うちだす はやさは だれにも まけない。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 85, atk: 100, def: 85, spd: 70 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "はやうちトゲ",     type: "grass",  power: 55, acc: 100, effect: "none" },
    { name: "ガトリングソーン", type: "grass",  power: 85, acc: 80,  effect: "none" },
    { name: "さばくのまい",     type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "パワフルアーム",   type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3ecb72",
  palette: {
    "o": "#14301c",  // アウトライン（暗緑）
    "g": "#3ecb72",  // メインの緑（テーマ色）
    "d": "#2a9e54",  // 影の緑
    "l": "#8ce8a8",  // ハイライト
    "k": "#1e5c34",  // サボテンのすじ
    "p": "#f4a0c0",  // 花の冠ピンク
    "y": "#ffd866",  // 花のしん
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "..........oooooooooooo..........",
    "..........opypppyppypo..........",
    "..........opppyppypppo..........",
    "..........oooooooooooo..........",
    "...ooooo...olggggggdo...ooooo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...ogooggoogo...oggdo...",
    "...olggo...ogowggowgo...oggdo...",
    "...olggo...ogggggggdo...oggdo...",
    "...olggo...oggoooogdo...oggdo...",
    "...olggo...ogggggggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...oggggggggggggggggggdddddddo..",
    "...oggggggggggggggggggdddddddo..",
    "...ooooooooogkggkggdooooooooo...",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "...........oggggggddo...........",
    "...........oooooooooo...........",
    "..........oggo....oggo..........",
    "..........oooo....oooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..........oooooooooooo..........",
    "..........oppppppppppo..........",
    "..........oppppppppppo..........",
    "..........oooooooooooo..........",
    "...ooooo...olggggggdo...ooooo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...oggggggggggggggggggdddddddo..",
    "...oggggggggggggggggggdddddddo..",
    "...ooooooooogkggkggdooooooooo...",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "...........oggggggddo...........",
    "...........oooooooooo...........",
    "..........oggo....oggo..........",
    "..........oooo....oooo..........",
    "................................"
  ]
});
