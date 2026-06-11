// No.084 ハネウサギン — バネのような後ろ足を持つ跳躍王ウサギ（ノーマル・ピョコンの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 84,
  id: "haneusagin",
  name: "ハネウサギン",
  category: "ちょうやくモンスター",
  desc: "あしの きんにくは バネの よう。ひとっとびで やまを こえ ちゃくちの おとは ほとんど きこえない。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 60, atk: 70, def: 50, spd: 110 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "バネキック",     type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "ムーンサルト",   type: "normal", power: 80, acc: 80,  effect: "none" },
    { name: "いわわりキック", type: "rock",   power: 50, acc: 95,  effect: "none" },
    { name: "ぴょんステップ", type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#e06a90",
  palette: {
    "o": "#38182a",  // アウトライン（暗えんじ・ファミリー共通）
    "p": "#e06a90",  // メインの濃ピンク（テーマ色）
    "d": "#b04a72",  // 影のピンク
    "l": "#ff9eba",  // ハイライト
    "c": "#fdeef0",  // みみのうち・おなかのクリーム
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    ".............oo....oo...........",
    "............olpo..opdo..........",
    "............opco..ocdo..........",
    "...........opco..ocdo..........."
,
    "...........opco..ocdo...........",
    "..........opco..ocdo............",
    "..........opco..ocdo............",
    ".........opco..ocdo.............",
    "........oopcoooocdoo............",
    ".......olpppppppppdo............",
    ".......opoopppoopppdo..........."
,
    ".......opowpppowpppdo...........",
    ".......oppccdcccppdo............",
    ".......oppccocccppdo............",
    ".......oppccccccppdo............",
    ".......oppppppppppdo............",
    "........oppccccppdo.............",
    "........oppccccppdo.............",
    "........oppccccppdo.............",
    "......oppppccccpppdo............",
    ".....opppppccccppppdo...........",
    ".....opppppccccppppdo...........",
    ".....oppppoccccopppdo...........",
    ".....oppppoccccopppdo...........",
    ".....opppdoooooopppdo...........",
    ".....oppdo.....oppdo............",
    ".....oppdo.....oppdo............",
    "..olppppdo..olppppdo............",
    "..oooooooo..oooooooo............",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".............oo....oo...........",
    "............olpo..opdo..........",
    "............opdo..opdo..........",
    "...........opdo..opdo...........",
    "...........opdo..opdo...........",
    "..........opdo..opdo............",
    "..........opdo..opdo............",
    ".........opdo..opdo.............",
    "........oopdooooopdoo...........",
    ".......olpppppppppdo............",
    ".......opppppppppppdo...........",
    ".......opppppppppppdo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    "........oppppppppddo............",
    "........oppppppppddo............",
    "........oppppppppddo............",
    "......opppppppppppddo...........",
    ".....opppppppppppppdo...........",
    ".....opppppooooppppdo...........",
    ".....oppppocccoppppdo...........",
    ".....oppppocwcoppppdo...........",
    ".....opppdoooooopppdo...........",
    ".....oppdo.....oppdo............",
    ".....oppdo.....oppdo............",
    "....opppdo....opppdo............",
    "....oooooo....oooooo............",
    "................................",
    "................................"
  ]
});
