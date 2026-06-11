// No.151 ホシノコ —【幻】星から落ちてきた小さな子。淡く光る体に伝説級の力（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 151,
  id: "hoshinoko",
  name: "ホシノコ",
  category: "ほしのこモンスター",
  desc: "ほしから おちてきた ちいさな こども。あわく ひかる からだには でんせつきゅうの ちからが ねむる。",
  stage: 9,
  types: ["normal"],
  stats: { hp: 100, atk: 100, def: 100, spd: 100 },
  catchRate: 30,
  evolvesTo: null,
  moves: [
    { name: "にじいろビーム", type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "ほしのうた",     type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "ゆめのはどう",   type: "ghost",  power: 60, acc: 100, effect: "none" },
    { name: "コメットダイブ", type: "normal", power: 80, acc: 90,  effect: "none" }
  ],
  themeColor: "#fff2dc",
  palette: {
    "o": "#3a2c4a",  // アウトライン（よあけの紫）
    "c": "#fff2dc",  // 淡く光るクリーム（テーマ色）
    "d": "#e8cfae",  // 影
    "h": "#ffd6e8",  // 虹のパステルピンク
    "b": "#cfe8ff",  // 虹のパステルブルー
    "y": "#fff5b0",  // 虹のパステルイエロー
    "p": "#f7a8c0",  // ほっぺ
    "w": "#ffffff"   // 白のかがやき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......................yyy......",
    "......b.................y.......",
    ".....bbb........................",
    "......b.........................",
    "............................w...",
    "..w.............................",
    "...........oo......oo...........",
    "..........occo....occo..........",
    "..........occoooooocco..........",
    ".........occcccccccccco..y......",
    "........occcccccccccccdo........",
    "........ocoooccccccooodo........",
    "........ocowbccccccowbdo........",
    "...h....ocoooccccccooodo........",
    "..hhh...opccccccccccccpo........",
    "...h....occccccoocccccdo........",
    "........occcccccccccccdo........",
    ".........occcccccccccdo....b....",
    "..........occcccccccco....bbb...",
    ".........occhhhhhhhhcdo....b....",
    ".........occhhhhhhhhcdo.........",
    ".........occhhhhhhhhcdo.........",
    ".........occchhhhhhccdo.........",
    ".........occcccccccccdo.........",
    "..........occdo..occdo..........",
    "..........occdo..occdo..........",
    "..........ooooo..ooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......................yyy......",
    "......b.................y.......",
    ".....bbb........................",
    "......b.........................",
    "............................w...",
    "..w.............................",
    "...........oo......oo...........",
    "..........occo....occo..........",
    "..........occoooooocco..........",
    ".........occcccccccccco..y......",
    "........occcccccccccccdo........",
    "........occcccccccccccdo........",
    "........occcccccccccccdo........",
    "...h....occcccccccccccdo........",
    "..hhh...occcccccccccccdo........",
    "...h....occcccccccccccdo........",
    "........occcccccccccccdo........",
    ".........occcccccccccdo....b....",
    "..........occcccccccco....bbb...",
    ".........occcyyccccccdo....b....",
    ".........occyyyycccccdo.........",
    ".........occcyyccccccdo.........",
    ".........occcccccccccdo.........",
    ".........occcccccccccdo.........",
    "..........occdo..occdo..........",
    "..........occdo..occdo..........",
    "..........ooooo..ooooo..........",
    "................................"
  ]
});
