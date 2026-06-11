// No.127 ガンドラゴン — 山そのものの巨竜。背に山脈、目が溶岩色（ドラゴン/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 127,
  id: "gandoragon",
  name: "ガンドラゴン",
  category: "さんみゃくモンスター",
  desc: "やまが うごきだしたと まちがえられる きょだいな りゅう。めは ようがんのように あかく もえる。",
  stage: 3,
  types: ["dragon", "rock"],
  stats: { hp: 95, atk: 90, def: 102, spd: 48 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "ドラゴバースト", type: "dragon", power: 80, acc: 85,  effect: "none" },
    { name: "ヤマオロシ",     type: "rock",   power: 65, acc: 95,  effect: "none" },
    { name: "マグマブレス",   type: "fire",   power: 70, acc: 90,  effect: "burn" },
    { name: "やまごもり",     type: "normal", power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#c75d1a",
  palette: {
    "o": "#38180c",  // アウトライン（焦げ茶）
    "r": "#c75d1a",  // メインのオレンジ
    "d": "#94400e",  // 影
    "l": "#ffb05e",  // ハイライト
    "c": "#ffdda6",  // おなか・キバ
    "g": "#9c9aa8",  // 山脈グレー
    "h": "#686673",  // 山脈の影
    "w": "#ffffff",  // 雪・キバ
    "m": "#ff5836"   // 溶岩色の目
  },
  front: [
    "..............oo................",
    ".............owwo...............",
    ".............owwo...............",
    "....oo......ogggo......oo.......",
    "...owwo.....ogggggo...owwo......",
    "...ogggo...oggghhggo..ogggo.....",
    "..oggggo..oggghhhggo..oggggo....",
    "..ogghggo.ogghhhhggo.ogghggo....",
    "..ohhgoooooooooooooooooooghho...",
    "..ohgoorrrrrrrrrrrrrrrrrdoogho..",
    ".....orrooorrrrrrrrooorrddo.....",
    ".....orrmmworrrrrrowmmrrddo.....",
    ".....orrmmmorrrrrrommmrrddo.....",
    ".....odrrrrrrrrrrrrrrrrrddo.....",
    ".....odrccccccccccccccrrddo.....",
    ".....oodcowocccccccowocddoo.....",
    ".......oodccccccccccccdoo.......",
    "........oodrrrrrrrrrrdoo........",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    "...oorrrrrrrrrrrrrrrrrrrrrdoo...",
    "...orrccccccccccccccccccrrddo...",
    "...orrccccccccccccccccccrrddo...",
    "...orrccccccccccccccccccrrddo...",
    "...oorrccccccccccccccccrrrdoo...",
    "....oorrrrccccccccccrrrrddoo....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....orrrrdo......orrrrdo.......",
    ".....orrrrdo......orrrrdo.......",
    ".....orrrrdo......orrrrdo.......",
    "....occrrrdo.....occrrrdo.......",
    "....occcrddo.....occcrddo.......",
    ".....oooooo.......oooooo........"
  ],
  back: [
    "..............oo................",
    ".............owwo...............",
    ".............owwo...............",
    "....oo......ogggo......oo.......",
    "...owwo.....ogggggo...owwo......",
    "...ogggo...oggghhggo..ogggo.....",
    "..oggggo..oggghhhggo..oggggo....",
    "..ogghggo.ogghhhhggo.ogghggo....",
    "..ohhgoooooooooooooooooooghho...",
    "..ohgoogggggggggggggggggdoogho..",
    ".....ogggghhggggghhgggggddo.....",
    ".....ogggggggggggggggggggdo.....",
    ".....oghhgggggghhgggghhggdo.....",
    ".....odgggggggggggggggggddo.....",
    "....oorrgggggggggggggggrrdoo....",
    "...oorrrgggggggggggggggrrrdoo...",
    "...orrrrrgggggggggggggrrrrddo...",
    "...orrrrrrgggggggggggrrrrrddo...",
    "...orrrrrrrrrrrrrrrrrrrrrrddo...",
    "...oorrrrrrrrrrrrrrrrrrrrrdoo...",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....orrrrdo.orrrrdo.orrrrdo....",
    ".....orrrrdo.orrddo..orrrrdo....",
    ".....orrrrdo..orddo..orrrrdo....",
    ".....orrrrdo..oldo...orrrrdo....",
    ".....orrrrdo.........orrrrdo....",
    "....odrrrrdo........odrrrrdo....",
    "....odrrrddo........odrrrddo....",
    ".....oooooo..........oooooo....."
  ]
});
