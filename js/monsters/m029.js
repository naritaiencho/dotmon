// No.029 マグナメ — のんびり顔の溶岩ナメクジ。ドロドロの体（ほのお・stage0）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 29,
  id: "maguname",
  name: "マグナメ",
  category: "ナメクジモンスター",
  desc: "ようがんの いけを のんびり およぐ。とおった あとには ドロドロの マグマが ほそながく のこる。",
  stage: 0,
  types: ["fire"],
  stats: { hp: 105, atk: 70, def: 92, spd: 28 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "ひのこつぶ",       type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "のんびりタックル", type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "とけるからだ",     type: "fire",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ねばねばマグマ",   type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e87f24",
  palette: {
    "o": "#3a1404",  // アウトライン（暗赤茶）
    "m": "#e87f24",  // メインの溶岩オレンジ（テーマ色）
    "s": "#aa4c10",  // 影のオレンジ
    "k": "#5a3014",  // ひえてかたまったクラスト
    "y": "#ffd23c",  // マグマの発光
    "f": "#ff9430",  // マグマの明るいオレンジ
    "w": "#ffffff"   // 白目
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
    ".........ooo.....ooo............",
    "........owwwo...owwwo...........",
    "........owowo...owowo...........",
    "........owwwo...owwwo...........",
    ".........omo.....omo............",
    ".........omo.....omo............",
    "..........omo...omo.............",
    "........oommmmmmmmmoo...........",
    "......oommmmmmmmmmmmmoo.........",
    ".....ommmmmmmmmmmmmmmmmmo.......",
    "....ommmmmmmoooommmmmmmmmo......",
    "...ommmmmmmmmmmmmyymmmmmmmo.....",
    "...ommmmkmmmmmmmyfymmmmmmmo.....",
    "..ommmmmmmmkmmmmmmyymmmmmmmo....",
    "..ommmmmmmfmmmmmmmmmmmssssso....",
    "..ommmmkmmmmmmmmmmmmmsssssso....",
    "..osmmmmmmmmmmmmmmmmssssssso....",
    "..osssssssssssssssssssssssso....",
    "..oooooommooooommooooommoooo....",
    ".......omso...omso...omso.......",
    ".......oyo....oyo....oyo........",
    "................................",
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
    "................................",
    ".........ooo.....ooo............",
    "........ommmo...ommmo...........",
    "........ommmo...ommmo...........",
    "........osmmo...osmmo...........",
    ".........omo.....omo............",
    ".........omo.....omo............",
    "..........omo...omo.............",
    "........oommmmmmmmmoo...........",
    "......oommmmmmmmmmmmmoo.........",
    ".....ommmmmmmmmmmmmmmmmmo.......",
    "....ommmmmmmmyymmmmmmmmmmo......",
    "...ommmmmmmmmyfymmmmmmmmmmo.....",
    "...ommmmmmmmyffymmmmmmmmmmo.....",
    "..ommmmmmmmmyffymmmmmmmmmmmo....",
    "..ommmmmmmmmyfymmmmmmmssssso....",
    "..ommmmkmmmmyymmmmmmmsssssso....",
    "..osmmmmmmmmymmmmmmmmsssssso....",
    "..osssssssssssssssssssssssso....",
    "..oooooommooooommooooommoooo....",
    ".......omso...omso...omso.......",
    ".......oyo....oyo....oyo........",
    "................................",
    "................................",
    "................................"
  ]
});
