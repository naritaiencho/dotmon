// No.095 ハチクイン — 女王バチ。ドレスのような羽と王冠（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 95,
  id: "hachikuin",
  name: "ハチクイン",
  category: "じょおうモンスター",
  desc: "はちみつの しろの じょおう。ドレスのような はねを ひろげて まう すがたは とても ゆうが。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 75, atk: 62, def: 60, spd: 68 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "クインばり",     type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "はちのいちげき", type: "normal", power: 80, acc: 80,  effect: "none" },
    { name: "じょおうのめい", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ロイヤルみつ",   type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#f2c530",
  palette: {
    "o": "#332408",  // アウトライン（暗茶）
    "y": "#f2c530",  // メインの黄（テーマ色）
    "d": "#c79410",  // 影の黄
    "k": "#4a3618",  // しまもよう
    "a": "#cfe4f0",  // ドレスのはね
    "l": "#fae27a",  // ハイライト
    "r": "#e85a5a",  // おうかんのほうせき
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "............oyryryo.............",
    "..........oooooooooooo..........",
    "..........oyyyyyyyyydo..........",
    "..........oyoooyyoooyo..........",
    "..........oywwwyywwwyo..........",
    "..........oywowyywowyo..........",
    "..........oypyyooyypyo..........",
    "..........oyyyyyyyyydo..........",
    "...........oooooooooo...........",
    "........oao..oyyydo..oao........",
    ".......oaao.oyyyyydo.oaao.......",
    "......oaaaookkkkkkkkooaaao......",
    ".....oaaaaooyyyyyyydooaaaao.....",
    ".....oaaaaookkkkkkkkooaaaao.....",
    ".....oaaaaooyyyyyyydooaaaao.....",
    "......oaaaookkkkkkkkooaaao......",
    "......oaaooyyyyyyyyydooaao......",
    ".......oookkkkkkkkkkkkooo.......",
    ".........oyyyyyyyyyyddo.........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........oooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "............oyyyyyo.............",
    "..........oooooooooooo..........",
    "..........oyyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........oyyyyyyyyydo..........",
    "..........oyyyyyyyyydo..........",
    "...........oooooooooo...........",
    "........oao..oyyydo..oao........",
    ".......oaao.oyyyyydo.oaao.......",
    "......oaaaookkkkkkkkooaaao......",
    ".....oaaaaooyyyyyyydooaaaao.....",
    ".....oaaaaookkkkkkkkooaaaao.....",
    ".....oaaaaooyyyyyyydooaaaao.....",
    "......oaaaookkkkkkkkooaaao......",
    "......oaaooyyyyyyyyydooaao......",
    ".......oookkkkkkkkkkkkooo.......",
    ".........oyyyyyyyyyyddo.........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........oooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});
