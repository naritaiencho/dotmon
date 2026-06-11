// No.015 オオダケロン — 森の主の巨大キノコ。傘が何段も重なる（くさ・最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 15,
  id: "oodakeron",
  name: "オオダケロン",
  category: "もりのぬしモンスター",
  desc: "なんびゃくねんも もりを みまもる ぬし。カサの したで あまやどりを すると げんきに なれる。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 110, atk: 70, def: 100, spd: 40 },
  catchRate: 50,
  evolvesTo: null,
  moves: [
    { name: "オオカサおとし", type: "grass",  power: 80, acc: 85,  effect: "none" },
    { name: "ばくはつほうし", type: "grass",  power: 65, acc: 90,  effect: "paralyze" },
    { name: "もりのいのり",   type: "grass",  power: 0,  acc: 100, effect: "heal" },
    { name: "メガずつき",     type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#c8822e",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c8822e",  // カサの茶（テーマ色）
    "s": "#9a5c1c",  // カサの影
    "h": "#eab05c",  // カサのハイライト
    "c": "#f4e2bc",  // じくのクリーム
    "d": "#cdb083",  // じくの影
    "m": "#6aa83e",  // コケの緑
    "w": "#ffffff"   // 白目・もよう
  },
  front: [
    "................................",
    ".............oooooo.............",
    "...........ohhbbbbsso...........",
    "..........ohhbbwwbbsso..........",
    "..........oooooooooooo..........",
    "........ohhbbbbbbbbbssso........",
    ".......ohbbwwbbbbbwwbbsso.......",
    ".......ohbbbbbbbbbbbbbsso.......",
    ".......oooooooooooooooooo.......",
    "....ohhbbbbbbbbbbbbbbbbsssso....",
    "...ohbwwbbbbbbwwbbbbbbwwbssso...",
    "..ohbbbbbbbbbbbbbbbbbbbbssssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "........osccccccccccccso........",
    ".........occowccccowcdo.........",
    ".........occowccccowcdo.........",
    ".........occowccccowcdo.........",
    ".........occcooooooccdo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........ommcccccccmddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    "........occccccccccccddo........",
    "........occccccccccccddo........",
    ".......ommmmcccccccmmmmdo.......",
    "......ommmmmmmmmmmmmmmmmdo......",
    ".....ommmmmmmmmmmmmmmmmmmdo.....",
    ".....oooooooooooooooooooooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".............oooooo.............",
    "...........ohhbbbbsso...........",
    "..........ohhbbbbbbsso..........",
    "..........oooooooooooo..........",
    "........ohhbbbbbbbbbssso........",
    ".......ohbbbbwwbbbbbbbsso.......",
    ".......ohbbbbbbbbbbbbbsso.......",
    ".......oooooooooooooooooo.......",
    "....ohhbbbbbbbbbbbbbbbbsssso....",
    "...ohbbbbbwwbbbbbbbwwbbbssso....",
    "..ohbbbbbbbbbbbbbbbbbbbbssssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "........osccccccccccccso........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........ommcccccccmddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    "........occccccccccccddo........",
    "........occccccccccccddo........",
    ".......ommmmcccccccmmmmdo.......",
    "......ommmmmmmmmmmmmmmmmdo......",
    ".....ommmmmmmmmmmmmmmmmmmdo.....",
    ".....oooooooooooooooooooooo.....",
    "................................",
    "................................"
  ]
});
