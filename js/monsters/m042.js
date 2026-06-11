// No.042 シオフキオー — 大噴水を吹き上げる巨大クジラの王（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 42,
  id: "shiofukioo",
  name: "シオフキオー",
  category: "くじらおうモンスター",
  desc: "あたまから ふきあげる しおは あめぐもに なるという。うみの おうとして クジラたちを たばねる。",
  stage: 3,
  types: ["water"],
  stats: { hp: 125, atk: 85, def: 90, spd: 38 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "だいふんすい",   type: "water",  power: 80, acc: 85,  effect: "none" },
    { name: "キングプレス",   type: "normal", power: 70, acc: 90,  effect: "none" },
    { name: "うみなりのうた", type: "water",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "しおまきあげ",   type: "water",  power: 55, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#3a6ae0",
  palette: {
    "o": "#101c40",  // アウトライン（暗紺）
    "b": "#3a6ae0",  // メインの青（テーマ色）
    "d": "#2a4aa8",  // 影の青
    "l": "#88b4ff",  // ハイライト
    "c": "#dceeff",  // おなかの白
    "a": "#7fd8ff",  // 大噴水
    "y": "#ffd866",  // 王冠の金
    "w": "#ffffff"   // 白目・潮
  },
  front: [
    "........a...a..w..a...a.........",
    ".........a..a..w..a..a..........",
    "..........a..a.w.a..a...........",
    "...........a.awwwa.a............",
    "............awwwwwa.............",
    "............awwwwwa.............",
    ".............wwwww..............",
    ".............wwwww..............",
    "..............www...............",
    "...........oyoyoyoyoyo..........",
    "...........oyyyyyyyyyo..........",
    "........oolllbbbbbbbbboo........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbbdo......",
    "....olbbbbbbbbbbbbbbbbbbbddo....",
    "...olbbbbbbbbbbbbbbbbbbbbbddo...",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbowwbbbbbbbbbbbbbbwwobbddo..",
    "..obbowwbbbbbbbbbbbbbbwwobbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbboooooooooooooooobbbbddo..",
    "..obaabbbaabbbaabbbaabbbaabddo..",
    "..oabbaabbbaabbbaabbbaabbbaddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "...obbccccccccccccccccccccbbdo..",
    "....oooooooooooooooooooooooo...."
  ],
  back: [
    "........a...a..w..a...a.........",
    ".........a..a..w..a..a..........",
    "..........a..a.w.a..a...........",
    "...........a.awwwa.a............",
    "............awwwwwa.............",
    "............awwwwwa.............",
    ".............wwwww..............",
    ".............wwwww..............",
    "..............www...............",
    "...........oyoyoyoyoyo..........",
    "...........oyyyyyyyyyo..........",
    "........oolllbbbbbbbbboo........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbbdo......",
    "....olbbbbbbbbbbbbbbbbbbbddo....",
    "...olbbbbbbbbbbbbbbbbbbbbbddo...",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obaabbbaabbbaabbbaabbbaabddo..",
    "..oabbaabbbaabbbaabbbaabbbaddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "...obbbbbbbbbbbddbbbbbbbbbbbdo..",
    "....oooooooooooooooooooooooo...."
  ]
});
