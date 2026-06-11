// No.035 ガマゴージ — 貫禄の大ガマ親分。傷と模様、腕組み（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 35,
  id: "gamagooji",
  name: "ガマゴージ",
  category: "オオガマモンスター",
  desc: "いくつもの きずは ながい たたかいの あかし。うでぐみを といたときが しょうぶの あいずと いわれる。",
  stage: 3,
  types: ["water"],
  stats: { hp: 95, atk: 85, def: 88, spd: 52 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "ゴウインウェーブ", type: "water",  power: 75, acc: 85,  effect: "none" },
    { name: "いわくだき",       type: "rock",   power: 60, acc: 95,  effect: "none" },
    { name: "ドスのにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ベロスイング",     type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#2aa886",
  palette: {
    "o": "#0a261e",  // アウトライン（暗緑）
    "g": "#2aa886",  // メインのみどり（テーマ色）
    "d": "#1b7a5e",  // 影
    "l": "#6fd8b4",  // ハイライト
    "c": "#e8f0c8",  // おなかのクリーム
    "s": "#f0e0a0",  // きずあと
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    ".....oooooo..........oooooo.....",
    "....olggggdo........olggggdo....",
    "....ogggggdo........ogggggdo....",
    "....owwowwdo........owwowwdo....",
    "....owwowwdo........owwowwdo....",
    "...oogggggdooooooooooogggggdoo..",
    "..olgggggggggggggggggggggggddo..",
    "..olggssgggggggggoggoggggggddo..",
    "..olgsggsggggggggggggggggggddo..",
    "..olgogggggggggggggggggggogddo..",
    "..olgooooooooooooooooooooogddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggoooooooooooooooooogggddo..",
    "..ogglggggggggggggggggggoggddo..",
    "..ogggggggoogggggggggggggdddo...",
    "..ogggggggggggggoogggggggdddo...",
    "..ogoooooooooooooooooooooogddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggoooooooooooogggggddo..",
    ".olggggggdo..........oggggggddo.",
    ".olggggggdo..........oggggggddo.",
    ".oooooooooo..........oooooooooo.",
    "................................"
  ],
  back: [
    "................................",
    ".....oooooo..........oooooo.....",
    "....olggggdo........olggggdo....",
    "....ogggggdo........ogggggdo....",
    "....ogggggdo........ogggggdo....",
    "....ogggggdo........ogggggdo....",
    "...oogggggdooooooooooogggggdoo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggoooooooooooogggggddo..",
    ".olggggggdo..........oggggggddo.",
    ".olggggggdo..........oggggggddo.",
    ".oooooooooo..........oooooooooo.",
    "................................"
  ]
});
