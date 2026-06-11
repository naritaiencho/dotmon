// No.061 ガンセキガメ — ゴツゴツの岩甲羅ガメ、苔が生え始める（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 61,
  id: "gansekigame",
  name: "ガンセキガメ",
  category: "がんせきモンスター",
  desc: "こうらが ごつごつの いわに そだち コケも はえはじめた。やまみちで じっとしていると いわと みわけが つかない。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 74, atk: 56, def: 96, spd: 32 },
  catchRate: 120,
  evolvesTo: { id: "daiganzan", level: 34 },
  moves: [
    { name: "いわゴロン",     type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "こうらかため",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "ずしんふみ",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "ガンセキアタック", type: "rock", power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#b4763c",
  palette: {
    "o": "#3a2414",  // アウトライン（暗い土色）
    "r": "#b4763c",  // 岩甲羅メイン
    "s": "#7d4e22",  // 岩の影・ひび
    "l": "#d9a866",  // 岩ハイライト
    "k": "#e6c887",  // 肌（たん色）
    "d": "#b29050",  // 肌の影
    "g": "#6f9c3d",  // 苔のみどり
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo...oo...........",
    "............ooooooooooooooo.....",
    "...........olgllgrrllrrrrsso....",
    "..........olgggrrrrrsrrrrrsso...",
    "..........ollgrrrrsrrrrrrssso...",
    "....oooooooolrrrrrsrrrrrsrssso..",
    "...okkkkkkoorrrsrrrrrrsrrrrsso..",
    "..okkwwkkkoorrrrsrrrrsrrrrssso..",
    "..okkowkkkoorrsrrrrrrrsrrrssso..",
    "..okkkkkddoorrrrrsrrrsrrrsssso..",
    "...okkkkddoorsrrrrsrrrrrsrssso..",
    "......okdoorrsrrrrsrrrrssrsso...",
    ".......okdosssssssssssssssssso..",
    ".......okdooooooooooooooooooo...",
    ".......okkkdo........okkkdooko..",
    ".......okkkdo........okkkdooko..",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......oooooo........oooooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "............okkkkkko............",
    "............okkkkddo............",
    ".........oo.okkkkddo.oo.........",
    ".........oooooooooooooo.........",
    ".......ollggllrrrrrrrrsso.......",
    "......ollgggrrrrrsrrrrssso......",
    "......olggrrrrsrrrrrrsssso......",
    ".....olrrrrrsrrrrrrsrrsssso.....",
    ".....orrrsrrrrrsrrrrrssrsso.....",
    ".....orrrrsrrrrrrsrrrrsssso.....",
    ".....orrsrrrrsrrrrrsrrsssso.....",
    ".....orrrrrsrrrsrrrrrssssso.....",
    ".....orsrrrrrsrrrsrrrssrsso.....",
    ".....ossssssssssssssssssssso....",
    "......oooooooooooooooooooo......",
    ".......okkkdo.okko.okkkdo.......",
    ".......okkkdo.okko.okkkdo.......",
    ".......okkkdo..oo..okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......oooooo......oooooo.......",
    "................................",
    "................................"
  ]
});
