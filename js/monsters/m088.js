// No.088 ニャンガル — 傷のある顔と首の鈴。夜の街のボスネコ（ノーマル・ニャポの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 88,
  id: "nyangaru",
  name: "ニャンガル",
  category: "ボスネコモンスター",
  desc: "よるの まちを しきる ボスネコ。かおの きずは なかまを かばった あかし。すずの ねは けいかいの あいず。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 65, atk: 85, def: 55, spd: 85 },
  catchRate: 105,
  evolvesTo: null,
  moves: [
    { name: "よるのつめ",       type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "すずのねビート",   type: "normal", power: 55, acc: 100, effect: "paralyze" },
    { name: "うらみちダッシュ", type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "ボスのにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#c8a048",
  palette: {
    "o": "#261c08",  // アウトライン（暗茶）
    "m": "#c8a048",  // メインのこがね色（テーマ色）
    "d": "#97742c",  // 影
    "l": "#e8cc80",  // ハイライト
    "c": "#f0e0b8",  // くちもと・むねのクリーム
    "p": "#f0a0a8",  // みみのうち（ファミリー共通）
    "k": "#5a4416",  // きず・はな・しまもよう",
    "r": "#c83838",  // くびわ
    "y": "#f8d048",  // すず
    "w": "#ffffff"   // 目・きば
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......oo.........oo............",
    "......ompo......opdo............",
    "......ompo......opdo............",
    "......ompoooooooopdo............",
    "......olmmmmmmmmmmdo............",
    "......ommmmmmmmmmmdo............",
    "......omoommmmkmmmdo............",
    "......ommowmmooommdo............",
    "......ommmmmmmmkmmdooooooo......",
    "......ommccckcccmmdoommmmo......",
    "......ommccocowcmmdoomdomo......",
    "......ommcccccccmmdoomdoo.......",
    "......ommmmmmmmmmmdoomdo........",
    "......ommmmmmmmmmmdoomdo........",
    ".......orrrrrrrrrrooomdo........",
    ".......ommoyyommmdo.omdo........",
    ".......ommoykommmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omocccccomdo.oooo........",
    ".......odocccccomdo.............",
    ".......oooooooooooo.............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.........oo............",
    "......omdo......omdo............",
    "......omdo......omdo............",
    "......omdooooooooomdo..........."
,
    "......olmmmmmmmmmmdo............",
    "......ommmmmmmmmmmdo............",
    "......ommkmmkmmkmmdo............",
    "......ommmmmmmmmmmdo............",
    "......ommmmmmmmmmmdooooooo......",
    "......ommkmmkmmkmmdoommmmo......",
    "......ommmmmmmmmmmdoomdomo......",
    "......ommmmmmmmmmmdoomdoo.......",
    "......ommmmmmmmmdddoomdo........",
    "......ommmmmmmmmdddoomdo........",
    ".......orrrrrrrrrrooomdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommommmmomdo.oooo........",
    ".......odommmmmomdo.............",
    ".......oooooooooooo.............",
    "................................",
    "................................",
    "................................"
  ]
});
