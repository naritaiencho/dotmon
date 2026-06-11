// No.147 スザクレア —【伝説】南の空を守る朱雀。炎の尾羽が孔雀のように開く（ほのお）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 147,
  id: "suzakurea",
  name: "スザクレア",
  category: "すざくモンスター",
  desc: "みなみの そらを まもる でんせつの ひのとり。おばねを ひろげると そらが あかね いろに そまる。",
  stage: 9,
  types: ["fire"],
  stats: { hp: 95, atk: 120, def: 75, spd: 115 },
  catchRate: 15,
  evolvesTo: null,
  moves: [
    { name: "すざくのほのお", type: "fire",   power: 90, acc: 80,  effect: "burn" },
    { name: "かえんのおうぎ", type: "fire",   power: 70, acc: 95,  effect: "none" },
    { name: "つばさのまい",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "つつきおとし",   type: "normal", power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#e8432c",
  palette: {
    "o": "#33101a",  // アウトライン（暗い臙脂）
    "r": "#e8432c",  // 朱色の体（テーマ色）
    "s": "#a02418",  // 影の赤
    "f": "#ff8a3a",  // 炎のオレンジ
    "y": "#ffd23d",  // 炎の先・むねの紋
    "g": "#ffb347",  // くちばし・あし
    "w": "#ffffff"   // 目のかがやき
  },
  front: [
    "................................",
    "............oooooooo............",
    ".........ooooyyyyyyoooo.........",
    "........ooyyyyyyyyyyyyoo........",
    "......ooyyyyyffffffyyyyyoo......",
    ".....ooyyyyffffffffffyyyyoo.....",
    ".....oyyyffffrrrrrrffffyyyo.....",
    "....ooyyfffrrrrrrrrrrfffyyoo....",
    "...ooyyfffrroooooooorrfffyyoo...",
    "...ooyyffoggorworrsorrfffyyoo...",
    "...ooyyffoggorworrsorrfffyyoo...",
    "..oyyfffrrrrorrrrrsorrrrfffyyo..",
    "..oyyfffrrrrrorrrsorrrrrfffyyo..",
    "..oooooooooooorrrsooooooooooo...",
    ".....offrrrorrrrrrrssorrrffo....",
    ".....offrrrorrrrrrrssorrrffo....",
    "......offroorrryyrrssoorffo.....",
    ".......ooooorryyyyrssoooooo.....",
    "...........orryyyyrsso..........",
    "...........orrryyrrsso..........",
    "...........orrrrrrrsso..........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............ooooooooo...........",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    "...........ogggo.ogggo..........",
    "...........ooooo.ooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "............oooooooo............",
    ".........ooooyyyyyyoooo.........",
    "........ooyyyyyyyyyyyyoo........",
    "......ooyyyyyffffffyyyyyoo......",
    ".....ooyyyyffffffffffyyyyoo.....",
    ".....oyyyffffrrrrrrffffyyyo.....",
    "....ooyyfffrrrrrrrrrrfffyyoo....",
    "...ooyyfffrroooooooorrfffyyoo...",
    "...ooyyffrrrorrrrssorrfffyyoo...",
    "...ooyyffrrrorrrrssorrfffyyoo...",
    "..oyyfffrrrrorrrrrsorrrrfffyyo..",
    "..oyyfffrrrrrorrrsorrrrrfffyyo..",
    "..oooooooooooorrrsooooooooooo...",
    ".....offrrrorsrrrrrssorrrffo....",
    ".....offrrrorsrrrrrssorrrffo....",
    "......offroorrrrrrrssoorffo.....",
    ".......oooooorrrrrssoooooo......",
    "...........orrrrrrrsso..........",
    "...........orrrrrrrsso..........",
    "...........orrrrrrrsso..........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............ooooooooo...........",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    "...........ogggo.ogggo..........",
    "...........ooooo.ooooo..........",
    "................................",
    "................................"
  ]
});
