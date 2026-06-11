// No.111 ボチバケラ — 墓地の主。石の体に無数のひび、青い炎（ゴースト・いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 111,
  id: "bochibakera",
  name: "ボチバケラ",
  category: "ぼちぬしモンスター",
  desc: "ふるい ぼちを まもる ぬし。からだの ひびから あおい ほのおが もれて よるの はかばを てらす。",
  stage: 2,
  types: ["ghost", "rock"],
  stats: { hp: 75, atk: 65, def: 100, spd: 45 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "あおびだま",   type: "ghost",  power: 50, acc: 95,  effect: "burn" },
    { name: "ぼせきプレス", type: "rock",   power: 70, acc: 90,  effect: "none" },
    { name: "いわがため",   type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "うらみのいし", type: "ghost",  power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#8099b3",
  palette: {
    "o": "#141e2c",  // アウトライン（暗青灰）
    "g": "#8099b3",  // 石の青灰（テーマ色）
    "d": "#4d6b89",  // 影
    "l": "#b8cdde",  // ハイライト
    "n": "#32485f",  // ひび・ほらあな
    "b": "#4ab8e8",  // あおい炎
    "c": "#aef0fa",  // 炎のしん・目のひかり
    "v": "#5a9e5c"   // コケ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollgggggggdo..........",
    ".........olggggggggggdo.........",
    ".........olggggggngggdo.........",
    ".....b...olgggggngggddo.........",
    "....bc...olggggggggggdo....b....",
    "...bcb...olnnnggggnnndo...bcb...",
    "...bcb...ogncnggggncndo...bcb...",
    "....bb...ognnnggggnnndo...bb....",
    ".........ogggggggggggdo.........",
    ".....ooooogngngnggngdooooo......",
    ".....olgoognnnnnnnnngdoogdo.....",
    ".....olgoogggngggggggdoogdo.....",
    ".....olgooggggngggggddoogdo.....",
    ".....olgoovgggngggggddoogdo.....",
    ".....olgoovvggggggngddoogdo.....",
    "....olggoogvggggggggddooggdo....",
    "....olggooggggggggggddooggdo....",
    "....ooooooggggggggggddoooooo....",
    ".........oooooooooooooo.........",
    ".......olggggggggggggggdo.......",
    ".......olggggggggggggggdo.......",
    ".......olggngggggggngggdo.......",
    ".......olggggggggggggggdo.......",
    ".......ogggggggggggggggdo.......",
    ".......ovgggggggggggggddo.......",
    ".......oooooooooooooooooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollgggggggdo..........",
    ".........olggggggggggdo.........",
    ".........olgggnggggggdo.........",
    ".....b...olggggngggdddo.........",
    "....bc...olggggggggggdo....b....",
    "...bcb...olggggggggggdo...bcb...",
    "...bcb...olgggnggggggdo...bcb...",
    "....bb...olggggngggggdo...bb....",
    ".........ogggggnggggddo.........",
    ".....ooooogggggggngggdooooo.....",
    ".....olgoogggggggggnggdoogdo....",
    ".....olgoovggggggggggdoogdo.....",
    ".....olgoovvggggggggddoogdo.....",
    ".....olgoogvgggngggggddoogdo....",
    ".....olgooggggggggggddoogdo.....",
    "....olggooggggngggggddooggdo....",
    "....olggooggggggggggddooggdo....",
    "....ooooooggggggggggddoooooo....",
    ".........oooooooooooooo.........",
    ".......olggggggggggggggdo.......",
    ".......olggggggggggggggdo.......",
    ".......olgngggggggggnggdo.......",
    ".......olggggggggggggggdo.......",
    ".......ogggggggggggggggdo.......",
    ".......ovgggggggggggggddo.......",
    ".......oooooooooooooooooo.......",
    "................................"
  ]
});
