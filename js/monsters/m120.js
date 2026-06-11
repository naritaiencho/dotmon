// No.120 タキタツガ — 滝を登る龍。長い体に波模様（ドラゴン/みず・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 120,
  id: "takitatsuga",
  name: "タキタツガ",
  category: "たきのぼりモンスター",
  desc: "たきを のぼりきった たつのこが すがたを かえた。なみの もようは のぼった たきの かずだけ ふえると いう。",
  stage: 2,
  types: ["dragon", "water"],
  stats: { hp: 72, atk: 64, def: 62, spd: 88 },
  catchRate: 115,
  evolvesTo: { id: "unryuuga", level: 34 },
  moves: [
    { name: "さかのぼり",   type: "water",  power: 60, acc: 95,  effect: "spd_up" },
    { name: "りゅうのうねり", type: "dragon", power: 65, acc: 90,  effect: "none" },
    { name: "なみしぶき",   type: "water",  power: 45, acc: 100, effect: "none" },
    { name: "みずのころも", type: "water",  power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#26ada0",
  palette: {
    "o": "#0f3230",  // アウトライン（暗青緑）
    "t": "#26ada0",  // メインの青緑
    "d": "#187f78",  // 影
    "l": "#8ce8d8",  // ハイライト・なみがしら
    "c": "#f3efd2",  // はら・なみもよう・つの
    "w": "#ffffff",  // 白目
    "p": "#f4a0b0"   // ほっぺ
  },
  front: [
    "................................",
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otwwwttttttwwwtdo.......",
    "........otwowttttttwowtdo.......",
    "..ooo...otpttttttttttptdo...ooo.",
    ".oo.....otttoottttttttdo.....oo.",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    ".........ottcccccccttdo.........",
    ".........ottcccccccttdo.........",
    "..........ottccccccttddo........",
    "...........ottccccccttddo.......",
    "............ottccccccttddo......",
    ".............ottcccccttddo......",
    "..............otttccttttdo......",
    "...............otttcctttdo......",
    "...............otltcctttdo......",
    "...............otttcctttdo......",
    "...............otltcctttdo......",
    "..............ootttccttttdo.....",
    "....oo......oottttcctttddo......",
    "...otlo..oottttttcctttddo.......",
    "...otllooottttttcctttddo........",
    "..otlldttcttctttccttttdo........",
    "..ottddtttctttctttttttddo.......",
    "...oddtttttttttttttttddo........",
    "....ooooooooooooooooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otlttttttttttttdo.......",
    "........otttttttttttttddo.......",
    "..ooo...otttttttttttttddo...ooo.",
    ".oo.....otttttttttttttdo.....oo.",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    ".........otttdddddtttdo.........",
    ".........otttdddddtttdo.........",
    "........otttdddddtttdo..........",
    ".......otttdddddtttdo...........",
    ".......ottdddddtttdo............",
    ".......otdddddtttdo.............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddttttdo.............",
    "........ottdddtttttdo...........",
    ".........oottddtttttddo...oo....",
    "..........ootttddtttttdo.olto...",
    "...........ootttddttttdoollto...",
    ".....otttcttcttttttttdddlltdo...",
    "....oddtttctttctttttttdddo......",
    ".....oodddttttttttttdddoo.......",
    "......ooooooooooooooooo.........",
    "................................"
  ]
});
