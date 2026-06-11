// No.109 ムゲンロウ — 無限の影を従える大狼。満月を背負う（ゴースト最終形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 109,
  id: "mugenrou",
  name: "ムゲンロウ",
  category: "むげんろうモンスター",
  desc: "むすうの かげを したがえて よるを かける おおかみ。とおぼえを すると よぞらに まんげつが うかぶ という。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 75, atk: 100, def: 65, spd: 110 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "むげんのキバ",   type: "ghost",  power: 80, acc: 85,  effect: "none" },
    { name: "シャドウダイブ", type: "ghost",  power: 65, acc: 95,  effect: "none" },
    { name: "とおぼえ",       type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ムーンスラッシュ", type: "normal", power: 70, acc: 95, effect: "none" }
  ],
  themeColor: "#3c2c78",
  palette: {
    "o": "#120c26",  // アウトライン（暗紫紺）
    "b": "#3c2c78",  // 体のメイン（深い影むらさき）
    "d": "#271b52",  // 影
    "l": "#7c68cc",  // ハイライト（ゆらめく縁）
    "y": "#ffd84a",  // ひかる目
    "w": "#ffffff",  // キバ
    "m": "#f2e6b4",  // 満月
    "n": "#cdb878"   // 月のかげり
  },
  front: [
    ".............mmmmmmm............",
    "...........mmmmmmmmmmn..........",
    "..........mmmmmmmmmmmmn.........",
    ".........mmmmmmmmmmmmmmn........",
    ".........mmmmmmmmmmmmmmn........",
    "........mmommmmmmmmmmommn.......",
    "........mobommmmmmmmobomn.......",
    "........mobommmmmmmmobomn.......",
    "........mobbommmmmmobbomn.......",
    "........obbbboooooobbbbon.......",
    "........obbbbbbbbbbbbbbon.......",
    "........olbbbbbbbbbbbbdon.......",
    "........obbwybbbbbbwybdo........",
    "......ooobbyybbbbbbyybdooo......",
    ".....oo.obbbbbbboobbbbdo.oo.....",
    "....oo..odbbwbbbbbbwbbdo..oo....",
    "........odbbbbbbbbbbbddo........",
    ".........oobbbbbbbbbboo.........",
    ".........obbbbbbbbbbbbo...oo....",
    "......obbllbbbbbbbbbbbdddo.oo...",
    ".....obbllbbbbbbbbbbbbbdddo.obo.",
    ".....obblbbbbbbbbbbbbbbdddoobo..",
    "......odbbbbbbbbbbbbbbbddo......",
    ".......odbbbbbbbbbbbbbddo.......",
    "........obbbboooooobbbbo........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........ooooo.....ooooo.........",
    "................................"
  ],
  back: [
    ".............mmmmmmm............",
    "...........mmmmmmmmmmn..........",
    "..........mmmmmmmmmmmmn.........",
    ".........mmmmmmmmmmmmmmn........",
    ".........mmmmmmmmmmmmmmn........",
    "........mmommmmmmmmmmommn.......",
    "........mobommmmmmmmobomn.......",
    "........mobommmmmmmmobomn.......",
    "........mobbommmmmmobbomn.......",
    "........obbbboooooobbbbon.......",
    "........obbbbbbbbbbbbbbon.......",
    "........olbbbbbbbbbbbbdon.......",
    "........olbbbbbbbbbbbbdo........",
    "......ooobbbbbbbbbbbbbdooo......",
    ".....oo.obbbbbbbbbbbbbdo.oo.....",
    "....oo..odbbbbbbbbbbbddo..oo....",
    "........odbbbbbbbbbbbddo........",
    ".........oobbbbbbbbbboo.........",
    ".........obbbbbbbbbbbbo...oo....",
    "......obbbbbbbbbbbbbbbdddo.oo...",
    ".....obbbbbbbbbbbbbbbbbdddo.obo.",
    ".....odbbbbbbbbbbbbbbbdddoobo...",
    "......odbbbbbbbbbbbbbbbddo......",
    ".......odbbbbbbbbbbbbbddo.......",
    "........obbbboooooobbbbo........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........ooooo.....ooooo.........",
    "................................"
  ]
});
