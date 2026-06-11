// No.005 カエングマ — 背中に炎が灯った二足歩行の若グマ（ヒグマルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 5,
  id: "kaenguma",
  name: "カエングマ",
  category: "ほむらモンスター",
  desc: "せなかの ほのおは おこると たかく もえあがる。はちみつより からい きのみが だいこうぶつ。",
  stage: 2,
  types: ["fire"],
  stats: { hp: 70, atk: 76, def: 56, spd: 52 },
  catchRate: 120,
  evolvesTo: { id: "goukaou", level: 34 },
  moves: [
    { name: "かえんづめ",     type: "fire",   power: 60, acc: 95,  effect: "none" },
    { name: "くまパンチ",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "せなかのほのお", type: "fire",   power: 0,  acc: 100, effect: "atk_up" },
    { name: "ヒートハッグ",   type: "fire",   power: 70, acc: 90,  effect: "burn" }
  ],
  themeColor: "#c05a2e",
  palette: {
    "o": "#33180e",  // アウトライン（焦げ茶）
    "b": "#c05a2e",  // メインの赤茶（テーマ色）
    "d": "#8f3c1c",  // 影の赤茶
    "l": "#e08a52",  // ハイライト
    "m": "#f2cf9a",  // マズルとおなかのクリーム
    "f": "#ff8c28",  // 炎オレンジ
    "y": "#ffd84e",  // 炎イエロー
    "w": "#ffffff"   // 白目・ツメ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "......o...ooo......ooo...o......",
    ".....oyo..omo......omo..oyo.....",
    "....ofyo.oooooooooooo.ofyo......",
    "....ofyoobllbbbbbbbbbddoofyo....",
    "....ofyoobboobbbboobbddoofyo....",
    "....ofyoobbowbbbbowbbddoofyo....",
    "....ofyoobbowbbbbowbbddoofyo....",
    "....offoobbmmmmmmmmbbddooffo....",
    ".....oo.obbmmmoommmbbddo.oo.....",
    "........obbmwmmmmwmbbddo........",
    "........obbmmmmmmmmbbddo........",
    ".........oooooooooooooo.........",
    ".........obbbbbbbbbbddo.........",
    "......oboobbbmmmmmmbddoodo......",
    "......oboobbbmmmmmmbddoodo......",
    "......oboobbbmmmmmmbddoodo......",
    "......owoobbbmmmmmmbddoowo......",
    ".........obbbmmmmmmbddo.........",
    ".........obbbmmmmmmbddo.........",
    ".........obbbbmmmmbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbdoooooobddo.........",
    ".........obbdo....obddo.........",
    ".........obbdo....obddo.........",
    "........olbbdo...olbddo.........",
    "........oooooo...oooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........ooo......ooo..........",
    "..........obo......obo..........",
    "........oooooooooooooooo........",
    "........obllbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........oooooooooooooooo........",
    ".........obbboobbobbddo.........",
    ".........obboffyyfobddo.........",
    "......obooboffyyyyfoddoodo......",
    "......obooboffyyyyfoddoodo......",
    "......obooboffyyyyfoddoodo......",
    "......oooobboffyyfobddoooo......",
    ".........obbbofffobbddo.........",
    ".........obbbbooobbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbdoooooobddo.........",
    ".........obbdo....obddo.........",
    ".........obbdo....obddo.........",
    "........obbbdo...obbddo.........",
    "........oooooo...oooooo.........",
    "................................"
  ]
});
