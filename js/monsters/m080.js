// No.080 コイヌマル — 額に渦巻き模様のある元気な子犬（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 80,
  id: "koinumaru",
  name: "コイヌマル",
  category: "こいぬモンスター",
  desc: "ひたいの うずまきは げんきの しるし。うれしいと しっぽを ちぎれそうなほど ふりまわす。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 50, atk: 55, def: 40, spd: 50 },
  catchRate: 220,
  evolvesTo: { id: "yamainuga", level: 16 },
  moves: [
    { name: "コロタックル",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "キャンキャン",   type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "つちけり",       type: "rock",   power: 35, acc: 95,  effect: "none" },
    { name: "うずまきチャージ", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#c98a4b",
  palette: {
    "o": "#2c1b10",  // アウトライン（暗茶）
    "b": "#c98a4b",  // メインの茶（テーマ色）
    "d": "#9a6230",  // 影の茶
    "l": "#e9b97e",  // ハイライト
    "c": "#f6e6c4",  // マズル・おなかのクリーム
    "k": "#5a3a1c",  // 渦巻き模様・鼻
    "p": "#f2a0a8",  // 舌
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oooooooooooo..........",
    ".........obllbbbbbbbbbo.........",
    "........obbbbbkkkbbbbbbo........",
    ".......oobbbbkbbkbbbbbboo.......",
    "......obdobbbbkkbbbbbbobdo......",
    "......obdobbbbbbbbbbddobdo......",
    "......obdobowbbbbbowbbobdo......",
    "......obdobowcccccowbbobdo......",
    ".......obbbccckkkcccbbbo........",
    ".......obbcccoppoccccbbo........",
    "........obbccccccccbbo..........",
    ".........oooooooooooo...........",
    "..........obbccccbbo............",
    ".........obbbccccbbdo....oo.....",
    ".........obbbccccbbdo...obo.....",
    ".........obbbccccbbdo..obdo.....",
    ".........obbbccccbbdoooobdo.....",
    ".........obbbbccbbbdo...........",
    ".........obbobbbbobdo...........",
    ".........obbobddbobdo...........",
    ".........oooooooooooo...........",
    "................................",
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
    "................................",
    "................................",
    "..........oooooooooooo..........",
    ".........obllbbbbbbbbbo.........",
    "........obbbbbbbbbbbbbbo........",
    ".......oobbbbbbbbbbbbbboo.......",
    "......obdobbbbbbbbbbbbobdo......",
    "......obdobbbbbbbbbbbbobdo......",
    "......obdobbbbbbbbbbddobdo......",
    "......obdobbbbbbbbbbddobdo......",
    ".......oobbbbbbbbbbbbddoo.......",
    ".......obbbbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbddo.........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........obbbbbbbbbdo....oo.....",
    ".........obbbbbbbbbdo...obo.....",
    ".........obbbbbbbbbdo..obdo.....",
    ".........obbbbbbbbbdoooobdo.....",
    ".........obbbbbbbbbdo...........",
    ".........obbobbbbobdo...........",
    ".........obdobddbobdo...........",
    ".........oooooooooooo...........",
    "................................",
    "................................"
  ]
});
