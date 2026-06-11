// No.116 チビリュウ — 小さな西洋竜の子。翼はまだ飾り（ドラゴン・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 116,
  id: "chibiryuu",
  name: "チビリュウ",
  category: "こりゅうモンスター",
  desc: "うまれたばかりの こりゅう。つばさは まだ ちいさくて とべないが まいにち はばたく れんしゅうを している。",
  stage: 1,
  types: ["dragon"],
  stats: { hp: 52, atk: 56, def: 44, spd: 53 },
  catchRate: 225,
  evolvesTo: { id: "soraryuuga", level: 16 },
  moves: [
    { name: "ちびブレス",   type: "dragon", power: 40, acc: 100, effect: "none" },
    { name: "かみつき",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "はねやすめ",   type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "りゅうのしっぽ", type: "dragon", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a6ce8",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#4a6ce8",  // メインの青
    "d": "#3148b8",  // 影の青
    "l": "#91aaff",  // ハイライト
    "c": "#f3e9c6",  // おなかのクリーム
    "y": "#ffd866",  // 角
    "w": "#ffffff",  // 白目
    "p": "#f4a0b0"   // ほっぺ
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
    "................................",
    "............oo.....oo...........",
    "...........oyyo...oyyo..........",
    "..........ooyyoooooyyoo.........",
    ".........oblbbbbbbbbbbdo........",
    "........oblbbbbbbbbbbbbdo.......",
    "........obwwwbbbbbbwwwbdo.......",
    "........obwowbbbbbbwowbdo.......",
    "........obpbbbbbbbbbbpbdo.......",
    "........obbboobbbbbbbbdo........",
    ".........obbbbbbbbbbbbdo........",
    "......o...oobbbbbbbboo...o......",
    ".....obo..obccccccccdo..obo.....",
    "....obbo..obccccccccdo..obbo....",
    "....oddo..obccccccccdo..oddo....",
    "..........obccccccccdo..........",
    "..........obccccccccdo...oo.....",
    "..........obbccccccbdo...obo....",
    "..........obbbbbbbbbbdo.obdo....",
    "..........oobbbbbbbboooobddo....",
    "..........obbo..obbo............",
    "..........oooo..oooo............",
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
    "................................",
    "............oo.....oo...........",
    "...........oyyo...oyyo..........",
    "..........ooyyoooooyyoo.........",
    ".........oblbbbbbbbbbbdo........",
    "........oblbbbbbbbbbbbbdo.......",
    "........oblbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbdo........",
    ".........obbbbbbbbbbbddo........",
    "......o...oobbbbbbbboo...o......",
    ".....obo..obbbbbbbbbdo..obo.....",
    "....obbo..obbbbbbbbbdo..obbo....",
    "....oddo..odbbbbbbbddo..oddo....",
    "..........obbbbbbbbbdo..........",
    ".....oo...obbbbbbbbbdo..........",
    "....obo...obbbbbbbbbdo..........",
    "....obdo..obbbbbbbbbbdo.........",
    "....obddoooobbbbbbbboo..........",
    "..........obdo..obdo............",
    "..........oooo..oooo............",
    "................................"
  ]
});
