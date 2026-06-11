// No.087 ニャポ — つり目でしっぽが鍵型の子ネコ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 87,
  id: "nyapo",
  name: "ニャポ",
  category: "こねこモンスター",
  desc: "かぎがたの しっぽで きになる ものを ひっかけて あつめる。つりめだが ほんとうは あまえんぼう。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 40, atk: 48, def: 34, spd: 66 },
  catchRate: 235,
  evolvesTo: { id: "nyangaru", level: 17 },
  moves: [
    { name: "かぎしっぽパンチ", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "ひっかき",         type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "つりめにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "しのびあし",       type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#e8c878",
  palette: {
    "o": "#2e2010",  // アウトライン（暗茶）
    "m": "#e8c878",  // メインのクリーム（テーマ色）
    "d": "#bd984a",  // 影のクリーム
    "l": "#f8e8b0",  // ハイライト
    "c": "#faf0d8",  // くちもと・おなか
    "p": "#f0a0a8",  // みみのうち
    "k": "#6e501e",  // はな・しまもよう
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
    ".......oo.........oo............",
    "......ompo.......opdo...........",
    "......ompo.......opdo...........",
    "......ompooooooooopdoo..........",
    "......olmmmmmmmmmmmdo...........",
    "......omommmmmmmmomdo...........",
    "......ommowmmmmwommdo...........",
    "......ommmccckcccmmdo...........",
    "......ommmccocooccmmdo.........."
,
    "......ommmcccccccmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "........ommcccccmmdooooooo......",
    "........ommcccccmmdoommmmo......",
    "........ommcccccmmdoomdomo......",
    "........ommcccccmmdoomdoo.......",
    "........ommcccccmmdoomdo........",
    "........ommcccccmmdoomdo........",
    "........ommcccccmmdooooo........",
    "........ommocccommdo............",
    "........omdocccomddo............",
    "........oooooooooooo............",
    "................................",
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
    "................................",
    "................................",
    ".......oo.........oo............",
    "......omdo.......omdo...........",
    "......omdo.......omdo...........",
    "......omdooooooooomdoo..........",
    "......olmmmmmmmmmmmdo...........",
    "......ommmkmmkmmkmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmkmmkmmkmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "........ommmmmmmmmdooooooo......",
    "........ommmmmmmmmdoommmmo......",
    "........ommmmmmmmmdoomdomo......",
    "........ommmkkmmmmdoomdoo.......",
    "........ommmmmmmmmdoomdo........",
    "........ommmmmmmmmdoomdo........",
    "........ommmmmmmmmdooooo........",
    "........ommommmommdo............",
    "........omdommmomddo............",
    "........oooooooooooo............",
    "................................",
    "................................",
    "................................"
  ]
});
