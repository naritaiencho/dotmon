// No.062 ダイガンザン — 背中が山になった超巨大ガメ、頂に木（いわ・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 62,
  id: "daiganzan",
  name: "ダイガンザン",
  category: "やまがめモンスター",
  desc: "せなかの やまには きが はえ いきものが すんでいる。あるきだすと じめんが ゆれて とおくまで ひびく。",
  stage: 3,
  types: ["rock"],
  stats: { hp: 100, atk: 70, def: 125, spd: 35 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "やまおろし",     type: "rock",   power: 75, acc: 90,  effect: "none" },
    { name: "がんばんガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "じひびき",       type: "normal", power: 60, acc: 100, effect: "spd_down" },
    { name: "やまなだれ",     type: "rock",   power: 90, acc: 75,  effect: "none" }
  ],
  themeColor: "#b4763c",
  palette: {
    "o": "#3a2414",  // アウトライン（暗い土色）
    "r": "#b4763c",  // 岩山メイン
    "s": "#7d4e22",  // 岩の影・ひび
    "l": "#d9a866",  // 岩ハイライト
    "k": "#e6c887",  // 肌（たん色）
    "d": "#b29050",  // 肌の影
    "g": "#6f9c3d",  // 木と苔のみどり
    "e": "#436b22",  // 木の影みどり
    "w": "#ffffff"   // 白目
  },
  front: [
    "..................oooo..........",
    ".................oggggeo........",
    "................oglggggeo.......",
    "................ogggggeeo.......",
    ".................ogeegeo........",
    "..................oooo..........",
    "...................oso..........",
    "...................oso..........",
    ".................olrro..........",
    "................olrrsro.........",
    "...............olrrsrrso........",
    "..............olrrsrrrsso.......",
    "..oooooo.....olgrrsrrrrsso......",
    ".okookkko...olgrrrsrrrrssso.....",
    "okkwwkkkdo.orrrsrrrsrrrrssso....",
    "okkowkkkdoorrsrrrrsrrrsrrssso...",
    "okkkkkkkdoorrrsrrrsrrrrsrsssso..",
    "okoookkddoorsrrrrsrrrrsrrssssso.",
    ".okkkkdddoorrrsrrsrrrsrrsssssso.",
    "...okkdoolrrsrrrsrrrrsrrsssrsso.",
    "....okdoosssssssssssssssssssso..",
    "....okdooooooooooooooooooooooo..",
    ".....okkkkdo.........okkkkdooko.",
    ".....okkkkdo.........okkkkdooko.",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....oksksdo.........oksksdo....",
    ".....ooooooo.........ooooooo....",
    "................................",
    "................................"
  ],
  back: [
    "..............oooo..............",
    ".............oggggeo............",
    "............oglggggeo...........",
    "............ogggggeeo...........",
    ".............ogeegeo............",
    "..............oooo..............",
    "...............oso..............",
    "...............oso..............",
    ".............olrrso.............",
    "............olrrsrso............",
    "...........olrrsrrsso...........",
    "..........olrrrsrrrsso..........",
    ".........olgrrsrrrsrsso.........",
    "........olgrrrsrrrsrrsso........",
    ".......olrrsrrrsrrrrssrso.......",
    "......orrrsrrsrrrsrrrsssso......",
    ".....orrsrrrrsrrrsrrsrsssso.....",
    "....orrrsrrsrrrrsrrrsrrsssso....",
    "...orsrrrrsrrrsrrrrsrrssssrso...",
    "..olrrsrrrsrrrrsrrrsrrsssrssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "....okkkkdo...okko...okkkkdo....",
    "....okkkkdo...okko...okkkkdo....",
    "....okkkkdo....oo....okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....ooooooo..........ooooooo....",
    "................................",
    "................................"
  ]
});
