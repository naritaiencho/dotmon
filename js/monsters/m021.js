// No.021 カエンケン — 炎のたてがみの精悍な猟犬（ほのお・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 21,
  id: "kaenken",
  name: "カエンケン",
  category: "りょうけんモンスター",
  desc: "やまの えものを ほのおの たてがみを なびかせて おう。はしる はやさは かぜよりも はやいと いわれる。",
  stage: 2,
  types: ["fire"],
  stats: { hp: 58, atk: 78, def: 52, spd: 82 },
  catchRate: 110,
  evolvesTo: { id: "gouenga", level: 34 },
  moves: [
    { name: "かえんキバ",       type: "fire",   power: 55, acc: 95,  effect: "burn" },
    { name: "とっしん",         type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "ほえたける",       type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ファイアラッシュ", type: "fire",   power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#e03a22",
  palette: {
    "o": "#38100a",  // アウトライン（暗赤茶）
    "r": "#e03a22",  // メインの赤（テーマ色）
    "s": "#9e2112",  // 影の赤
    "c": "#ffd9a8",  // マズル・むねのクリーム
    "f": "#ff8c2e",  // たてがみの炎
    "y": "#ffd84a",  // 炎の芯の黄
    "w": "#ffffff"   // 目のハイライト・キバ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    "..........oo........oo..........",
    "..........oro......oro..........",
    ".........oorro....orroo.........",
    ".........orrroooooorrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orroorrrroorro.........",
    ".........orrworrrrworro.........",
    ".........orrrccccccrrro.........",
    ".........orrrccooccrrro.........",
    ".........orrcowccwocrro.........",
    ".........osrrccccccrrso.........",
    ".......ofoooooooooooooofo.......",
    "......offyffffffffffffyffo......",
    ".......ooffoffffffoffoo.........",
    ".........oorrccccrroo..of.......",
    ".........orrrccccrrro.ofo.......",
    ".........orrrccccrrro.oyfo......",
    ".........orrrrrrrrrro.offo......",
    ".........orrrrrrrrrrooffo.......",
    ".........osrrrrrrrrso...........",
    ".........oorrrrrrrroo...........",
    ".........orro....orro...........",
    ".........orro....orro...........",
    ".........orro....orro...........",
    ".........osro....osro...........",
    ".........oooo....oooo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    "..........oo........oo..........",
    "..........oso......oso..........",
    ".........oosso....ossoo.........",
    ".........orrroooooorrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........osrrrrrrrrrsso.........",
    ".........osrrrrrrrrrsso.........",
    ".......ofoooooooooooooofo.......",
    "......offyffffffffffffyffo......",
    ".......ooffoffffffoffoo.........",
    ".........oorrrrrrrroo..of.......",
    ".........orrrrrrrrrro.ofo.......",
    ".........orrrrrrrrrro.oyfo......",
    ".........orrrrsrrrrro.offo......",
    ".........orrrrsrrrrrooffo.......",
    ".........osrrrrrrrrso...........",
    ".........oorrrrrrrroo...........",
    ".........orso....orso...........",
    ".........orso....orso...........",
    ".........orso....orso...........",
    ".........osso....osso...........",
    ".........oooo....oooo...........",
    "................................"
  ]
});
