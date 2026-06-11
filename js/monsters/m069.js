// No.069 サバクトカゲ — 砂嵐を起こす大トカゲ、エリマキが扇（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 69,
  id: "sabakutokage",
  name: "サバクトカゲ",
  category: "さばくモンスター",
  desc: "おこると エリマキを おうぎのように ひろげて すなあらしを よぶ。あらしの なかでも めを あけて はしれる。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 62, atk: 80, def: 55, spd: 90 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "サバクのキバ",   type: "rock",   power: 65, acc: 95,  effect: "none" },
    { name: "すなのたつまき", type: "rock",   power: 70, acc: 85,  effect: "none" },
    { name: "おうぎのまい",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "しっぽたたき",   type: "normal", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#d4b35a",
  palette: {
    "o": "#3d2c10",  // アウトライン（暗い砂色）
    "a": "#d4b35a",  // 砂色メイン
    "s": "#a07f36",  // 影・すなもよう
    "l": "#ecd68a",  // ハイライト
    "c": "#f2e7c0",  // おなかのクリーム
    "f": "#c8862e",  // エリマキのおうぎ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............ooooooooo...........",
    ".........offfsffsffsfffo........",
    "........offfsffsffsfffffo.......",
    ".......offfsffsffsffsffffo......",
    ".......offsoooooooosffsffo......",
    ".......ofsolaaaaaasosffsfo......",
    ".......offolaooaaasoffsffo......",
    ".......ofsolawwaaasofsfffo......",
    ".......offolaowaaasoffffso......",
    ".......ofsoaaaaaaasofffsfo......",
    ".......offoaooaaaasoffffso......",
    ".......osfoaaaaaassofsffso......",
    ".......ooooaaaaaaasooooooo......",
    ".........olaaaaaaaaasso.........",
    "........olaaaaaaaaaasssoooooo...",
    ".......olaasaaasaaasassaaaasso..",
    "......olaaasaaasaaasaasaaaaasso.",
    "......oaccccccccccccassoossso...",
    ".......oaccccccccccccso.........",
    "........oooooooooooooo..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    "........olaaso...oaasso.........",
    "........oooooo...oooooo.........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............ooooooooo...........",
    ".........offfsffsffsfffo........",
    "........offfsffsffsfffffo.......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......osffsffsffsffsffsso......",
    ".......ooooaaaaaaasooooooo......",
    ".........olaaaaaaaaasso.........",
    "........olaaaaaaaaaasssoooooo...",
    ".......olaasaaasaaasassaaaasso..",
    "......olaaasaaasaaasaasaaaaasso.",
    "......oaaaaaaaaaaaaaassoossso...",
    ".......osaaaaaaaaaaasso.........",
    "........oooooooooooooo..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    "........olaaso...oaasso.........",
    "........oooooo...oooooo.........",
    "................................",
    "................................",
    "................................"
  ]
});
