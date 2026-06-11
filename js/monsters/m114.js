// No.114 オメンガラ — 持ち主を失ったお面の妖怪。裏側は空っぽ（ゴースト・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 114,
  id: "omengara",
  name: "オメンガラ",
  category: "おめんモンスター",
  desc: "まつりの よるに すてられた おめん。かぶってくれる あたらしい もちぬしを いまも さがしている。",
  stage: 0,
  types: ["ghost"],
  stats: { hp: 60, atk: 85, def: 55, spd: 90 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "うらみがお",   type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "おめんなげ",   type: "ghost",  power: 45, acc: 100, effect: "none" },
    { name: "かおまね",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ひまつりのひ", type: "fire",   power: 55, acc: 90,  effect: "burn" }
  ],
  themeColor: "#d8402e",
  palette: {
    "o": "#261016",  // アウトライン（暗赤黒）
    "r": "#d8402e",  // お面の赤（テーマ色）
    "s": "#952518",  // 影の赤
    "l": "#f2796a",  // ハイライト
    "w": "#f5ede2",  // しろい模様・歯
    "y": "#f0c050",  // 金のつの
    "n": "#3a1220",  // うつろな目のあな
    "g": "#aee8d8",  // あやしいひかり
    "v": "#5a4a66"   // ぼろぬの
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........oyo........oyo.........",
    ".........oyooooooooooyo.........",
    "........olrrrrrrrrrrrrso........",
    ".......olrwwrrrrrrrrwwrso.......",
    ".......orwwwwrrrrrrwwwwso.......",
    ".......orwnnwrrrrrrwnnwso.......",
    ".......ornnnnrrrrrrnnnnso.......",
    ".......orngnnrrrrrrngnnso.......",
    ".......orrnnrrrrrrrrnnrso.......",
    ".......orrrrrrroorrrrrrso.......",
    ".......orwwrrrrrrrrrrwwso.......",
    ".......orooooooooooooooso.......",
    ".......orowwowwowwowwooso.......",
    "........orooooooooooooso........",
    ".........orrrrrrrrrrrso.........",
    "..........orrrrrrrrrso..........",
    "............orrrrrso............",
    "..............oooo..............",
    "............ovo..ovo............",
    "............ovo..ovo............",
    "...........ovo...ovo............",
    "...........ovo....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo......ovo..........",
    "..........oo.......ovo..........",
    "...................oo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........oyo........oyo.........",
    ".........oyooooooooooyo.........",
    "........ornnnnnnnnnnnnro........",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornggnnnnnnnnggnro.......",
    ".......ornwgnnnnnnnngwnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......orvvvvvvvvvvvvvvro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    "........ornnnnnnnnnnnnro........",
    ".........ornnnnnnnnnnro.........",
    "..........ornnnnnnnnro..........",
    "............ornnnnro............",
    "..............oooo..............",
    "............ovo..ovo............",
    "............ovo..ovo............",
    "...........ovo...ovo............",
    "...........ovo....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo......ovo..........",
    "..........oo.......ovo..........",
    "...................oo...........",
    "................................"
  ]
});
