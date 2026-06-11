// No.133 シシマイガ — 命が宿った獅子舞。緑の布が体（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 133,
  id: "shishimaiga",
  name: "シシマイガ",
  category: "ししまいモンスター",
  desc: "まつりの よる いのちが やどった ししまい。あたまを かまれた こどもは げんきに そだつと いう。",
  stage: 0,
  types: ["normal", "ghost"],
  stats: { hp: 78, atk: 82, def: 65, spd: 55 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "ガブリヘッド", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "たたりまい",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "まいおどり",   type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ぬのつむじ",   type: "ghost",  power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#d8382e",
  palette: {
    "o": "#2a1418",  // アウトライン（暗赤）
    "r": "#d8382e",  // あたまの赤
    "s": "#9c2020",  // 赤の影
    "g": "#3a9c50",  // ぬのの緑
    "l": "#7fd890",  // ぬののハイライト
    "e": "#2a6e3a",  // 緑の影
    "y": "#f0c040",  // きんの飾り
    "w": "#ffffff",  // 白目・は・まゆ
    "k": "#401818"   // くちの中の暗色
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    ".........oyyo......oyyo.........",
    "........ooyyoooooooooyyoo.......",
    "......oorrrrrrrrrrrrrrrroo......",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orrrrrrrrrrrrrrrrrrrro.....",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orwowrrrrryyrrrrrwowro.....",
    ".....orwwwrrrroyyorrrrwwwro.....",
    ".....orrroooooooooooooorrro.....",
    ".....orrowwwwwwwwwwwwwworro.....",
    ".....orrokkkkkkkkkkkkkkorro.....",
    ".....orrroooooooooooooorrro.....",
    ".....orryyyyyyyyyyyyyyyyrro.....",
    "......oooooooooooooooooooo......",
    "........oggggggggggggggeo.......",
    "........olggggggggggggeeo.......",
    "........olggyyggggyyggeeo.......",
    "........olggggggggggggeeo.......",
    "........ogggggggggggggeeo.......",
    ".......ogggggggggggggggeeo......",
    ".......olggggggggggggggeeo......",
    ".......oggeeggeeggeeggeego......",
    "........oo..oo..oo..oo..oo......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    ".........oyyo......oyyo.........",
    "........ooyyoooooooooyyoo.......",
    "......oorrrrrrrrrrrrrrrroo......",
    ".....orrrrrrrrrrrrrrrrrrrro.....",
    ".....orryyrrrrrrrrrrrryyrro.....",
    ".....orrryyrrrrrrrrrryyrrro.....",
    ".....orrrryyrrrrrrrryyrrrro.....",
    ".....orrrrryyrrrrrryyrrrrro.....",
    ".....orrrrrryyrrrryyrrrrrro.....",
    ".....orrrrrrryyrryyrrrrrrro.....",
    ".....orrrrrrrryyyyrrrrrrrro.....",
    ".....osrrrrrrrryyrrrrrrrrso.....",
    ".....osrrrrrrrrrrrrrrrrrsso.....",
    ".....orryyyyyyyyyyyyyyyyrro.....",
    "......oooooooooooooooooooo......",
    "........oggggggggggggggeo.......",
    "........olgggggyyyygggeeo.......",
    "........olgggyygggyyggeeo.......",
    "........olgggyygyyggggeeo.......",
    "........oggggyyyyggggggeo.......",
    ".......ogggggggggggggggeeo......",
    ".......olggggggggggggggeeo......",
    ".......oggeeggeeggeeggeego......",
    "........oo..oo..oo..oo..oo......",
    "................................",
    "................................"
  ]
});
