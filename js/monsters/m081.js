// No.081 ヤマイヌガ — りりしく牙を見せる山犬（ノーマル・コイヌマルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 81,
  id: "yamainuga",
  name: "ヤマイヌガ",
  category: "やまいぬモンスター",
  desc: "やまみちで まよった ひとを ふもとまで おくりとどける。きばを みせるのは なかまを まもる ときだけ。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 70, atk: 78, def: 55, spd: 72 },
  catchRate: 120,
  evolvesTo: { id: "ginrouoo", level: 33 },
  moves: [
    { name: "キバスラッシュ", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "がけとっしん",   type: "normal", power: 70, acc: 85,  effect: "none" },
    { name: "がんせきけり",   type: "rock",   power: 45, acc: 100, effect: "none" },
    { name: "やまびこボイス", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#b5763a",
  palette: {
    "o": "#241409",  // アウトライン（焦茶）
    "b": "#b5763a",  // メインの茶（テーマ色）
    "d": "#8a5526",  // 影の茶
    "l": "#dca468",  // ハイライト
    "c": "#e8d8b8",  // 胸・マズルのクリーム
    "k": "#3d2410",  // 渦巻き模様・鼻・口内
    "w": "#ffffff"   // 目・牙
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......odo...........",
    ".........obbo....obdo...........",
    "........oobbboooobbdoo..........",
    "........obbbbbbbbbbbbdo.........",
    ".......obbbbbbkkkbbbbbdo........",
    ".......obbbbbkbbkbbbbbdo........",
    ".......obboobbbbbboobbdo........",
    ".......obbwobbbbbbowbbdo........",
    ".......obbbbccccccbbbbdo........",
    ".......obbbccckkcccbbbdo........",
    ".......obbbcwooooowcbbdo........",
    "........obbcccccccbbdo..........",
    "........obbcccccccbbo...........",
    ".......obbcccccccccbbo..........",
    ".......obbcclcccccbbdo...oo.....",
    ".......obbcccccccccbdo..obbo....",
    ".......obbbcccccccbbdo..obbdo...",
    "........obbbcccccbbdo...obbdo...",
    "........obbbbcccbbbdoooobdo.....",
    "........obbbobbbbbobbbo.........",
    "........obbdobbbbbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........ooooooooooooooo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......odo...........",
    ".........obbo....obdo...........",
    "........oobbboooobbdoo..........",
    "........obbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbbdo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......olbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbddo.........",
    "........obbbbbbbbbbddo..........",
    ".......obbbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbdo...oo....",
    ".......obbbbbbbbbbbbbdo..obbo...",
    ".......obbbbbbbbbbbddo..obbdo...",
    "........obbbbbbbbbddo...obbdo...",
    "........obbbbbbbbbddoooobdo.....",
    "........obbbobbbbbobbbo.........",
    "........obbdobbbbbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........ooooooooooooooo.........",
    "................................",
    "................................"
  ]
});
