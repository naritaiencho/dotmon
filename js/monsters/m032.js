// No.032 オオザメガ — 巨大な暴れザメ。傷だらけの体、ギザギザの歯（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 32,
  id: "oozamega",
  name: "オオザメガ",
  category: "あばれザメモンスター",
  desc: "きずだらけの からだは あばれまわった あかし。ギザギザの キバは なんども はえかわり するどさを ます。",
  stage: 3,
  types: ["water"],
  stats: { hp: 80, atk: 116, def: 62, spd: 104 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "メガトンバイト", type: "normal", power: 80, acc: 85,  effect: "none" },
    { name: "うずしおキバ",   type: "water",  power: 75, acc: 90,  effect: "none" },
    { name: "あれくるう",     type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "なみくだき",     type: "water",  power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#2a6ac8",
  palette: {
    "o": "#0e2240",  // アウトライン（暗紺）
    "b": "#2a6ac8",  // メインの青（テーマ色）
    "d": "#1a4a98",  // 影の青
    "l": "#6aa8e8",  // ハイライト
    "c": "#dceeff",  // あごの白
    "w": "#ffffff",  // 歯・白目
    "r": "#e84848",  // 目の赤
    "s": "#a8d0f0"   // きずあと
  },
  front: [
    ".....................oo.........",
    "....................olbo........",
    "...................olbbo........",
    "..................olbbdo........",
    ".................olbbbdo........",
    "................olbbbbdo........",
    "...............olbbbbddo........",
    "........oooooooobbbbdddoooo.....",
    ".....ollbbbbbbbbbbbbbbbdddddo...",
    "...ollbbbbbbbbbbbbbbbbbbdddddo..",
    "..olbboooobbbbbbbboooobbbddddo..",
    "..obbbwwwwbbbbbbbbwwwwbbbddddo..",
    "..obbbwrrwbbbbbbbbwrrwbbbddddo..",
    "..obbsbbbbbbbbbbbbbbbbbsbddddo..",
    "..obbbsbbbbbbbbbbbbbbbsbbddddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbddddo..",
    "..obboooooooooooooooooooooobddo.",
    "..obbwwowwowwowwowwowwowwowbddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obbowwowwowwowwowwowwowwobddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obcccccccccccccccccccbbddddo..",
    "..obcccccccccccccccccccbbddddo..",
    "..obcccccccccccccccccccbbddddo..",
    "....obcccccccccccccccbbddddo....",
    ".....obccccccccccccccbbdddo.....",
    ".......obccccccccccbbdddo.......",
    ".........obbbbbbbbddddo.........",
    "......obbbbbooooooooobbbbddo....",
    ".....obbddo..........obbddo.....",
    ".....oooooo..........oooooo....."
  ],
  back: [
    ".....................oo.........",
    "....................olbo........",
    "...................olbbo........",
    "..................olbbdo........",
    ".................olbbbdo........",
    "................olbbbbdo........",
    "...............olbbbbddo........",
    "........oooooooobbbbdddoooo.....",
    ".....ollbbbbbbbbbbbbbbbdddddo...",
    "...ollbbbbbbbbbbbddbbbbbdddddo..",
    "..olbbbbbbbbbbbbbddbbbbbbddddo..",
    "..olbbsbbbbbbbbbbddbbbbsbddddo..",
    "..obbbbsbbbbbbbbbddbbbsbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbsbbbbbbbbddddbbbbbbdddo..",
    "..obbbsbbbbbbbbbddddbbbsbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbsbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "....obbbbbbbbbbbbddbbbbdddoo....",
    ".....obbbbbbbbbbbddbbbdddoo.....",
    ".......obbbbbbbbbddbdddoo.......",
    ".........obbbbbbbbddddo.........",
    "......obbbbbooooooooobbbbddo....",
    ".....obbddo..........obbddo.....",
    ".....oooooo..........oooooo....."
  ]
});
