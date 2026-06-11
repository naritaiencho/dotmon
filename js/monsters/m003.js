// No.003 シンリオン — 葉と花のたてがみが燃え上がる森の王ライオン（リーフェンの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 3,
  id: "shinrion",
  name: "シンリオン",
  category: "しんりんモンスター",
  desc: "もりの おうじゃ。たてがみの はなが さくと もり ぜんたいが ざわめき よろこぶと いわれる。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 80, atk: 95, def: 68, spd: 92 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "じゅかいのキバ", type: "grass",  power: 75, acc: 95,  effect: "none" },
    { name: "はなふぶき",     type: "grass",  power: 60, acc: 100, effect: "none" },
    { name: "おたけび",       type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "キングプレス",   type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3fae3e",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#3fae3e",  // メインの緑（テーマ色）
    "d": "#277f2e",  // 影の緑
    "l": "#a6e87e",  // ハイライト
    "s": "#7fe055",  // たてがみの葉
    "e": "#2e7a2a",  // たてがみの影・しっぽ
    "c": "#f8efcf",  // マズルと胸のクリーム
    "p": "#f48fb0",  // たてがみの花ピンク
    "y": "#ffd866",  // 花のしべイエロー
    "w": "#ffffff"   // 白目・キバ
  },
  front: [
    "................................",
    "................................",
    "..........oo....oo....oo........",
    ".........osso..osso..osso.......",
    "........osspysssssssssssso......",
    ".......ossssssssssssssssssso....",
    "......ossssssssssssssssssssso...",
    "......ossssooooooooooossssso....",
    "......ossssogggggggggossssso....",
    ".....osppssogooggggoogossssso...",
    ".....ospyssogowgggowgosssssso...",
    "....ossssssogowgggowgossssseeo..",
    ".....osssssogccooccgdosssseeo...",
    ".....osssssogccccccgdosppeeo....",
    "......ossssogcwccwcgdosypeo.....",
    "......ossssogccccccgdossseo.....",
    ".......ooooooooooooooooooo......",
    ".......osoogggggggggggooso.o....",
    ".........oggcccccccggddo..oso...",
    ".........oggcccccccggddo.oslso..",
    ".........oggcccccccggddo.oeo....",
    ".........oggcccccccggddoeeo.....",
    ".........oggdooooooogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    "........olggdo....olggdo........",
    "........ogggdo....ogggdo........",
    "........oooooo....oooooo........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..........oo....oo....oo........",
    ".........osso..osso..osso.......",
    "........osssssssssssssssso......",
    ".......ossssssssssssssssssso....",
    "......ossssssssssssssssssssso...",
    "......osssssssssssssssssssso....",
    "......osssssssssssssssssssso....",
    ".....ossssssssssssssssseeeeo....",
    ".....ossssssssssssssssseeeeo....",
    "....osssssssssssssssssseeeeeo...",
    ".....ossssssssssssssssseeeeo....",
    ".....osspposssssssssssseeeeo....",
    "......ossssssssssssssseeeeo.....",
    "......ossssssssssssssseeeeo.....",
    ".......ooooooooooooooooooo.oso..",
    ".......osoogggggggggggoosooslso.",
    ".........ogggggggggggddo..oeo...",
    ".........oggggsssggggddo.oeo....",
    ".........oggggsssggggddoeeo.....",
    ".........ogggggggggggddo........",
    ".........oggdooooooogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    "........olggdo....olggdo........",
    "........ogggdo....ogggdo........",
    "........oooooo....oooooo........",
    "................................"
  ]
});
