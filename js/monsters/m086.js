// No.086 バケダヌキ — 化け学を極めた大ダヌキ。妖しい笑顔と青い火の玉（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 86,
  id: "bakedanuki",
  name: "バケダヌキ",
  category: "へんげモンスター",
  desc: "ばけかたを きわめた おおダヌキ。あおい ひのたまを うかべて よるの やまみちで ひとを からかう。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 85, atk: 62, def: 72, spd: 56 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ばけだま",       type: "ghost",  power: 60, acc: 90,  effect: "burn" },
    { name: "ぽんぽこドラム", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "へんげのじゅつ", type: "ghost",  power: 0,  acc: 100, effect: "def_up" },
    { name: "このはがくれ",   type: "grass",  power: 40, acc: 100, effect: "none" }
  ],
  themeColor: "#a06b32",
  palette: {
    "o": "#241208",  // アウトライン（暗茶）
    "b": "#a06b32",  // メインの茶（テーマ色）
    "d": "#75481c",  // 影の茶
    "l": "#cfa05e",  // ハイライト
    "c": "#ecd9b0",  // おなかのクリーム
    "k": "#43290f",  // めのまわり・みみ・しっぽのしま
    "g": "#5aa838",  // はっぱ
    "e": "#3a7424",  // はっぱのすじ
    "f": "#7ed8f0",  // ひのたま（あわい青）
    "u": "#3a9ac8",  // ひのたまのしん
    "w": "#ffffff"   // 目・は
  },
  front: [
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    "........ogggggeegggo............",
    "......oo..ooggggoo...oo.........",
    ".....okkoooooooooooookko........",
    ".....olbbbbbbbbbbbbbbbdo...oo...",
    ".....obbbbbbbbbbbbbbbbdo..ofo...",
    ".....obbkkkkkbbkkkkkbbdo.offuo..",
    ".....obbkoookbbkoookbbdo.ofwuo..",
    ".....obbkwwwkbbkwwwkbbdo..ouo...",
    ".....obbkkkkkbbkkkkkbbdo........",
    ".....obbbcccckkcccccbbdo........",
    ".....obbbcowwwwwwoccbbdo........",
    ".....obbbccoooooocccbbdo........",
    ".....obbbccccccccccbbbdo........",
    ".oo..obbbbccccccccccbbbddo......",
    "obbo.obbbccccccccccccbbddo......",
    "okko.obbkcccccccccccckbddo......",
    "obdo.obbbccccccccccccbbddo......",
    "okko.obbbccccccccccccbbddo......",
    "obdo.obbbccccccccccccbbddo......",
    ".oo..obbbccccccccccccbbddo......",
    ".....obbbccccccccccccbbddo......",
    ".....obbbccccccccccbbddo........",
    ".....obboccccccccccobbdo........",
    ".....obdoccccccccccobddo........",
    ".....ooooooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    "........ogggggeegggo............",
    "......oo..ooggggoo...oo.........",
    ".....okkoooooooooooookko........",
    ".....olbbbbbbbbbbbbbbbdo...oo...",
    ".....obbbbbbbbbbbbbbbddo..ofo...",
    ".....obbbbbbbbbbbbbbbddo.offuo..",
    ".....obbbbbbbbbbbbbbbddo.ofwuo..",
    ".....obbbbbbbbbbbbbbbddo..ouo...",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbbdo........",
    ".....obbbbbbbbbbbbbbbbdddo......",
    ".....obbbbbbbbbbbbbbbbdddo......",
    "....obbbbboooooooobbbdddo.......",
    "....obbbbbobbbbbbobbbdddo.......",
    "....obbbbbokkkkkkobbbdddo.......",
    "....obbbbbobbbbbbobbbdddo.......",
    "....obbbbbokkkkkkobbbdddo.......",
    "....obbbbboooooooobbbdddo.......",
    ".....obbbbbbbbbbbbbbdddo........",
    ".....obbobbbbbbbbbbobbdo........",
    ".....obdobbbbbbbbbbobddo........",
    ".....ooooooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});
