// No.014 カサダケ — 傘が大きく開いたキノコ。胞子をまく（くさ・茶系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 14,
  id: "kasadake",
  name: "カサダケ",
  category: "ほうしモンスター",
  desc: "カサを ひらいて ほうしを まきちらす。ほうしを すいこむと からだが しびれて うごけなく なる。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 78, atk: 55, def: 75, spd: 50 },
  catchRate: 130,
  evolvesTo: { id: "oodakeron", level: 33 },
  moves: [
    { name: "ほうしばくだん", type: "grass",  power: 60, acc: 95,  effect: "none" },
    { name: "ずつき",         type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "しびれほうし",   type: "grass",  power: 0,  acc: 100, effect: "paralyze" },
    { name: "めぐみのつゆ",   type: "grass",  power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#c8822e",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c8822e",  // カサの茶（テーマ色）
    "s": "#9a5c1c",  // カサの影
    "h": "#eab05c",  // カサのハイライト
    "c": "#f4e2bc",  // じくのクリーム
    "d": "#cdb083",  // じくの影
    "p": "#e88a8a",  // ほっぺ
    "y": "#e8e8a0",  // ほうし
    "w": "#ffffff"   // 白目・もよう
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "......yy................yy......",
    "...y........................y...",
    "............oooooooo............",
    ".........ohhhhbbbbbbbso.........",
    "......obhhwwbbbbbbbwwbbsso......",
    "..y..obbhwwbbbbbbbwwbbbssso.....",
    "....obbbbbbbbbbwwbbbbbssssso....",
    "....obbbbbbbbbbbbbbbbbsssssso...",
    "....ossssssssssssssssssssssso...",
    "....oooooooooooooooooooooooo....",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........opccoocpdo...........",
    "...........occccccddo...........",
    "........ooooccccccddoooo........",
    "........occoccccccddocdo........",
    "........ooooccccccddoooo........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "......yy................yy......",
    "...y........................y...",
    "............oooooooo............",
    ".........ohhhhbbbbbbbso.........",
    "......obhhbbbbbwwbbbbbbsso......",
    "..y..obbhbbwwbbbbbbbwwbbsso.....",
    "....obbbbbbbbbbwwbbbbbssssso....",
    "....obbbbbbbbbbbbbbbbbsssssso...",
    "....ossssssssssssssssssssssso...",
    "....oooooooooooooooooooooooo....",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "........ooooccccccddoooo........",
    "........occoccccccddocdo........",
    "........ooooccccccddoooo........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
    "................................"
  ]
});
