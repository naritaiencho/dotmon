// No.009 タイカイザー — 大海の皇帝ガメ。甲羅から水砲、王冠のようなトサカ（ナミガメスの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 9,
  id: "taikaizaa",
  name: "タイカイザー",
  category: "たいかいモンスター",
  desc: "うみの こうてい と よばれる。こうらの おおづつから うちだす みずの たまは やまも くだく。",
  stage: 3,
  types: ["water"],
  stats: { hp: 90, atk: 76, def: 112, spd: 50 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "うみのたいほう", type: "water",  power: 80, acc: 90,  effect: "none" },
    { name: "こうらクラッシュ", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "しおのよろい",   type: "water",  power: 0,  acc: 100, effect: "def_up" },
    { name: "だいかいしょう", type: "water",  power: 90, acc: 75,  effect: "none" }
  ],
  themeColor: "#3f8fd2",
  palette: {
    "o": "#142840",  // アウトライン（濃紺）
    "b": "#3f8fd2",  // メインの青（テーマ色・肌）
    "d": "#2c6aa8",  // 影の青
    "l": "#aadcf2",  // ハイライト・波もよう
    "s": "#28549c",  // 甲羅の濃紺
    "h": "#4a86d2",  // 甲羅の中間色・水砲
    "m": "#f2e6c2",  // おなかのクリーム
    "y": "#ffd84e",  // 王冠のトサカ",
    "w": "#ffffff"   // 白目・しぶき
  },
  front: [
    ".............o..o..o............",
    "............oyooyooyo...........",
    ".....l.l....oyyyyyyyo...l.l.....",
    "....ooooo..ooooooooooo..ooooo...",
    "....oshho.obllbbbbbbbdo.ohhso...",
    "....oshho.oboobbboobddo.ohhso...",
    "....oshho.obowbbbowbddo.ohhso...",
    "....oshho.obowbbbowbddo.ohhso...",
    "....oshho.obbooobbbbddo.ohhso...",
    "....oshho.obbbbbbbbbddo.ohhso...",
    "....oshho..ooooooooooo..ohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oshhoosmmmmmmmmmshdoohhso...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmommommmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmommommmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....owwdoosmmmmmmmmmshdoowwdo...",
    ".........osmmmmmmmmmshdo........",
    ".........osmmmmmmmmmshdo........",
    ".........ossssssssssshdo........",
    ".........ooooooooooooooo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    "........olbbbdo..olbbddo........",
    "........ooooooo..ooooooo........",
    "................................"
  ],
  back: [
    ".............o..o..o............",
    "............oyooyooyo...........",
    "............oyyyyyyyo...........",
    "...........ooooooooooo..........",
    "...........obbbbbbbbdo..........",
    "...........obbbbbbbbdo..........",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..ooooooooooo..ohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oooooosssssssssssssoooooo...",
    ".......osssssssssssssshhho......",
    "......osssssssssssssssshhho.....",
    "......ossssssllwlsssssshhho.....",
    "......ossssllssllsssssshhho.....",
    "......osssllssssssllssshhho.....",
    "......ossllssssssssllsshhho.....",
    "......osssssssssssssllshhho.....",
    "......osssssssssssssssshhho.....",
    "......osssssssssssssssshhho.....",
    ".......osssssssssssssshhho......",
    "........osssssssssssshhho.......",
    "........ooooooooooooooooo.......",
    ".........obbbdooboobbddo........",
    ".........obbbdo.o.obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    "........obbbbdo..obbbddo........",
    "........ooooooo..ooooooo........",
    "................................"
  ]
});
