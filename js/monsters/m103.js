// No.103 ノロイドール — 呪いの大人形。糸で操る人形たちを従える（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 103,
  id: "noroidooru",
  name: "ノロイドール",
  category: "のろいモンスター",
  desc: "のろいを あつめて おおきく なった にんぎょう。みえない いとで ちいさな にんぎょうたちを あやつる。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 95, atk: 100, def: 85, spd: 60 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "のろいがえし",   type: "ghost",  power: 75, acc: 90,  effect: "none" },
    { name: "あやつりのいと", type: "ghost",  power: 0,  acc: 100, effect: "spd_down" },
    { name: "にんぎょうへい", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "うらみのかみ",   type: "ghost",  power: 65, acc: 100, effect: "atk_down" }
  ],
  themeColor: "#d82a50",
  palette: {
    "o": "#240c12",  // アウトライン（やみ）
    "h": "#2e141c",  // みだれがみ
    "g": "#503042",  // かみのつや
    "f": "#f2dcc0",  // かおのクリーム
    "s": "#d4b08c",  // かおの影
    "r": "#d82a50",  // きものの赤（テーマ色）
    "d": "#921c3c",  // 赤の影
    "w": "#ffffff",  // 白目
    "e": "#ff3860",  // あかく光るひとみ
    "k": "#eb98ac",  // ほっぺ
    "y": "#ffd866"   // おびの黄
  },
  front: [
    "................................",
    "...........oooooooooo...........",
    ".........ohhhhhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    ".......ohghhhhhhhhhhhhgho.......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhffffffffffffhhho......",
    "......ohhhfwwwffffwwwfhhho......",
    "......ohhhfwewffffwewfhhho......",
    "......ohhhfwwwffffwwwfhhho......",
    "......ohhhkffffffffffkhhho......",
    "......ohhhfffoooooofffhhho......",
    "......ohhhffffssssffffhhho......",
    "......ohhhorrrrddrrrrohhho......",
    "..ooooooo.orrrrddrrrrdo.ooooooo.",
    ".offrrrrr.orrrrrrrrrrdo.rrrrffo.",
    "..ooooooo.orwrrrrrrwrdo.ooooooo.",
    "...o.....oyyyyyyyyyyydo.....o...",
    "...o.....orrrrrrrrrrrdo.....o...",
    "...o.....orrrrrrrrrrrdo.....o...",
    "...o....orrrrrrrrrrrrrdo....o...",
    "..ooo...odrrrrrrrrrrrrdo...ooo..",
    ".offfo..odrrrrrrrrrrrrdo..offfo.",
    ".owfwo.odrrrrrrrrrrrrrrdo.owfwo.",
    ".orrro.odrrrrrrrrrrrrrrdo.orrro.",
    ".orrro.oddrrrrrrrrrrrrddo.orrro.",
    "..ooo..oooooooooooooooooo..ooo..",
    "..o.o......oo......oo......o.o..",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "...........oooooooooo...........",
    ".........ohhhhhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    ".......ohgghhhhhhhhhhhhho.......",
    "......ohgghhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "..ooooooo.ohhhhhhhhhhho.ooooooo.",
    ".offrrrrr.ohhhhhhhhhhho.rrrrffo.",
    "..ooooooo.ohhoyyoyyohho.ooooooo.",
    "...o.....ohhoyyyyyyohho.....o...",
    "...o.....ohhoyyooyyohho.....o...",
    "...o.....ohhhhhhhhhhhho.....o...",
    "...o....ohhhhhhhhhhhhhho....o...",
    "..ooo...orhhhhhhhhhhhhro...ooo..",
    ".ohhho..orhhhhhhhhhhhhro..ohhho.",
    ".ohhho.orrhhhhhhhhhhhhrro.ohhho.",
    ".orrro.orrhhhhhhhhhhhhrro.orrro.",
    ".orrro.oddhhhhhhhhhhhhddo.orrro.",
    "..ooo..oooooooooooooooooo..ooo..",
    "..o.o......oo......oo......o.o..",
    "................................",
    "................................",
    "................................"
  ]
});
