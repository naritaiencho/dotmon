// No.126 ドラガケン — 崖の主の竜。背中が岩盤（ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 126,
  id: "doragaken",
  name: "ドラガケン",
  category: "がけぬしモンスター",
  desc: "がけの ぬしと よばれる りゅう。せなかの がんばんは てきの こうげきを はねかえすほど かたい。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 72, atk: 66, def: 78, spd: 54 },
  catchRate: 110,
  evolvesTo: { id: "gandoragon", level: 34 },
  moves: [
    { name: "ドラゴクロー",   type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "いわばんタックル", type: "rock",   power: 55, acc: 100, effect: "none" },
    { name: "がんばんガード",  type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "りゅうのほうこう", type: "dragon", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#d96a22",
  palette: {
    "o": "#38180c",  // アウトライン（焦げ茶）
    "r": "#d96a22",  // メインのオレンジ
    "d": "#a84812",  // 影
    "l": "#ffb05e",  // ハイライト
    "c": "#ffdda6",  // おなか・ツノ・つめ
    "w": "#ffffff",  // 白目・キバ
    "g": "#9c9aa8",  // 岩盤グレー
    "h": "#686673"   // 岩盤の影
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......oo.............oo........",
    ".......occo....gg....occo.......",
    "........occo..oggo..occo........",
    "........oocooooggoooocoo........",
    ".......orllrrrrrrrrrrrrdo.......",
    ".......orlrrrrrrrrrrrrrdo.......",
    ".......orroorrrrrrroorrdo.......",
    ".......orrwworrrrrrowwrdo.......",
    ".......orrwworrrrrrowwrdo.......",
    ".......odrrrccccccccrrddo.......",
    "........odrcowooowocrddo........",
    ".........oodrrrrrrrdoo..........",
    "......oo.orrrrrrrrrrdo.oo.......",
    ".....oggoorrrrrrrrrrdooggo......",
    ".....oggoorccccccccrdooggo......",
    ".....ohgoorccccccccrdoogho......",
    "......ooorrccccccccrrdooo.......",
    "......oroorccccccccrdooro.......",
    ".....occoorccccccccrdoocco......",
    "........orrccccccrrdo.....oo....",
    "........orrccccccrrdo....orlo...",
    "........orrrccccrrrdo...orrdo...",
    "........odrrrrrrrrdoo.oorrddo...",
    ".......oorrrdo..oorrrdo.........",
    ".......orrrdo....orrrdo.........",
    ".......orrrdo....orrrdo.........",
    "......occcrdo...occcrdo.........",
    ".......ooooo.....ooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.............oo........",
    ".......occo..........occo.......",
    "........occo........occo........",
    "........oocoooooooooocoo........",
    ".......orlrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......odrrrrrrrrrrrrrddo.......",
    ".......odrrrrrrrrrrrrrddo.......",
    "........odrrrrrrrrrrddo.........",
    ".........oodrrrrrrrdoo..........",
    "......oo.oggggggggggdo.oo.......",
    ".....oggooggggggggggdooggo......",
    ".....oggooghhgggghhgdooggo......",
    ".....ohgooggggggggggdoogho......",
    "......oooogghhgghhggdoooo.......",
    "......orooggggggggggdooro.......",
    ".....occooghhgggghhgdoocco......",
    "........ogggggggggrdo.....oo....",
    "........orrggggggrrdo....orlo...",
    "........orrrggggrrrdo...orrdo...",
    "........odrrrrrrrrdoo.oorrddo...",
    ".......oorrrdo..oorrrdo.........",
    ".......orrrdo....orrrdo.........",
    ".......orrddo....orrddo.........",
    "......odrrrdo...odrrrdo.........",
    ".......ooooo.....ooooo..........",
    "................................"
  ]
});
