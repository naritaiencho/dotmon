// No.085 ポンタヌ — 葉っぱを頭に乗せた子ダヌキ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 85,
  id: "pontanu",
  name: "ポンタヌ",
  category: "こだぬきモンスター",
  desc: "あたまの はっぱは おきにいりの いちまい。かぜで とんでいくと なきながら おいかける。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 55, atk: 45, def: 52, spd: 38 },
  catchRate: 225,
  evolvesTo: { id: "bakedanuki", level: 15 },
  moves: [
    { name: "ぽんぽこアタック", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "はっぱがくれ",     type: "grass",  power: 35, acc: 100, effect: "none" },
    { name: "たぬきねいり",     type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "まるくなる",       type: "normal", power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#b07a42",
  palette: {
    "o": "#2a190d",  // アウトライン（暗茶）
    "b": "#b07a42",  // メインの茶（テーマ色）
    "d": "#835627",  // 影の茶
    "l": "#d8a96c",  // ハイライト
    "c": "#ecd9b0",  // おなか・くちもとのクリーム
    "k": "#4a3018",  // めのまわり・みみ・しっぽのしま
    "g": "#5aa838",  // はっぱ
    "e": "#3a7424",  // はっぱのすじ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    ".........oggggeeggo.............",
    ".......oo.ooggggoo.oo...........",
    "......okkoooooooooookko.........",
    "......olbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbbdo.........",
    "......obkkkkkbbkkkkkddo.........",
    "......obkowwkbbkowwkddo.........",
    "......obkowwkbbkowwkddo.........",
    "......obkkccckkccckkddo.........",
    "......obbbcccocccccbdo.........."
,
    "......obbbccccccccbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    ".......obbbccccccbbdo...........",
    ".......obbbccccccbbdo...........",
    ".......obbbccccccbbdo.oo........",
    ".......obbbccccccbbdoobbo.......",
    ".......obbkcccccckbdookko.......",
    ".......obbbccccccbbdoobdo.......",
    ".......obbbccccccbbdookko.......",
    ".......obbbccccccbbdoobdo.......",
    ".......obboccccccobdo.oo........",
    ".......obdoccccccobdo...........",
    ".......oooooooooooooo...........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    ".........oggggeeggo.............",
    ".......oo.ooggggoo.oo...........",
    "......okkoooooooooookko.........",
    "......olbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    ".......obbbbbbbbbbbdo...........",
    ".......obbbbbbbbbbbdo...........",
    ".......obbboooooobbdo...........",
    ".......obbbobbbbobbdo...........",
    ".......obbbokkkkobbdo...........",
    ".......obbbobbbbobbdo...........",
    ".......obbbokkkkobbdo...........",
    ".......obbbobbdbobbdo...........",
    ".......obbboooooobbdo...........",
    ".......obdbbbbbbbbbdo...........",
    ".......oooooooooooooo...........",
    "................................",
    "................................",
    "................................"
  ]
});
