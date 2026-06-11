// No.129 バケレオン — 何にでも化けるカメレオン。半分だけ別の色（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 129,
  id: "bakereon",
  name: "バケレオン",
  category: "へんげモンスター",
  desc: "はんぶんだけ べつのものに ばける くせが ある。どちらが ほんものの いろか だれも しらない。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 65, atk: 70, def: 58, spd: 77 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ベロムチ",     type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "だましうち",   type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "いろぬすみ",   type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ばけタックル", type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#5ecf55",
  palette: {
    "o": "#241c2e",  // アウトライン（暗紫）
    "g": "#5ecf55",  // みどりはんぶん
    "e": "#3f9c3a",  // みどりの影
    "p": "#a05ad8",  // むらさきはんぶん
    "q": "#7038a8",  // むらさきの影
    "l": "#c0f098",  // ハイライト
    "w": "#ffffff",  // 白目
    "d": "#1a3a1a"   // くちの暗線
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............olgo...............",
    ".............ogpo...............",
    "..........ooooggppoooo..........",
    ".........ogggggggppppppqo.......",
    "........olgggggggppppppqo.......",
    "........ogwwwgggppwwwppqo.......",
    "........ogwowgggppwowppqo.......",
    "........ogwwwgggppwwwppqo.......",
    "........ogggggggpppppppqo.......",
    "........odgooooooooooppqo.......",
    ".........odggggggpppppqqo.......",
    ".........oggggggppppppqo........",
    "........olggggggppppppqqo.......",
    "........olggggggppppppqqo..oo...",
    "........olggggggppppppqooppqo...",
    "........olggggggppppppqoopqpo...",
    "........oeggggggpppppqqooppqo...",
    ".........odggggggppppqqooooo....",
    ".........odgggggpppppqqo........",
    "........oogggo...oppqoo.........",
    "........oggo......oppqo.........",
    "........oggo......oppqo.........",
    ".......odggo.....odppqo.........",
    "........oooo......oooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............opgo...............",
    ".............opgo...............",
    "..........ooooppggoooo..........",
    ".........opppppppggggggeo.......",
    "........oqpppppppggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........oqppppppgggggggeo.......",
    ".........oqppppppggggggeo.......",
    ".........oqpppppggggggeo........",
    "........oqppppppgggggggeo.......",
    "...oo...oqppppppgggggggeo.......",
    "..oggeo.oqppppppgggggggeo.......",
    "..ogdgo.oqppppppgggggggeo.......",
    "..oggeo.oqppppppggggggeeo.......",
    "...ooo...oqpppppggggggeeo.......",
    ".........oqppppgggggeeo.........",
    "........ooppqo...oggeoo.........",
    "........oppo......oggo..........",
    "........oppo......oggo..........",
    ".......oqppqo....odggeo.........",
    "........oooo......oooo..........",
    "................................"
  ]
});
