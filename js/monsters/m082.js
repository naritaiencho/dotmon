// No.082 ギンロウオー — たてがみが風になびく銀色の狼王（ノーマル・ヤマイヌガの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 82,
  id: "ginrouoo",
  name: "ギンロウオー",
  category: "ぎんろうモンスター",
  desc: "ぎんいろの たてがみは つきひかりを あびて かがやく。むれを まもるとき だけ きばを みせる やさしい おう。",
  stage: 3,
  types: ["normal"],
  stats: { hp: 90, atk: 100, def: 70, spd: 95 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "ギンガファング",   type: "normal", power: 80, acc: 90,  effect: "none" },
    { name: "かぜきりダッシュ", type: "normal", power: 55, acc: 100, effect: "spd_up" },
    { name: "がんせきなげ",     type: "rock",   power: 60, acc: 90,  effect: "none" },
    { name: "つきよのほうこう", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#c2bab0",
  palette: {
    "o": "#1e1a18",  // アウトライン（暗灰茶）
    "s": "#c2bab0",  // メインの銀（テーマ色）
    "d": "#8a8278",  // 影の銀
    "l": "#ece8e0",  // ハイライト
    "c": "#e8d8b8",  // 胸のクリーム（ファミリー共通）
    "k": "#463c34",  // 渦巻き模様・鼻・口内
    "y": "#e8a040",  // 金色の目（茶系アクセント）
    "w": "#ffffff"   // 牙・目の光
  },
  front: [
    "................................",
    ".....oo............oo...........",
    "....olso..........osdo..........",
    "....olsso........ossdo..........",
    "....oklsso......osskdo..........",
    "....okssssoooooossskdo..........",
    "...osssssssskkkssssssdo.........",
    "...osssssssksskssssssdo.........",
    "...ossooossssssooosssdo.........",
    "...ossoywsssssoywssssdo.........",
    "...osssssccccccccssssdo.........",
    "...osssssccckkcccssssdo.........",
    "...ossssscowooowossssdo.........",
    "...osssssccwcccwcssssdo.........",
    "..olsssssssssssssssssddo........",
    ".ollsssssssssssssssssdddo.oddo..",
    ".olsssssssssssssssssssdddo.osdo.",
    "..osssssssssssssssssdddddo.odo..",
    ".....ossoccccccccossdo..........",
    "olso.ossoccccccccossdo..........",
    "olssoossoccccccccossdo..........",
    "osssoossoccccccccossdo..........",
    "ossdoossoccccccccosddo..........",
    "ossdoossoccccccccosddo..........",
    ".oddoosssccccccccssddo..........",
    "..oo.ossdocccccccosddo..........",
    ".....ossdocccccccosddo..........",
    ".....ossdocccccccosddo..........",
    ".....ossdockcccckcosdo..........",
    ".....ooooooooooooooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".....oo............oo...........",
    "....olso..........osdo..........",
    "....olsso........ossdo..........",
    "....olssso......osssdo..........",
    "....olssssoooooossssdo..........",
    "...olssssssssssssssssdo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "..olsssssssssssssssssddo........",
    ".ollsssssssssssssssssdddo.oddo..",
    ".olsssssssssssssssssssdddo.osdo.",
    "..osssssssssssssssssdddddo.odo..",
    ".....ossssssssssssddddo.........",
    "olso.osssssssssssssdddo.........",
    "olssoosssssssssssssdddo.........",
    "osssoosssssssssssssdddo.........",
    "ossdoosssssssssssssdddo.........",
    "ossdoosssssssssssssdddo.........",
    ".oddoosssssssssssssdddo.........",
    "..oo.ossdosssssssosdddo.........",
    ".....ossdosssssssosdddo.........",
    ".....ossdosssssssosdddo.........",
    ".....ossdosdddddsosddo..........",
    ".....ooooooooooooooooo..........",
    "................................",
    "................................"
  ]
});
