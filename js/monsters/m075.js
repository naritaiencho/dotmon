// No.075 パタコウ — 洞窟の子コウモリ。岩からさかさまにぶら下がる（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 75,
  id: "patakou",
  name: "パタコウ",
  category: "さかさまモンスター",
  desc: "どうくつの てんじょうに さかさまに ぶらさがる。ねている ときも みみだけは ぴくぴく うごく。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 40, atk: 45, def: 35, spd: 70 },
  catchRate: 220,
  evolvesTo: { id: "yorubatto", level: 15 },
  moves: [
    { name: "ちょいかみ",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "キキーなき",   type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "つばさうち",   type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "さかさダイブ", type: "normal", power: 55, acc: 85,  effect: "none" }
  ],
  themeColor: "#8858c0",
  palette: {
    "o": "#241038",  // アウトライン（暗紫）
    "p": "#8858c0",  // メインの紫（テーマ色）
    "s": "#5c3890",  // 影
    "l": "#b48ae0",  // ハイライト
    "m": "#d8c4ee",  // みみのうち
    "r": "#7a7282",  // 岩のてんじょう
    "n": "#f088a8",  // はな
    "w": "#ffffff"   // 白目・きば
  },
  front: [
    "................................",
    ".........oooooooooooooo.........",
    ".........orrrrrrrrrrrso.........",
    ".........oooooooooooooo.........",
    ".............oo..oo.............",
    ".............oppppo.............",
    "............olppppso............",
    "............olppppso............",
    "...........olppppppso...........",
    "...........opopppposo...........",
    "..........olpoppppopso..........",
    "..........olpoppppopso..........",
    "..........olpoppppopso..........",
    "..........oooooooooooo..........",
    ".........olppppppppppso.........",
    "........olppppppppppppso........",
    "........olpppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppwwwppppwwwpso........",
    "........oppwowppppwowpso........",
    "........oppwwwppppwwwpso........",
    "........oppppppnnpppppso........",
    "........opppowoppowoppso........",
    "........oppppppppppppsso........",
    ".......oooppppppppppssooo.......",
    ".......omoopppppppppsoomo.......",
    ".......omo.oooooooooo.omo.......",
    ".......omo............omo.......",
    ".......oo..............oo.......",
    ".......o................o.......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".........oooooooooooooo.........",
    ".........orrrrrrrrrrrso.........",
    ".........oooooooooooooo.........",
    ".............oo..oo.............",
    ".............oppppo.............",
    "............olppppso............",
    "............olppppso............",
    "...........opppooppso...........",
    "...........opppooppso...........",
    "..........olppooppppso..........",
    "..........olppooppppso..........",
    "..........olppooppppso..........",
    "..........oooooooooooo..........",
    ".........olppppppppppso.........",
    "........olppppppppppppso........",
    "........olpppppppppppsso........",
    "........oppppppppppppsso........",
    "........opsppppppppsppso........",
    "........oppsppppppsppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    ".......oooppppppppppssooo.......",
    ".......osoopppppppppsooso.......",
    ".......oso.oooooooooo.oso.......",
    ".......oso............oso.......",
    ".......oo..............oo.......",
    ".......o................o.......",
    "................................",
    "................................"
  ]
});
