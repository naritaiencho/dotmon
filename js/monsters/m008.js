// No.008 ナミガメス — 甲羅に波模様が出た青いウミガメ。ヒレが大きい（プカガメの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 8,
  id: "namigamesu",
  name: "ナミガメス",
  category: "おおなみモンスター",
  desc: "おおなみの ひに うまれた こだけが こうらに なみもようを もつと いわれる。およぎは いちりゅう。",
  stage: 2,
  types: ["water"],
  stats: { hp: 72, atk: 58, def: 84, spd: 46 },
  catchRate: 110,
  evolvesTo: { id: "taikaizaa", level: 33 },
  moves: [
    { name: "うずしおスピン", type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "ヒレビンタ",     type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "なみのたて",     type: "water",  power: 0,  acc: 100, effect: "def_up" },
    { name: "なみがしら",     type: "water",  power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a9bd8",
  palette: {
    "o": "#142840",  // アウトライン（濃紺）
    "b": "#4a9bd8",  // メインの青（テーマ色・肌）
    "d": "#3470ad",  // 影の青
    "l": "#aadcf2",  // ハイライト・波もよう
    "s": "#2e62b4",  // 甲羅の濃青
    "h": "#4a86d2",  // 甲羅の中間色
    "m": "#f2e6c2",  // おなかのクリーム
    "w": "#ffffff"   // 白目・なみの あわ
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
    "................................",
    "............oooooooo............",
    "..........obllbbbbbbdo..........",
    "..........obbowbbowbdo..........",
    "..........obbowbbowbdo..........",
    "..........obbbbbbbbddo..........",
    "..........obboooobbddo..........",
    "..........obbbbbbbbddo..........",
    "...........obbbbbbddo...........",
    ".........osssssssssssso.........",
    ".....obboosmmmmmmmmmmsoobdo.....",
    "....obbboosmmmmmmmmmmsoobbdo....",
    "....obbboosmmmommommmsoobbdo....",
    "....obbboosmmmmmmmmmmsoobbdo....",
    ".....obboosmmmmmmmmmmsoobdo.....",
    "......oboosmmmmmmmmmmsooodo.....",
    ".........osmmmmmmmmmmso.........",
    ".........osssssssssssso.........",
    ".........oooooooooooooo.........",
    "..........obbdo..obbdo..........",
    "..........obbdo..obbdo..........",
    ".........olbbdo.olbbdo..........",
    ".........oooooo.oooooo..........",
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
    "................................",
    "............oooooooo............",
    "...........obllbbbbdo...........",
    "...........obbbbbbbdo...........",
    "...........obbbbbbbdo...........",
    "...........ooooooooo............",
    ".........osssssssssssso.........",
    "........osssssssssssssso........",
    ".......ossssssssssssssssso......",
    "...obboosssssllwlsssssshoobdo...",
    "...obboosssllssllsssssshoobdo...",
    "...obboossllssssssllssshoobdo...",
    "...obboosllssssssssllsshoobdo...",
    "...obboosssssssssssssllhoobdo...",
    "....obooossssssssssssshhhoodo...",
    ".......ossssssssssssshhho.......",
    "........osssssssssssshho........",
    ".........osssssssssshho.........",
    ".........oooooooooooooo.........",
    "..........obbdo..obbdo..........",
    "..........obbdo..obbdo..........",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ]
});
