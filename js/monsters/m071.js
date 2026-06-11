// No.071 ガンザウル — 岩の鎧をまとった恐竜。背中に骨板（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 71,
  id: "ganzauru",
  name: "ガンザウル",
  category: "いわよろいモンスター",
  desc: "いわの よろいを まとい てきの こうげきを はねかえす。せなかの ほねいたは つきの ひかりで そだつ。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 70, atk: 65, def: 85, spd: 40 },
  catchRate: 120,
  evolvesTo: { id: "kyoryuuga", level: 34 },
  moves: [
    { name: "がんせきパンチ", type: "rock",   power: 55, acc: 95,  effect: "none" },
    { name: "あばれずつき",   type: "normal", power: 60, acc: 90,  effect: "none" },
    { name: "ほねいたガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いわなだれ",     type: "rock",   power: 65, acc: 85,  effect: "none" }
  ],
  themeColor: "#d8a048",
  palette: {
    "o": "#2c1c0c",  // アウトライン（暗茶）
    "a": "#d8a048",  // メインの琥珀色（テーマ色）
    "s": "#a07028",  // 影
    "l": "#f0d088",  // ハイライト
    "b": "#ece0c0",  // 骨板・きば
    "g": "#9a8f78",  // 岩の鎧
    "d": "#6b6253",  // 岩の影
    "k": "#6c4418",  // ひび模様
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oo.oo..............",
    "............obboobbo............",
    "............oooooooo............",
    "...........ollllaaaao...........",
    "...........olaaaaaaao...........",
    "...........oaooaaooao...........",
    "...........oawwaawwao...........",
    "...........oaowaaowao...........",
    "..........oaaaaaaaaso...........",
    "..........oaoboobaaso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    ".......o.olaaaaaaaaaaso.o.......",
    "......obooaaggggggggasoobo......",
    "......obooagglggggggasoobo......",
    "......obooagggggggggasoobo......",
    "......oaooaggkgggkggasooso......",
    "......oaooaggggdgggdasooso......",
    "......ooooaagggggddaasoooo......",
    ".........oaaaaaaaaaaasooo.......",
    ".........oaaaaaaaaasssoaso......",
    ".........oooooooooooooooo.......",
    "..........oaaso..oaaso..........",
    "..........oaaso..oaaso..........",
    ".........obaaso..obaaso.........",
    ".........oooooo..oooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oo.oo..............",
    "............obboobbo............",
    "............oooooooo............",
    "...........olaaaaaaao...........",
    "...........olaaaaaaao...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaasso...........",
    "...........oaaaaaasso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    ".......o.olaaaaaaaaaaso.o.......",
    "......obooaaaaabbaaaasoobo......",
    "......obooaaaabbbbaaasoobo......",
    "......obooaaaaabbaaaasoobo......",
    "......oaooaaaaabbaaaasooso......",
    "......oaooaaaabbbbaaasooso......",
    "......ooooaaaaabbaaaasoooo......",
    ".........oaaaaaaaaaaasooo.......",
    ".........oaaaaaaaaasssoaso......",
    ".........oooooooooooooooo.......",
    "..........oasso..oasso..........",
    "..........oasso..oasso..........",
    ".........oaasso..oaasso.........",
    ".........oooooo..oooooo.........",
    "................................"
  ]
});
