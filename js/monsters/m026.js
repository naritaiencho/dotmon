// No.026 トウロウガ — 古い石灯籠に宿った炎の霊。青白い炎が混ざる（ほのお/ゴースト・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 26,
  id: "tourouga",
  name: "トウロウガ",
  category: "とうろうモンスター",
  desc: "ふるびた いしどうろうに ほのおの れいが やどった すがた。あおじろい ひが まざると きけんの しらせ。",
  stage: 2,
  types: ["fire", "ghost"],
  stats: { hp: 64, atk: 78, def: 58, spd: 75 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "とうろうフレア", type: "fire",  power: 70, acc: 90,  effect: "burn" },
    { name: "あおびだま",     type: "ghost", power: 55, acc: 95,  effect: "none" },
    { name: "ゆらめくかげ",   type: "ghost", power: 0,  acc: 100, effect: "spd_down" },
    { name: "こいしなげ",     type: "rock",  power: 40, acc: 100, effect: "none" }
  ],
  themeColor: "#f0a02c",
  palette: {
    "o": "#241a14",  // アウトライン（墨色）
    "g": "#8a8078",  // 石の灰色
    "h": "#b0a89c",  // 石のハイライト
    "k": "#56504a",  // 石の影
    "a": "#f0a02c",  // ともしびのあかり（テーマ色）
    "y": "#ffe06a",  // 炎の芯
    "f": "#ff8c28",  // 炎のオレンジ
    "b": "#8ed8f0"   // あおじろい炎
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............offyfo.............",
    "..............oggo..............",
    "............ohhggggko...........",
    ".........ohhhggggggggkko........",
    ".......ohhhggggggggggggkko......",
    ".......ooooooooooooooooooo......",
    "..........ogggggggggggo.........",
    "....oo....ogaaagggaaago...oo....",
    "...obbo...ogayagggayago..obbo...",
    "...obbo...ogaaagggaaago..obbo...",
    "....oo....oggaoaoaoaggo...oo....",
    "..........ooooooooooooo.........",
    ".........oggggggggggggko........",
    ".........okkkkkkkkkkkkko........",
    "............oggggkko............",
    "............ogkggkko............",
    "............oggggkko............",
    "............ogggkkko............",
    "..........ohgggggggggko.........",
    ".........ohggggggggggkko........",
    ".........oggggggggggkkko........",
    ".........ooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............offyfo.............",
    "..............oggo..............",
    "............ohhggggko...........",
    ".........ohhhggggggggkko........",
    ".......ohhhggggggggggggkko......",
    ".......ooooooooooooooooooo......",
    "..........ogggggggggggo.........",
    "....oo....oggggggggggko...oo....",
    "...obbo...ogggakgggggko..obbo...",
    "...obbo...oggggakggggko..obbo...",
    "....oo....oggggggggggko...oo....",
    "..........ooooooooooooo.........",
    ".........oggggggggggggko........",
    ".........okkkkkkkkkkkkko........",
    "............oggggkko............",
    "............oggkgkko............",
    "............oggggkko............",
    "............ogggkkko............",
    "..........ohgggggggggko.........",
    ".........ohggggggggggkko........",
    ".........oggggggggggkkko........",
    ".........ooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});
