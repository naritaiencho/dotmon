// No.135 ライグモン — 磁力で岩を浮かせる蜘蛛（でんき/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 135,
  id: "raigumon",
  name: "ライグモン",
  category: "じりょくモンスター",
  desc: "じりょくで いわを うかせて なげつける。おこると あたりの てつが ぜんぶ からだに すいよせられる。",
  stage: 2,
  types: ["electric", "rock"],
  stats: { hp: 60, atk: 68, def: 72, spd: 62 },
  catchRate: 120,
  evolvesTo: { id: "magunegumo", level: 34 },
  moves: [
    { name: "ライボルト",   type: "electric", power: 55, acc: 95,  effect: "none" },
    { name: "がんせきなげ", type: "rock",     power: 50, acc: 90,  effect: "none" },
    { name: "マグネバリア", type: "electric", power: 0,  acc: 100, effect: "def_up" },
    { name: "かみつぶし",   type: "normal",   power: 60, acc: 90,  effect: "none" }
  ],
  themeColor: "#d83a2a",
  palette: {
    "o": "#2a161a",  // アウトライン
    "r": "#d83a2a",  // メインの赤（磁石）
    "s": "#9c2418",  // 赤の影
    "h": "#ff7a5a",  // 赤ハイライト
    "m": "#c8d0da",  // 銀（磁石の先・鉄くず）
    "t": "#7d8794",  // 銀の影
    "w": "#ffffff",  // 白目・きば
    "y": "#ffd84a",  // 火花
    "g": "#8d8478",  // 岩
    "d": "#5c554c"   // 岩の影
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........oorrrrrrrrrroo...oo....",
    "....oo..orhhrrrrrrrrrrso.ogdo...",
    "...ogdo.orrooorrrrooorso..oo....",
    "....oo..orrowwrrrrwworso........",
    "........orroworrrroworso...y....",
    "....y...orrrrrrrrrrrrsso........",
    "........orrrroooooorrrso........",
    "........orrso.w..w.orrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    ".......oorrso......orrsoo.......",
    "......o.orrso......orrso.o......",
    ".....o..orrso......orrso..o.....",
    "....o...orrso......orrso...o....",
    "...o...oorrso......orrsoo...o...",
    "..o...o.orrso......orrso.o...o..",
    "..o..o..ooooo......ooooo..o..o..",
    "..o..o.oowmto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto..tt..ommtoo.o..o..",
    "..o..o.oooooo.tmmt.oooooo.o..o..",
    ".....t....m.....t....m....t.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........oorrrrrrrrrroo...oo....",
    "....oo..orhhrrrrrrrrrrso.ogdo...",
    "...ogdo.orrrrrrryrrrrso..oo.....",
    "....oo..orrrrrryyrrrrso.........",
    "........orrrrrryrrrrrrso...y....",
    "....y...orrrrrrrrrrrrsso........",
    "........orrrroooooorrrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    ".......oorrso......orrsoo.......",
    "......o.orrso......orrso.o......",
    ".....o..orrso......orrso..o.....",
    "....o...orrso......orrso...o....",
    "...o...oorrso......orrsoo...o...",
    "..o...o.orrso......orrso.o...o..",
    "..o..o..ooooo......ooooo..o..o..",
    "..o..o.oowmto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto..tt..ommtoo.o..o..",
    "..o..o.oooooo.tmmt.oooooo.o..o..",
    ".....t....m.....t....m....t.....",
    "................................",
    "................................"
  ]
});
