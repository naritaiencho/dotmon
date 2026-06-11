// No.054 デンウナギン — 高圧電流の大ウナギ。体に電圧メーター模様（でんき/みず・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 54,
  id: "den_unagin",
  name: "デンウナギン",
  category: "こうあつモンスター",
  desc: "おこると むなもとの メーターが ふりきれて ものすごい いなずまが ほとばしる。ぬまの ぬしと よばれる。",
  stage: 2,
  types: ["electric", "water"],
  stats: { hp: 60, atk: 75, def: 45, spd: 95 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ハイボルテール", type: "electric", power: 60, acc: 100, effect: "none" },
    { name: "うずしおまき",   type: "water",    power: 55, acc: 95,  effect: "spd_down" },
    { name: "じゅうでん",     type: "electric", power: 0,  acc: 100, effect: "atk_up" },
    { name: "メガボルト",     type: "electric", power: 80, acc: 80,  effect: "paralyze" }
  ],
  themeColor: "#d4dc24",
  palette: {
    "o": "#2a2e06",  // アウトライン
    "g": "#d4dc24",  // メインの黄緑
    "d": "#9aa410",  // 影
    "l": "#f4fc7c",  // ハイライト
    "c": "#f8f4c8",  // おなか
    "w": "#ffffff",  // 白目・キバ
    "b": "#48a0e0",  // みずのヒレ
    "e": "#7ae8ff",  // スパーク
    "r": "#e84040"   // メーターのはり
  },
  front: [
    "................................",
    "......e.................e.......",
    ".....ee................ee.......",
    "..........ooooooo...............",
    "........olggggggggo.............",
    ".......olggggggggggo............",
    "......olgoogggooggggo...........",
    "......oggowgggowgggdo...........",
    "......oggowgggowgggdo...........",
    "......oggggggggggggdo...........",
    "......ogoooooooooggdo...........",
    "........ocwccccwcdo.............",
    ".........ogccccccgdo............",
    ".........ogccccccgdo............",
    ".........ogcoooccgdo....e.......",
    ".........ogoccrocgdo...obbo.....",
    ".........ogocrcocgdo..obbbbo....",
    ".........ogcoooccgdo..obbgo.....",
    ".........ogccccccgdo...oggo.....",
    "........ogccccccgdo....oggdo....",
    ".......ogccccccgdo.....oggdo....",
    "......ogccccgddo......oggdo.....",
    ".....oggccggddo.......oggdo.....",
    "....oggggggddo.......oggddo.....",
    "....oggggggggoooooooooggggoo....",
    "...olggggggggggggggggggggggddo..",
    "...olggggggggggggggggggggggddo..",
    "...ogggggggggggggggggggggggddo..",
    "...ogdddddddddddddddddddddddo...",
    "....oooooooooooooooooooooooo....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "......e.................e.......",
    ".....ee................ee.......",
    "..........ooooooo...............",
    "........olggggggggo.............",
    ".......olggggggggggo............",
    "......olggggggggggddo...........",
    "......olggggggggggddo...........",
    "......olggggggggggddo...........",
    "......ogggggggggggddo...........",
    "......ogggggggggggddo...........",
    "........ogggggggddo.............",
    ".........ogggbbggddo............",
    ".........ogggbbggddo............",
    ".........ogggbbggddo....e.......",
    ".........ogggbbggddo...obbo.....",
    ".........ogggbbggddo..obbbbo....",
    ".........ogggbbggddo..obbgo.....",
    ".........ogggbbggddo...oggo.....",
    "........ogggbbggddo....oggdo....",
    ".......ogggbbggddo.....oggdo....",
    "......oggbbggddo......oggdo.....",
    ".....oggbbggddo.......oggdo.....",
    "....oggggggddo.......oggddo.....",
    "....oggggggggoooooooooggggoo....",
    "...olggggggggggggggggggggggddo..",
    "...olggggggggggggggggggggggddo..",
    "...ogggggggggggggggggggggggddo..",
    "...ogdddddddddddddddddddddddo...",
    "....oooooooooooooooooooooooo....",
    "................................",
    "................................"
  ]
});
