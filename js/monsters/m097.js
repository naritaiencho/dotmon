// No.097 ドングリスタ — ドングリ帽子の大リス。しっぽが大木の葉（ノーマル・くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 97,
  id: "dongurisuta",
  name: "ドングリスタ",
  category: "おおりすモンスター",
  desc: "どんぐりの かさを ぼうしに している。おおきな はっぱの しっぽで そらを とぶように かっくうする。",
  stage: 2,
  types: ["normal", "grass"],
  stats: { hp: 68, atk: 72, def: 55, spd: 75 },
  catchRate: 105,
  evolvesTo: null,
  moves: [
    { name: "リーフテール",     type: "grass",  power: 65, acc: 90,  effect: "none" },
    { name: "どんぐりばくだん", type: "grass",  power: 70, acc: 85,  effect: "none" },
    { name: "とっしん",         type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "このはがくれ",     type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c87838",
  palette: {
    "o": "#38200e",  // アウトライン（暗茶）
    "r": "#c87838",  // メインのオレンジ茶（テーマ色・ファミリー共通）
    "d": "#96521e",  // 影
    "l": "#e8a96a",  // ハイライト
    "c": "#f6e6c4",  // おなかのクリーム
    "k": "#6b4018",  // どんぐりぼうし
    "g": "#4fae46",  // はっぱのしっぽ
    "e": "#2e7d2e",  // はっぱの影・じく
    "f": "#7fd06a",  // はっぱのハイライト
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・まえば
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............okko..............",
    "..........okkkkkkkkkko..........",
    ".........okkkkkkkkkkkdo...oo....",
    "........oooooooooooooooo.oego...",
    ".........orrrrrrrrrrddo.ogeggo..",
    ".........oroorrrrrroodooggeggo..",
    ".........orworrrrrrowdoofgegggo.",
    ".........orworrrrrrowdofggegggo.",
    ".........orprrccccrprdofggegggo.",
    ".........orrrccwwccrrdofggegggo.",
    ".........orrrccccccrrdofggegggo.",
    "........orrrrrrrrrrrrddoggegggo.",
    "........orrccccccccrrddoggegggo.",
    "........orrccccccccrrddoggeggeo.",
    "........orrccccccccrrddofgeggeo.",
    "........orrccdccccdcrddoggegeo..",
    "........orrccccccccrrddoogegeo..",
    "........orrccdccccdcrddoogeeo...",
    "........orrccccccccrrddo.oeeo...",
    "........orrccccccccrrddo.oeo....",
    ".........orrcccccccrddo.oeo.....",
    ".........orrrrrrrrrrddooeo......",
    ".........oorrrrrrrrrroo.........",
    ".........orrro...orrro..........",
    "........olrrrdo.olrrrdo.........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............okko..............",
    "..........okkkkkkkkkko..........",
    ".........okkkkkkkkkkkdo...oo....",
    "........oooooooooooooooo.oego...",
    ".........orrrrrrrrrrddo.ogeggo..",
    ".........orrrrrrrrrrddooggeggo..",
    ".........olrrrrrrrrrddoofgegggo.",
    ".........olrrrrrrrrrddofggegggo.",
    ".........olrrrrrrrrrddofggegggo.",
    ".........orrrrrrrrrrddofggegggo.",
    ".........orrrrrrrrrrddofggegggo.",
    "........orrrrrrrrrrrrddoggegggo.",
    "........orrdrrrrrrdrrddoggegggo.",
    "........orrdrrrrrrdrrddoggeggeo.",
    "........orrrrrrrrrrrrddofgeggeo.",
    "........orrdrrrrrrdrrddoggegeo..",
    "........orrrrrrrrrrrrddoogegeo..",
    "........orrdrrrrrrdrrddoogeeo...",
    "........orrrrrrrrrrrrddo.oeeo...",
    "........orrrrrrrrrrrrddo.oeo....",
    ".........orrrrrrrrrrddo.oeo.....",
    ".........orrrrrrrrrrddooeo......",
    ".........oorrrrrrrrrroo.........",
    ".........orrro...orrro..........",
    "........olrrrdo.olrrrdo.........",
    "................................",
    "................................",
    "................................"
  ]
});
