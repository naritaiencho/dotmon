// No.002 リーフェン — 葉のたてがみが生えた若い草ネコ。すらり俊敏（メバエルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 2,
  id: "riifen",
  name: "リーフェン",
  category: "あおばモンスター",
  desc: "もりを かけぬける はやさは いちばん。くびの はっぱは はしるほど みずみずしく かがやく。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 58, atk: 64, def: 48, spd: 88 },
  catchRate: 120,
  evolvesTo: { id: "shinrion", level: 32 },
  moves: [
    { name: "リーフエッジ", type: "grass",  power: 60, acc: 95,  effect: "none" },
    { name: "しっぷうづき", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "かぜがまえ",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "このはあらし", type: "grass",  power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4eb845",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#4eb845",  // メインの緑（テーマ色）
    "d": "#2f8f36",  // 影の緑
    "l": "#a6e87e",  // ハイライト
    "s": "#86e85a",  // たてがみ・耳の葉
    "e": "#2e7a2a",  // 濃い葉・しっぽ
    "c": "#f8efcf",  // 胸のクリーム
    "p": "#f4a9b0",  // ほっぺのピンク
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o........o............",
    ".........oso......oso...........",
    ".........osso....osso...........",
    ".......ooossoooooossooo.........",
    ".......oglgggggggggggdo.oso.....",
    ".......oglggggggggggddooslso....",
    ".......oggowgggggowggdoossseo...",
    ".......oggowgggggowggdoosseeo...",
    ".......ogggggooggggggdo.oeeo....",
    ".......ogpggggggggggpdo.oeo.....",
    "........oggggggggggddo..oeo.....",
    "......ossssssssssssssseo.oeo....",
    "......oso..oso..oso.oeo.oeo.....",
    ".........oggggggggddo..oeo......",
    ".........ogccccccgddo.oeo.......",
    ".........ogccccccgddoeeo........",
    ".........ogccccccgddoeo.........",
    "..........ogccccgddo............",
    "..........ogccccgddo............",
    ".........oggccccggddo...........",
    ".........oggggooggddo...........",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oooo..oooo............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o........o............",
    ".........oso......oso...........",
    ".........osso....osso...........",
    ".......ooossoooooossooo.........",
    ".......oglggggggggggggo.oso.....",
    ".......oglgggggggggggdooslso....",
    ".......oggggggggggggddoossseo...",
    ".......oggggggggggggddoosseeo...",
    ".......oggggggggggggddo.oeeo....",
    ".......oggggggggggggddo.oeo.....",
    "........oggggggggggddo..oeo.....",
    "......ossssssssssssssseo.oeo....",
    "......oso..oso..oso.oeo.oeo.....",
    ".........oggggggggddo...oeo.....",
    ".........oggggggggddo.oeo.......",
    ".........oggggsgggddoeeo........",
    ".........ogggsssggddoeo.........",
    "..........oggsgggddo............",
    "..........oggggggddo............",
    ".........oggggggggddo...........",
    ".........oggggooggddo...........",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oooo..oooo............",
    "................................"
  ]
});
