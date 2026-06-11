// No.106 カガミラー — 古鏡の霊。鏡面に違う顔が映っている（ゴースト・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 106,
  id: "kagamiraa",
  name: "カガミラー",
  category: "ふるかがみモンスター",
  desc: "ふるい かがみに すむ レイ。かがみを のぞくと じぶんでは ない だれかの かおが うつると いう。",
  stage: 0,
  types: ["ghost"],
  stats: { hp: 75, atk: 60, def: 95, spd: 55 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "うつしかえし",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "かがみみがき",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "すいこみかがみ", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "ひかりはんしゃ", type: "normal", power: 50, acc: 100, effect: "paralyze" }
  ],
  themeColor: "#9aa2b4",
  palette: {
    "o": "#20242e",  // アウトライン（くろがね）
    "m": "#9aa2b4",  // ぎんのフレーム（テーマ色）
    "s": "#6a7284",  // フレームの影
    "l": "#c8d0dc",  // フレームのハイライト
    "g": "#b8d4e8",  // かがみめんの淡い青
    "b": "#7ea6c4",  // かがみめんの影
    "e": "#3c5064",  // うつりこむ謎の顔
    "w": "#ffffff"   // ひとみのきらめき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..............oooo..............",
    "............oooooooo............",
    "..........olmmmmmmmmso..........",
    ".........olmmoooooommso.........",
    "........olmoggggggggomso........",
    "........ommogggggggbomso........",
    ".......olmoggggggggbbomso.......",
    ".......ommoggggggggbbomso.......",
    ".......ommogeegggeegbboso.......",
    ".......ommogwegggwegbboso.......",
    ".......ommogggggggggbboso.......",
    ".......ommogggggggggbboso.......",
    ".......ommogeeeeeeeebboso.......",
    ".......ommogegegegegbboso.......",
    "........ommogggggbbbomso........",
    "........ommoogggbbboomso........",
    ".........ommoooooooosso.........",
    "..........ommmmsssssso..........",
    "............oooooooo............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    ".............ommsso.............",
    "..........ommmmmmsssso..........",
    "..........oooooooooooo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..............oooo..............",
    "............oooooooo............",
    "..........olmmmmmmmmso..........",
    ".........olmmmmmmmmmmso.........",
    "........olmmmmmmmmmmmmso........",
    "........olmmmssmmssmmmso........",
    ".......olmmsmmssmmsmmmmso.......",
    ".......olmmmsmmmmmmsmmmso.......",
    ".......ommmsmssssmsmmmmso.......",
    ".......ommmsmsmmsmsmmmmso.......",
    ".......ommmsmssssmsmmmmso.......",
    ".......ommmmsmmmmsmmmmmso.......",
    ".......ommmmmssssmmmmmmso.......",
    ".......ommmmmmmmmmmmmmmso.......",
    "........ommmmmmmmmmmmmso........",
    "........ommmmmmmmmmsssso........",
    ".........ommmmmmmmsssso.........",
    "..........ommmmsssssso..........",
    "............oooooooo............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    ".............ommsso.............",
    "..........ommmmmmsssso..........",
    "..........oooooooooooo..........",
    "................................",
    "................................",
    "................................"
  ]
});
