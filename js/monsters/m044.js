// No.044 デンクラゲ — 電気を帯びたクラゲ。触手がビリビリ光る（みず・でんき）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 44,
  id: "denkurage",
  name: "デンクラゲ",
  category: "でんきクラゲモンスター",
  desc: "しょくしゅには つよい でんきが ながれている。あらしの よるに むれで ひかって うみを てらす。",
  stage: 2,
  types: ["water", "electric"],
  stats: { hp: 64, atk: 78, def: 52, spd: 92 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "びりびりタッチ",   type: "electric", power: 45, acc: 100, effect: "paralyze" },
    { name: "うずまきしめつけ", type: "water",    power: 55, acc: 95,  effect: "none" },
    { name: "ひかるしょくしゅ", type: "electric", power: 65, acc: 90,  effect: "none" },
    { name: "プラズマまく",     type: "electric", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#7a5ae8",
  palette: {
    "o": "#1f1444",  // アウトライン（暗紫）
    "m": "#7a5ae8",  // メインの紫（テーマ色）
    "d": "#5238b0",  // 影
    "l": "#b4a0ff",  // ハイライト
    "c": "#ece4ff",  // うちがわ
    "y": "#ffe24a",  // でんきの光
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "......y..............y..........",
    "...........y........y...........",
    "............oooooooo............",
    "..........oollllllloo...........",
    "........oolllmmmmmmmoo..........",
    ".......olllmmmmmmmmmmddo........",
    "......ollmmmmmmmmmmmmmddo.......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmowmmmmmmmmowmmddo......",
    ".....olmmowmmmmmmmmowmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmoooommmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....oymmymmymmymmymmymddo......",
    ".....ooooooooooooooooooooo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".........y....y.....y....y......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "......y..............y..........",
    "...........y........y...........",
    "............oooooooo............",
    "..........oollllllloo...........",
    "........oolllmmmmmmmoo..........",
    ".......olllmmmmmmmmmmddo........",
    "......ollmmmmmmmmmmmmmddo.......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....oymmymmymmymmymmymddo......",
    ".....ooooooooooooooooooooo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".........y....y.....y....y......",
    "................................",
    "................................"
  ]
});
