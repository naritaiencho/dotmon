// No.024 ヨウガモリ — 溶岩の鎧をまとった大ヤモリ。背中のひびが発光（ほのお/いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 24,
  id: "yougamori",
  name: "ヨウガモリ",
  category: "ようがんモンスター",
  desc: "ひえて かたまった ようがんの よろいを まとう。せなかの われめから まっかな ひかりが もれている。",
  stage: 2,
  types: ["fire", "rock"],
  stats: { hp: 72, atk: 70, def: 96, spd: 36 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ようがんだま",   type: "fire", power: 60, acc: 90,  effect: "none" },
    { name: "いわなだれ",     type: "rock", power: 55, acc: 95,  effect: "none" },
    { name: "がんせきガード", type: "rock", power: 0,  acc: 100, effect: "def_up" },
    { name: "マグマなめ",     type: "fire", power: 40, acc: 100, effect: "burn" }
  ],
  themeColor: "#e8721e",
  palette: {
    "o": "#2e1206",  // アウトライン（焦げ茶）
    "r": "#e8721e",  // メインの溶岩オレンジ（テーマ色）
    "s": "#a8440e",  // 影のオレンジ
    "g": "#7a6450",  // 岩の鎧
    "k": "#4e3a2c",  // 岩の影
    "c": "#ffdf9e",  // おなかのクリーム
    "y": "#ffd23c",  // 指のパッド・ひびの発光
    "f": "#ff8c28",  // ひびのマグマ
    "w": "#ffffff"   // 白目・キバ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........oo........oo...........",
    "........oggo......oggo..........",
    ".......oogggooooooogggoo........",
    "......oggggggggggggggggggo......",
    "......oggkkkkggggggkkkkggo......",
    "......orrowwwrrrrrrwwworro......",
    "......orrwwowrrrrrrwowwrro......",
    "......orrwwwwrrrrrrwwwwrro......",
    "......orrrrrrorrrorrrrrrso......",
    "......osroowoooooooowoorso......",
    "......oosrrrrrrrrrrrrrrsoo......",
    "........oorrrrrrrrrrrroo........",
    "........orrccccccccccrro........",
    "..ooooooorrccccccccccrrooooooo..",
    ".oyyyrrrorrccccccccccrrorrryyyo.",
    ".oyyyrrrorrccccccccccrrorrryyyo.",
    ".oooooooorrccccccccccrroooooooo.",
    "........orrccccccccccrro........",
    "........orrccccccccccrro..oo....",
    "........orrccccccccccrro.oyyo...",
    "........orrccccccccccrro.oyyo...",
    "........orrccccccccccrro.orro...",
    "........osrccccccccccrsooro.....",
    "........oosccccccccccsoo........",
    ".......ooyyyooooooooyyyoo.......",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........oo........oo...........",
    "........oggo......oggo..........",
    ".......oogggooooooogggoo........",
    "......oggggggggggggggggggo......",
    "......oggggggggggggggggkko......",
    "......ogkkgggggggggggkgkko......",
    "......oggggggkggggggggkkgo......",
    "......oggggggggkgggggggkko......",
    "......ogggkggggggggggggkko......",
    "......osgggggggggggggggkko......",
    "......oosggggggggggggggsoo......",
    "........oogggggggggggsoo........",
    "........orggggggggggggro........",
    "..ooooooorgggggfggggggrooooooo..",
    ".oyyyrrrorggggfyggggggrorrryyyo.",
    ".oyyyrrrorgggggyfgggggrorrryyyo.",
    ".oooooooorggggfyggggggroooooooo.",
    "........orgggggfgggggkro........",
    "........orggggfygggggkro..oo....",
    "........orgggggyfggggkro.oyyo...",
    "........orggggggfgggggro.oyyo...",
    "........orgggggggggggkro.orro...",
    "........osgggggggggggksooro.....",
    "........oosggggggggggsoo........",
    ".......ooyyyooooooooyyyoo.......",
    "................................",
    "................................",
    "................................"
  ]
});
