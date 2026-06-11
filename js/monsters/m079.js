// No.079 イシマイマイ — 宝石の殻のカタツムリ。殻が虹色に光る（いわ/みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 79,
  id: "ishimaimai",
  name: "イシマイマイ",
  category: "ほうせきモンスター",
  desc: "からの ほうせきは ながい としつきを かけて そだつ。あめあがりに にじいろの ひかりを はなつ。",
  stage: 0,
  types: ["rock", "water"],
  stats: { hp: 80, atk: 55, def: 105, spd: 30 },
  catchRate: 80,
  evolvesTo: null,
  moves: [
    { name: "ほうせきビーム",   type: "rock",   power: 65, acc: 90,  effect: "none" },
    { name: "キラキラしぶき",   type: "water",  power: 55, acc: 100, effect: "none" },
    { name: "ぬめぬめガード",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いえごとタックル", type: "normal", power: 70, acc: 80,  effect: "none" }
  ],
  themeColor: "#6890c0",
  palette: {
    "o": "#1c1828",  // アウトライン（暗藍）
    "n": "#6890c0",  // 体の青（テーマ色）
    "s": "#44608c",  // 体の影
    "l": "#a8c8e8",  // 体のハイライト
    "m": "#b0a8c0",  // 殻のベース
    "k": "#4a4458",  // 殻の渦巻き
    "r": "#f06868",  // 宝石・あか
    "y": "#f8d858",  // 宝石・きいろ
    "g": "#58d088",  // 宝石・みどり
    "b": "#58a8e8",  // 宝石・あお
    "v": "#b878e0",  // 宝石・むらさき
    "w": "#ffffff"   // きらめき・目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".................oooooooo.......",
    "...ooo..ooo....oommmmmwmmoo.....",
    "...owo..owo....ommmkkkkkkmmmo...",
    "...ooo..ooo....omkkwmmmmmkkmo...",
    "...ono..ono..omkmmrrmmyymmkmo...",
    "...ono..ono..omkmmrrmmyymmkmo...",
    "...onnnnnno..omkmmmmkkmmmmkmo...",
    "..olnnnnnno..omkmmmkvvkmmmkmo...",
    "..olnnnnnno..omkmmmkvvkmmmkmo...",
    "..onnonnnno..omkmmmmkkmmmmkmo...",
    "..onnnnnnso..omkmmbbmmggmwkmo...",
    "...onnnnnso...omkmbbmmggmkmo....",
    "...onnnnnso...ommkkmmmmkkmmo....",
    "....onnnnso....ommmkkkkmmmo.....",
    "....onnnnso.....ommmmmmmmo......",
    "....onnnnnso.....oooooooo.......",
    "...olnnnnnnnnnnnnnnnnnnnnnnso...",
    "..olnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnsso..",
    "..osnnnnnnnnnnnnnnnnnnnnnnssso..",
    "..oooooooooooooooooooooooooooo..",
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
    "............oooooooo............",
    "....ooo...oommmmmwmmoo..........",
    "....oso..ommmkkkkkkmmmo.........",
    "....ooo..omkkwmmmmmkkmo.........",
    ".....onoomkmmrrmmyymmkmo........",
    ".....onoomkmmrrmmyymmkmo........",
    "........omkmmmmkkmmmmkmo........",
    "........omkmmmkvvkmmmkmo........",
    "........omkmmmkvvkmmmkmo........",
    "........omkmmmmkkmmmmkmo........",
    "........omkmmbbmmggmwkmo........",
    ".........omkmbbmmggmkmo.........",
    ".........ommkkmmmmkkmmo.........",
    "..........ommmkkkkmmmo..........",
    "...........ommmmmmmmo...........",
    "............oooooooo............",
    "...olnnnnnnnnnnnnnnnnnnnnnnso...",
    "..olnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnsso..",
    "..osnnnnnnnnnnnnnnnnnnnnnnssso..",
    "..oooooooooooooooooooooooooooo..",
    "................................",
    "................................",
    "................................"
  ]
});
