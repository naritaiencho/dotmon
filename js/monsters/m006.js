// No.006 ゴウカオウ — 業火を背負う巨大なクマの王。肩から火柱（カエングマの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 6,
  id: "goukaou",
  name: "ゴウカオウ",
  category: "ごうかモンスター",
  desc: "かたから ふきあげる ひばしらは そらを こがす。いかりが たかまるほど ほのおは しろく なる。",
  stage: 3,
  types: ["fire"],
  stats: { hp: 96, atk: 110, def: 80, spd: 54 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "ごうかのツメ",   type: "fire",   power: 80, acc: 90,  effect: "none" },
    { name: "おうじゃパンチ", type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "ひばしらガード", type: "fire",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ヘルファイア",   type: "fire",   power: 90, acc: 75,  effect: "burn" }
  ],
  themeColor: "#b3512a",
  palette: {
    "o": "#33180e",  // アウトライン（焦げ茶）
    "b": "#b3512a",  // メインの赤茶（テーマ色）
    "d": "#823517",  // 影の赤茶
    "l": "#d97f4a",  // ハイライト
    "m": "#f2cf9a",  // マズルとおなかのクリーム
    "f": "#ff8c28",  // 炎オレンジ
    "y": "#ffd84e",  // 炎イエロー
    "w": "#ffffff"   // 白目・キバ・ツメ
  },
  front: [
    "...o........................o...",
    "..oyo......................oyo..",
    "..ofyo....................oyfo..",
    "..offyo...ooo......ooo..oyffo...",
    "..offyo..oobooooooooboo.oyffo...",
    "..offyo..obllbbbbbbbddo.oyffo...",
    "..ofyyo..obboobbbbooddo.oyyfo...",
    "..offyo..obbowbbbbowddo.oyffo...",
    "..ofyyo..obbowbbbbowddo.oyyfo...",
    "..offyo..obmmmmmmmmmddo.oyffo...",
    "..ofyyo..obmmoooommmddo.oyyfo...",
    "..offyo..obmwmmmmwmmddo.oyffo...",
    "..ofyyo..obmmmmmmmmmddo.oyyfo...",
    "..offyo..oooooooooooooo.oyffo...",
    "..offyoobbbbbbbbbbbbbdddooyffo..",
    ".....obbbbbbbbbbbbbbbbddddo.....",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...owwwoobbmmmmmmmmbbddoowwwo...",
    "........obbmmmmmmmmbbddo........",
    "........obbmmmmmmmmbbddo........",
    "........obbbmmmmmmbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbdoooooooobddo........",
    "........obbdo......obddo........",
    "........obbdo......obddo........",
    ".......olbbdo.....olbddo........",
    ".......oooooo.....oooooo........"
  ],
  back: [
    "...o........................o...",
    "..oyo......................oyo..",
    "..ofyo....................oyfo..",
    "..offyo...ooo......ooo..oyffo...",
    "..offyo..oobooooooooboo.oyffo...",
    "..offyo..obllbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..oooooooooooooo.oyffo...",
    "..offyoobbbbbbbbbbbbbdddooyffo..",
    ".....obbbbbbbbbbbbbbbbddddo.....",
    "...obbdoobboffyyffobbddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdoobboffyyffobbddoobddo...",
    "...obbdoobbbofyyfobbdddoobddo...",
    "...obbdoobbbboffobbbdddoobddo...",
    "........obbbbboobbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbdoooooooobddo........",
    "........obbdo......obddo........",
    "........obbdo......obddo........",
    ".......obbbdo.....obbddo........",
    ".......oooooo.....oooooo........"
  ]
});
