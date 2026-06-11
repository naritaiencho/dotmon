// No.056 ゴロモコン — 雷雲のような巨大ウールのひつじ。角が避雷針（でんき・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 56,
  id: "goromokon",
  name: "ゴロモコン",
  category: "らいうんモンスター",
  desc: "ライウンの ような ウールが まいばん ふくらむ。ツノは ひらいしんに なっていて かみなりを ぜんぶ すいこむ。",
  stage: 2,
  types: ["electric"],
  stats: { hp: 90, atk: 65, def: 85, spd: 40 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "らいうんウール",   type: "electric", power: 65, acc: 95,  effect: "none" },
    { name: "ひらいしんツノ",   type: "electric", power: 70, acc: 90,  effect: "paralyze" },
    { name: "もこもこかべ",     type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "のしのしアタック", type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#e8be32",
  palette: {
    "o": "#322606",  // アウトライン
    "y": "#e8be32",  // ウールの黄
    "d": "#b88e14",  // ウールの影
    "h": "#f8e88c",  // ハイライト
    "c": "#f0e0bc",  // かお
    "k": "#7a5022",  // みみ・あし
    "s": "#c8ccd4",  // ひらいしんのツノ
    "m": "#8e939c",  // ツノの影
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "........e...............e.......",
    ".........oo..........oo.........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "......ooossoooooooooossooo......",
    ".....ohyyooyyyyyyyyyyooyydo.....",
    "....ohhyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyooooooooooyyyyddo....",
    "..ooohyyyyyocooccoocoyyyyddooo..",
    ".okkohyyyyyocowccowcoyyyyddokko.",
    "..ooohyyyyyocowccowcoyyyyddooo..",
    "....ohyyyyyocccoocccoyyyyddo....",
    "....ohyyyyyoccoccoccoyyyyddo....",
    "....ohyyyyyooooooooooyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyddddo....",
    ".....oyyyyyyyyyyyyyyyyddddo.....",
    "......oyyyyyyyyyyyyyyddddo......",
    ".......oyyyyyyyyyyyyddddo.......",
    "........oooooooooooooooo........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........oooo......oooo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "........e...............e.......",
    ".........oo..........oo.........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "......ooossoooooooooossooo......",
    ".....ohyyooyyyyyyyyyyooyydo.....",
    "....ohhyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "..ooohyyyyyyyyyyyyyyyyyyyddooo..",
    ".okkohyyyyyyyyyyyyyyyyyyyddokko.",
    "..ooohyyyyyyyyyyyyyyyyyyyddooo..",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyoooyyyyyyyddo....",
    "....ohyyyyyyyyohhyoyyyyyyddo....",
    "....ohyyyyyyyyohyyoyyyddddo.....",
    ".....oyyyyyyyyyoooyyyyddddo.....",
    "......oyyyyyyyyyyyyyyddddo......",
    ".......oyyyyyyyyyyyyddddo.......",
    "........oooooooooooooooo........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........oooo......oooo.........",
    "................................",
    "................................"
  ]
});
