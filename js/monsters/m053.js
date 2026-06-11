// No.053 ビリウナ — ちいさな電気ウナギ。ニョロニョロ（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 53,
  id: "biriuna",
  name: "ビリウナ",
  category: "でんきうおモンスター",
  desc: "ぬまの あさせを ニョロニョロ およぐ。しっぽの さきから よわい でんきを だして なかまを よぶ。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 40, atk: 52, def: 30, spd: 75 },
  catchRate: 230,
  evolvesTo: { id: "den_unagin", level: 16 },
  moves: [
    { name: "ビリビリしっぽ", type: "electric", power: 40, acc: 100, effect: "none" },
    { name: "かみつき",       type: "normal",   power: 40, acc: 100, effect: "none" },
    { name: "ぬめぬめ",       type: "normal",   power: 0,  acc: 100, effect: "spd_up" },
    { name: "ほうでん",       type: "electric", power: 55, acc: 90,  effect: "paralyze" }
  ],
  themeColor: "#d8e028",
  palette: {
    "o": "#262a06",  // アウトライン
    "g": "#d8e028",  // メインの黄緑
    "d": "#a0aa10",  // 影
    "l": "#f0f878",  // ハイライト
    "c": "#f8f4c8",  // おなか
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
    "......e..............e..........",
    ".....ee....oooooo......ee.......",
    "..........oggggggo..............",
    ".........olggggggggo............",
    "........olgowgggowggdo..........",
    "........olgowgggowggdo..........",
    "........ogggggggggggdo..........",
    "........oggoccccoggddo..........",
    ".........oggccccggddo...........",
    "..........oggccccggdo...........",
    "...........ogccccgdo............",
    "............ogccccgdo...........",
    ".............ogccccgdo..........",
    ".............ogccccgdo.....e....",
    "............ogccccgdo...oo.e....",
    "...........ogccccgdo...ogdo.....",
    "..........ogccccgdo...ogdo......",
    "..........ogccccgdo..ogdo.......",
    ".........ogccccgdo...ogdo.......",
    "........ooggggggggggggggoo......",
    ".......oggggggggggggggggggdo....",
    ".......ogdgggggggggggggggddo....",
    "........ogggggggggggggggddo.....",
    ".........ooooooooooooooo........",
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
    "......e..............e..........",
    ".....ee....oooooo......ee.......",
    "..........oggggggo..............",
    ".........olggggggggo............",
    "........olggggggggggdo..........",
    "........olggggggggggdo..........",
    "........oggggggggggddo..........",
    "........oggggggggggddo..........",
    ".........oggggggggddo...........",
    "..........oggggggggdo...........",
    "...........ogggggddo............",
    "............ogggggddo...........",
    ".............ogggggddo..........",
    ".............ogggggddo.....e....",
    "............ogggggddo...oo.e....",
    "...........ogggggddo...ogdo.....",
    "..........ogggggddo...ogdo......",
    "..........ogggggddo..ogdo.......",
    ".........ogggggddo...ogdo.......",
    "........ooggggggggggggggoo......",
    ".......oggggggggggggggggggdo....",
    ".......ogdgggggggggggggggddo....",
    "........ogggggggggggggggddo.....",
    ".........ooooooooooooooo........",
    "................................"
  ]
});
