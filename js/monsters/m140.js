// No.140 ユウレイセン — 霧をまとう幽霊船。船首に顔がある（ゴースト/みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 140,
  id: "yuureisen",
  name: "ユウレイセン",
  category: "ゆうれいモンスター",
  desc: "つきのない よる きりの うみに あらわれる。せんしゅの かおが わらった とき ふねは もう もどれない。",
  stage: 2,
  types: ["ghost", "water"],
  stats: { hp: 70, atk: 60, def: 65, spd: 75 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ゴーストほう", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "しおなだれ",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "のろいのきり", type: "water",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "いかりおとし", type: "normal", power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#3a6ea8",
  palette: {
    "o": "#101828",  // アウトライン（夜の紺）
    "b": "#3a6ea8",  // 船体の青（テーマ色）
    "n": "#24385c",  // 船体の影
    "l": "#6e9ed0",  // ハイライト
    "c": "#cfe2f2",  // ボロボロの帆
    "t": "#8fb4d4",  // 帆の影
    "w": "#ffffff",  // 白目
    "e": "#a0f0ff"   // れいのひかり・きり
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........occ........occ........",
    "..........o..........o..........",
    "......ooooooooo..ooooooooo......",
    "......occcoccco..occcoccco......",
    "......occcoccco..occcoccco......",
    "......ocncoctco..octcocnco......",
    "......occcoccco..occcoccco......",
    "......oco.o.co....ocoo.co.......",
    ".......o....o.....o....o........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "....oooooooooooooooooooooooo....",
    "...oblbbbbbbbbbbbbbbbbbnnnno....",
    "...oblbbbbbwwwbbbbwwwbbnnnno....",
    "...oblbbbbbwewbbbbwewbbnnnno....",
    "...obbbbbbbowwbbbbowwbbnnnno....",
    "...obbbbbbbbbbbbbbbbbbbnnnno....",
    "...obbboobooboobooboobbnnnno....",
    "....obbbbbbbbbbbbbbbbnnnnno.....",
    ".....obbbbbbbbbbbbbbnnnnno......",
    "......ooooooooooooooooooo.......",
    ".......ee...eee....ee....ee.....",
    ".....ee....ee.....eee....ee.....",
    "......e.....e......e......e.....",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........occ........occ........",
    "..........o..........o..........",
    "......ooooooooo..ooooooooo......",
    "......occcoccco..occcoccco......",
    "......occcoccco..occcoccco......",
    "......octcocnco..ocncoctco......",
    "......occcoccco..occcoccco......",
    "......oco.o.co....ocoo.co.......",
    ".......o....o.....o....o........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "....oooooooooooooooooooooooo....",
    "...oblbbbbbbbbbbbbbbbbbnnnno....",
    "...oblbnbbbbbbnbbbbbbnbnnnno....",
    "...oblbbbeebbbbbeebbbbbnnnno....",
    "...obbbbbeebbbbbeebbbbbnnnno....",
    "...obbbnbbbbbbnbbbbbbnbnnnno....",
    "...obbbbbbbbbbbbbbbbbbbnnnno....",
    "....obbbbbbbbbbbbbbbbnnnnno.....",
    ".....obbbbbbbbbbbbbbnnnnno......",
    "......ooooooooooooooooooo.......",
    ".......ee...eee....ee....ee.....",
    ".....ee....ee.....eee....ee.....",
    "......e.....e......e......e.....",
    "................................",
    "................................",
    "................................"
  ]
});
