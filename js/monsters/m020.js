// No.020 ヒノコロ — 火の粉をまとったコロコロ子犬（ほのお・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 20,
  id: "hinokoro",
  name: "ヒノコロ",
  category: "こいぬモンスター",
  desc: "しっぽの ひばなを ちらして かけまわる こいぬ。よろこぶと あたまの ほのおが おおきく もえる。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 42, atk: 55, def: 38, spd: 60 },
  catchRate: 200,
  evolvesTo: { id: "kaenken", level: 16 },
  moves: [
    { name: "ひばなっこ",     type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "コロタックル",   type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "ワンワンエール", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "しっぽファイア", type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e8432c",
  palette: {
    "o": "#38100a",  // アウトライン（暗赤茶）
    "r": "#e8432c",  // メインの赤（テーマ色）
    "s": "#a8281a",  // 影の赤
    "c": "#ffd9a8",  // マズル・おなかのクリーム
    "f": "#ff8c2e",  // 炎オレンジ
    "y": "#ffd84a",  // 炎の芯の黄
    "w": "#ffffff"   // 目のハイライト
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    ".............oyyffo.............",
    ".............oyffo..............",
    "..............offo..............",
    "..........oooooooooooo..........",
    ".......ooorrrrrrrrrrrrooo.......",
    "......ossorrrrrrrrrrrrosso......",
    "......ossorroorrrroorrosso......",
    ".......ooorrworrrrworrooo.......",
    ".........orrrccccccrrro.........",
    ".........orrrccooccrrro.........",
    ".........orrccoccoccrro.........",
    ".........osrrrrrrrrrrso.........",
    "..........oooooooooooo..oyo.....",
    "..........orrccccccrro..offo....",
    "..........orrccccccrro.osso.....",
    "..........orrccccccrrooso.......",
    "..........orrccccccrro..........",
    "..........orrccccccrro..........",
    "..........osrccccccrso..........",
    ".........oorrccccccrroo.........",
    ".........orrroccccorrro.........",
    ".........orsroccccorsro.........",
    ".........oooooooooooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    ".............oyyffo.............",
    ".............oyffo..............",
    "..............offo..............",
    "..........oooooooooooo..........",
    ".......ooorrrrrrrrrrrrooo.......",
    "......ossorrrrrrrrrrrrosso......",
    "......ossorrrrrrrrrrrrosso......",
    ".......ooorrrrrrrrrrrrooo.......",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........osrrrrrrrrrsso.........",
    "..........oooooooooooo..oyo.....",
    "..........orrrrrrrrrro..offo....",
    "..........orrrrrrrrrro.osso.....",
    "..........orrrrrrrrrrooso.......",
    "..........orrrrrrrrrro..........",
    "..........orrrrrsrrrro..........",
    "..........osrrrrrrrrso..........",
    ".........oorrrrrrrrrroo.........",
    ".........orrrorrrrorrro.........",
    ".........orsrorssrorsro.........",
    ".........oooooooooooooo.........",
    "................................"
  ]
});
