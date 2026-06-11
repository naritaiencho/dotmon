// No.123 ヨクリュウ — 翼竜。大きな翼膜とトサカ（ドラゴン・stage2/最終形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 123,
  id: "yokuryuu",
  name: "ヨクリュウ",
  category: "よくりゅうモンスター",
  desc: "ひとたび はばたけば やまを みっつ こえると いわれる。あたまの トサカで かぜの むきを よみ あらしも のりこなす。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 64, atk: 72, def: 52, spd: 94 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ドラゴダイブ",   type: "dragon", power: 75, acc: 85,  effect: "none" },
    { name: "よくまくカッター", type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "かぜにのる",     type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "りゅうのとっしん", type: "dragon", power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#54bc40",
  palette: {
    "o": "#1c3812",  // アウトライン（暗緑）
    "g": "#54bc40",  // メインの緑
    "d": "#3a9230",  // 影の緑
    "l": "#a0e478",  // ハイライト
    "m": "#d2efa0",  // つばさのまく
    "c": "#f6f0cc",  // むねのクリーム
    "w": "#ffffff",  // 白目
    "r": "#e8843a"   // トサカのオレンジ
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......................oo.......",
    "....................oorrro......",
    "..........oooooooooorrro........",
    ".........oggglllgggggorro.......",
    "........ogggllgggggggddo........",
    "........oggoooggggooogdo........",
    "........oggwwwggggwwwgdo........",
    "........oggwowggggwowgdo........",
    "......oogggggggggggggddo........",
    ".......ooggggoogggggggdo........",
    "..oo......oggggggggdo.......oo..",
    ".oggo....oggccccccggdo....oggo..",
    ".ogoo....oggccccccggdo.....oogo.",
    ".ogmmoo..oggccccccggdo...oommgo.",
    ".ogmmmmoooggccccccggdo.oommmmgo.",
    ".ogmmmmmooggccccccggdo.ommmmmgo.",
    ".ogmmmmmooggccccccggdo.ommmmmgo.",
    "..ogmmmmooggccccccggdo.ommmmgo..",
    "...ogmmdoogggccccgggdo.odmmgo...",
    ".....oooo.oggggggggdo..oooo.....",
    "..........oggggggggdo...........",
    "..........oggo..oggo............",
    "..........oggo..oggo............",
    "..........ogdo..ogdo............",
    ".........oggdo.oggdo............",
    ".........ooooo.ooooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.......................",
    "......orrroo....................",
    "........orrroooooooooo..........",
    ".......orroggggglllgggo.........",
    "........ogggllgggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggggddo......",
    ".........oggggggggggggddo.......",
    "..oo......oggggggggdo.......oo..",
    ".oggo....ogggddddgggdo....oggo..",
    ".ogoo....ogggddddgggdo.....oogo.",
    ".ogmmoo..ogggddddgggdo...oommgo.",
    ".ogmmmmooogggddddgggdo.oommmmgo.",
    ".ogmmmmmoogggddddgggdo.ommmmmgo.",
    ".ogmmmmmoogggddddgggdo.ommmmmgo.",
    "..ogmmmmoogggddddgggdo.ommmmgo..",
    "...ogmmdoogggddddgggdo.odmmgo...",
    ".....oooo.oggggggggdo..oooo.....",
    "..........oggggggggdo...........",
    "..........oggo..oggo............",
    "..........oggo..oggo............",
    "..........ogdo..ogdo............",
    ".........oggdo.oggdo............",
    ".........ooooo.ooooo............",
    "................................",
    "................................",
    "................................"
  ]
});
