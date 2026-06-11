// No.057 カラクリコ — ゼンマイ仕掛けの小さなからくり人形（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 57,
  id: "karakuriko",
  name: "カラクリコ",
  category: "ゼンマイモンスター",
  desc: "むかしの しょくにんが つくった からくり にんぎょう。せなかの ゼンマイを まくと うれしそうに おどりだす。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 45, atk: 50, def: 60, spd: 40 },
  catchRate: 200,
  evolvesTo: { id: "karakuroido", level: 18 },
  moves: [
    { name: "ゼンマイパンチ", type: "normal",   power: 45, acc: 100, effect: "none" },
    { name: "スパークねじ",   type: "electric", power: 40, acc: 100, effect: "paralyze" },
    { name: "ねじまき",       type: "normal",   power: 0,  acc: 100, effect: "atk_up" },
    { name: "ほうでんギア",   type: "electric", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#cc8028",
  palette: {
    "o": "#2e1c08",  // アウトライン
    "b": "#cc8028",  // どうの からだ
    "d": "#95551c",  // からだの影
    "h": "#ecb060",  // ハイライト
    "f": "#f8dcb0",  // かお
    "k": "#54381a",  // かみ
    "s": "#c8ccd4",  // ゼンマイのぎん
    "m": "#8e939c",  // ぎんの影
    "p": "#f08090",  // ほっぺ・おび
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...................e............",
    "................................",
    "............oo..oo..............",
    "............osssso..............",
    ".............osso...............",
    ".............ommo...............",
    "..........oooooooooo............",
    ".........okkkkkkkkkko...........",
    "........okkkkkkkkkkkko..........",
    "........okkfkffkffkfko..........",
    "....e...okffowffowffko..........",
    "........okffowffowffko..........",
    "........okppffooffppko..........",
    "........okffffffffffko..........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........ohbbbbbbbbdo...........",
    "......obohbbboooobbbdobo........",
    "......obohbbosoomobbdobo....e...",
    "......ooohbbosoomobbdooo........",
    "........ohbbboooobbbdo..........",
    "........oppppppppppppo..........",
    ".......ohbbbbbbbbbbbbdo.........",
    ".......oooooooooooooooo.........",
    "..........oddo..oddo............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...................e............",
    "................................",
    "............oo..oo..............",
    "............osssso..............",
    ".............osso...............",
    ".............ommo...............",
    "..........oooooooooo............",
    ".........okkkkkkkkkko...........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "....e...okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........ohbbbbbbbbdo...........",
    "......obohbboooooobbdobo........",
    "......obohbbomssmobbdobo....e...",
    "......ooohbbomssmobbdooo........",
    "........ohbboooooobbdo..........",
    "........oppppoppoppppo..........",
    ".......ohbbbbbbbbbbbbdo.........",
    ".......oooooooooooooooo.........",
    "..........oddo..oddo............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ]
});
