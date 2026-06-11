// No.148 ライガロス —【伝説】雷雲を駆ける雷狼。体に稲妻の紋様（でんき）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 148,
  id: "raigarosu",
  name: "ライガロス",
  category: "らいろうモンスター",
  desc: "らいうんを かけぬける でんせつの おおかみ。からだの いなずまもようは おこると まばゆく ひかる。",
  stage: 9,
  types: ["electric"],
  stats: { hp: 90, atk: 110, def: 70, spd: 130 },
  catchRate: 15,
  evolvesTo: null,
  moves: [
    { name: "らいめいキバ",     type: "electric", power: 85, acc: 90,  effect: "paralyze" },
    { name: "いなずまダッシュ", type: "electric", power: 65, acc: 100, effect: "none" },
    { name: "あらしごえ",       type: "normal",   power: 0,  acc: 100, effect: "atk_down" },
    { name: "しっぷうづめ",     type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#f5d028",
  palette: {
    "o": "#1e1a2e",  // アウトライン（暗い藍）
    "y": "#f5d028",  // 雷光イエロー（テーマ色）
    "d": "#c49a18",  // 影
    "m": "#fcef8a",  // たてがみの淡い光
    "w": "#ffffff",  // キバ・かがやき
    "n": "#34386e",  // 稲妻の紋様（藍）
    "c": "#59e0f0"   // 目の電光
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".............o...o...o..........",
    "....oo..oo..omo.omo.omo.........",
    "...oyyooyyo.omo.omo.omo.........",
    "...oyyyyyyyommmmmmmmmmmo..oo....",
    "..oyyyyyyyyommmmmmmmmmmmo.oyo...",
    ".oyyocyyyyyommmmmmmmmmmmo..oyyo.",
    "oyyyocyyyyyommmmmmmmmmmmo..oyyo.",
    "oyyyyyyyyyyommmmmmmmmmmmo.oyyo..",
    "oywooyyyyyyommmmmmmmmmmo..oyyo..",
    ".ooooyyyyyyymmmmmmmmmmmoooooyo..",
    "....oyyyyyyyyyyyyyyyyyyddddoo...",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "...oyyyynnyyynnyyynnyyydddo.....",
    "...oyyynnyyynnyyynnyyyydddo.....",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "....oyyyyyyyyyyyyyyyyyydddo.....",
    ".....oyydooooooooooooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oooo.oooooyyddo......",
    "....oyyydo..........oyyyddo.....",
    "....oyyydo..........oyyyddo.....",
    "....oooooo..........ooooooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".............o...o...o..........",
    "............omo.omo.omo.........",
    ".........oo.omo.omo.omo.oo......",
    "........ommmmmmmmmmmmmmmo.......",
    ".......ommmmmmmmmmmmmmmmmo......",
    "......ommmmoyyyyyyyyommmmo......",
    "......ommmmoyyyyyyyyommmmo......",
    "......ommmmoyyyyyyyyommmmo.oo...",
    "......ommmmoyyyyyyyyommmmoyyo...",
    "......ommmmoyyyyyyyyommmmoyyo...",
    "..........oyyyyyyyyyyo...oyyo...",
    "..........oyyyyyyyyyyyyyyyo.....",
    "..........oyyyyyyyyyyydo........",
    "..........oyynnyyynnyyddo.......",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyooooooyyddo........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    ".........oyyddo..oyyddo.........",
    ".........oooooo..oooooo.........",
    "................................",
    "................................"
  ]
});
