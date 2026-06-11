// No.141 コケゴロー — 苔むした岩の生物。年に一度しか動かない（くさ/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 141,
  id: "kokegoroo",
  name: "コケゴロー",
  category: "こけいわモンスター",
  desc: "いわに こけが はえて いのちが やどった。いちねんに いちど だけ うごき すこしだけ ひなたに すすむ。",
  stage: 0,
  types: ["grass", "rock"],
  stats: { hp: 90, atk: 60, def: 110, spd: 22 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "コケシュート",   type: "grass",  power: 55, acc: 95,  effect: "none" },
    { name: "がんせきプレス", type: "rock",   power: 65, acc: 85,  effect: "none" },
    { name: "いわごもり",     type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ねんいちパンチ", type: "normal", power: 90, acc: 70,  effect: "none" }
  ],
  themeColor: "#7aa83c",
  palette: {
    "o": "#1c2814",  // アウトライン
    "g": "#7aa83c",  // こけの緑（テーマ色）
    "d": "#4f7a28",  // こけの影
    "l": "#a8cc6a",  // こけハイライト
    "r": "#8a8070",  // 岩
    "s": "#5c5548",  // 岩の影
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".............oo..oo.............",
    "............olgoogdo............",
    ".............ogoogo.............",
    "...............oo...............",
    "...............oo...............",
    "...........oooooooooo...........",
    ".........oogglgggggggoo.........",
    "........oglggggggggggddo........",
    ".......ogllggggggggggdddo.......",
    "......oglggggggggggggddddo......",
    ".....oggggggggggggggggddddo.....",
    ".....oggdrrgggdrrrgggdrrddo.....",
    ".....orrrrooorrrrrrooorrsso.....",
    ".....orrrrwworrrrrrwworrsso.....",
    ".....orrrrrrrrrrrrrrrrrssso.....",
    ".....orrrrrrrroooorrrrrssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrssssso.....",
    ".....orrrrrrrrrrrrrrrssssso.....",
    "......orrrrrrrrrrrrrrsssso......",
    ".......orrrrrrrrrrrrsssso.......",
    "........orrrrrrrrrrrssso........",
    ".........oooooooooooooo.........",
    "..........orro....orro..........",
    "..........oooo....oooo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".............oo..oo.............",
    "............olgoogdo............",
    ".............ogoogo.............",
    "...............oo...............",
    "...............oo...............",
    "...........oooooooooo...........",
    ".........oogglgggggggoo.........",
    "........oglggggggggggddo........",
    ".......ogllggggggggggdddo.......",
    "......oglggggggggggggddddo......",
    ".....oggggggggggggggggddddo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oggdrrgggdrrrgggdrrddo.....",
    ".....orrrrrrrrrrrrrrrrrssso.....",
    ".....orrggrrrrrrrgrrrrrssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrssssso.....",
    ".....orrrrrrrrrrrrrrrssssso.....",
    "......orrrrrrrrrrrrrrsssso......",
    ".......orrrrrrrrrrrrsssso.......",
    "........orrrrrrrrrrrssso........",
    ".........oooooooooooooo.........",
    "..........orro....orro..........",
    "..........oooo....oooo..........",
    "................................",
    "................................",
    "................................"
  ]
});
