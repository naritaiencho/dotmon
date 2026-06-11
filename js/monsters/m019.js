// No.019 オオパクサ — 巨大な食虫植物。ツタの腕、ギザギザの口（くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 19,
  id: "oopakusa",
  name: "オオパクサ",
  category: "しょくちゅうモンスター",
  desc: "ツタの うでで えものを つかまえて まるのみする。いちど くわえたら ぜったいに はなさない。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 75, atk: 98, def: 62, spd: 50 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "おおあぎと",   type: "grass",  power: 75, acc: 90,  effect: "none" },
    { name: "ツタしばり",   type: "grass",  power: 45, acc: 100, effect: "spd_down" },
    { name: "がぶりつき",   type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "しょうかえき", type: "grass",  power: 0,  acc: 100, effect: "def_down" }
  ],
  themeColor: "#6cc83c",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#6cc83c",  // メインの黄緑（テーマ色）
    "d": "#4a9a28",  // 影の緑
    "l": "#aae87a",  // ハイライト
    "r": "#e85a78",  // くちの中
    "m": "#a03050",  // くちの奥
    "w": "#ffffff"   // 白目・きば
  },
  front: [
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    ".........ollggggggggddo.........",
    "........ollggggggggggddo........",
    ".......olgooggggggooggddo.......",
    ".......olgowggggggowggddo.......",
    ".......oggowggggggowggddo.......",
    "......oggggggggggggggddddo......",
    ".....oooooooooooooooooooooo.....",
    ".....owwrrwwrrwwrrwwrrwwrmo.....",
    ".....owrrrwrrrwrrrwrrrwrrmo.....",
    ".....orrrrrrrrrrrrrrrrrmmmo.....",
    ".....omrrrrrrrrrrrrrrrmmmmo.....",
    ".....orrwrrrwrrrwrrrwrrrmmo.....",
    ".....oooooooooooooooooooooo.....",
    "...oggooggggggggggggggddooggo...",
    "..oggo...oggggggggggddo...oggo..",
    "..oggo.....oooooooooo.....oggo..",
    ".oggggo.......ogdo.......oggggo.",
    ".oggggo.......ogdo.......oggggo.",
    "..oooo........ogdo........oooo..",
    "..............ogdo..............",
    "..............ogdo..............",
    "..............ogdo..............",
    "...........oggggggddo...........",
    ".........ogggo....ogggo.........",
    "........olgggo....ogggdo........",
    "........oooooo....oooooo........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    ".........ollggggggggddo.........",
    "........ollggggggggggddo........",
    ".......ollggggggggggggddo.......",
    ".......ollggggggggggggddo.......",
    ".......olgggggggggggggddo.......",
    "......oggggggggggggggddddo......",
    ".....ollgggggggddggggggggdo.....",
    ".....ollgggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....oooooooooooooooooooooo.....",
    "...oggooggggggggggggggddooggo...",
    "..oggo...oggggggggggddo...oggo..",
    "..oggo.....oooooooooo.....oggo..",
    ".oggggo.......ogdo.......oggggo.",
    ".oggggo.......ogdo.......oggggo.",
    "..oooo........ogdo........oooo..",
    "..............ogdo..............",
    "..............ogdo..............",
    "..............ogdo..............",
    "...........oggggggddo...........",
    ".........ogggo....ogggo.........",
    "........olgggo....ogggdo........",
    "........oooooo....oooooo........",
    "................................",
    "................................"
  ]
});
