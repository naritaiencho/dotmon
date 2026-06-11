// No.078 ハリバリー — 鋼のような針が逆立つ大ハリネズミ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 78,
  id: "haribarii",
  name: "ハリバリー",
  category: "はりやまモンスター",
  desc: "おこると ぜんしんの はりが はがねのように かたく さかだつ。タックルされた いわは こなごなに くだける。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 70, atk: 82, def: 85, spd: 38 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "ハリミサイル",   type: "normal", power: 65, acc: 90,  effect: "none" },
    { name: "とげとげタックル", type: "normal", power: 60, acc: 95, effect: "none" },
    { name: "はりをとがらす", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "いわくずし",     type: "rock",   power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#b87c34",
  palette: {
    "o": "#2c1c10",  // アウトライン（暗茶）
    "h": "#b87c34",  // メインの茶色（テーマ色）
    "s": "#855822",  // 影
    "l": "#e0a860",  // ハイライト
    "c": "#f8e8c8",  // 顔のクリーム
    "g": "#c8ccd4",  // はがねの針
    "n": "#503018",  // はな
    "w": "#ffffff"   // 白目・つめ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o...o....o...o.........",
    "........ogo.ogo..ogo.ogo........",
    ".......ogggogggoogggogggo.......",
    "......olhhhhhhhhhhhhhhhhso......",
    "....ooolhhhhhhhhhhhhhhhssoo.....",
    "...ogoohshhhshhhshhhshhssoogo...",
    "...ogoohhhhhhhhhhhhhhhhssoogo...",
    "....ooohhshhhshhhshhhshssooo....",
    "......ohhhhhhhhhhhhhhhhsso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhcccccccccccchsso......",
    "......ohhhcoocccccoocchsso......",
    "......ohhhcwwcccccwwcchsso......",
    "......ohhhcwocccccwocchsso......",
    "......ohhhccccnncccccchsso......",
    "......ohhhcccoooowoccchsso......",
    "......ohhhcccccccccccchsso......",
    "......ohhhhcccccccccchhsso......",
    ".......ohhhhhhhhhhhhhssso.......",
    "........oooooooooooooooo........",
    ".........ohhso....ohsso.........",
    ".........owhwo....owswo.........",
    ".........ooooo....ooooo.........",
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
    ".........o...o....o...o.........",
    "........ogo.ogo..ogo.ogo........",
    ".......ogggogggoogggogggo.......",
    "......olhhhhhhhhhhhhhhhhso......",
    "....ooolhhhhhhhhhhhhhhhssoo.....",
    "...ogoohshhhshhhshhhshhssoogo...",
    "...ogoohhhhhhhhhhhhhhhhssoogo...",
    "....ooohhshhhshhhshhhshssooo....",
    "......ohhhhhhhhhhhhhhhhsso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhshhhshhhshhhshsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhshhhshhhshhhshsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhhhhhhhhhhhhhsssso......",
    ".......ohhhhhhhhhhhhsssso.......",
    "........oooooooooooooooo........",
    ".........ohsso....ohsso.........",
    ".........ohsso....ohsso.........",
    ".........ooooo....ooooo.........",
    "................................",
    "................................"
  ]
});
