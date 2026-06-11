// No.074 ガンコザル — 岩の鎧の大ザル。腕組みして仁王立ち（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 74,
  id: "gankozaru",
  name: "ガンコザル",
  category: "がんこモンスター",
  desc: "うでぐみを したまま うごかない がんこもの。やまが くずれても におうだちで むらを まもった という。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 75, atk: 80, def: 88, spd: 35 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "がんこパンチ", type: "rock",   power: 65, acc: 90,  effect: "none" },
    { name: "におうだち",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いかりこぶし", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "いわおとし",   type: "rock",   power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#c87038",
  palette: {
    "o": "#2c140c",  // アウトライン（暗赤茶）
    "m": "#c87038",  // メインの赤茶（テーマ色）
    "s": "#94501c",  // 影
    "l": "#e8a060",  // ハイライト
    "c": "#f0d8b0",  // 顔とおなかのクリーム
    "g": "#9c948c",  // 岩の鎧
    "d": "#6b6259",  // 岩の影
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "...........ollmmmmmso...........",
    "...........olmmmmmmso...........",
    "........ooommmmmmmmmsooo........",
    "........ocomoommmmoosoco........",
    "........ooomwwccccwwsooo........",
    "..........omowccccowso..........",
    "..........omccooccccso..........",
    "..........omcoooooocso..........",
    "..........ommccccccmso..........",
    "...........oooooooooo...........",
    ".......ogggoommmmmmoogggo.......",
    ".......olggommmmmmmmoggdo.......",
    ".......oggggggggggggggddo.......",
    ".......ogoggoggoggoggogdo.......",
    ".......ogggggggggggggdddo.......",
    ".......oooooooooooooooooo.......",
    ".......ommccccccccccmmsso.......",
    ".......ommccccccccccmmsso.......",
    ".......ommccccccccccmmsso.......",
    ".......ommmccccccccmmmsso.......",
    ".......ommmmmmmmmmmmmssso.......",
    ".......oooooooooooooooooo.......",
    "........ommsso....ommsso........",
    "........ommsso....ommsso........",
    ".......ommmsso....ommssso.......",
    ".......ooooooo....ooooooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "...........ollmmmmmso...........",
    "...........olmmmmmmso...........",
    "........ooommmmmmmmmsooo........",
    "........ooommmmmmmmmsooo........",
    "........ooommmmmmmmssooo........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmssso..........",
    "...........oooooooooo...........",
    ".......ogggoommmmmmoogggo.......",
    ".......olggommmmmmmmoggdo.......",
    ".......ommoggggggggggomso.......",
    ".......ommogglgggggggomso.......",
    ".......ommoggggggggdgomso.......",
    ".......ommogggggggddgomso.......",
    ".......ommoggggggggdgomso.......",
    ".......ommmoggggggdommsso.......",
    ".......ommmmooooooommmsso.......",
    ".......ommmmmmmmmmmmmmsso.......",
    ".......ommmmmmmmmmmmmssso.......",
    ".......oooooooooooooooooo.......",
    "........omssso....omssso........",
    "........omssso....omssso........",
    ".......ommssso....ommssso.......",
    ".......ooooooo....ooooooo.......",
    "................................"
  ]
});
