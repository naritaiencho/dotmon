// No.037 リュウタツオ — 龍に近づいたタツノオトシゴ。たてがみとヒゲ（みず・ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 37,
  id: "ryuutatsuo",
  name: "リュウタツオ",
  category: "うみりゅうモンスター",
  desc: "うみの そこで ひゃくねん しゅぎょうを つむと りゅうに なれると しんじて たきを のぼろうと する。",
  stage: 2,
  types: ["water", "dragon"],
  stats: { hp: 62, atk: 72, def: 58, spd: 70 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "たつまきブレス", type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "げきりゅうづき", type: "water",  power: 65, acc: 90,  effect: "none" },
    { name: "ヒゲセンサー",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "うずまきテール", type: "water",  power: 50, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#2898c8",
  palette: {
    "o": "#0a2438",  // アウトライン（暗青）
    "b": "#2898c8",  // メインの青（テーマ色）
    "d": "#1c6e96",  // 影
    "l": "#80dcf0",  // ハイライト・ヒゲ
    "m": "#a8f0e0",  // たてがみ
    "y": "#f0d068",  // おなかのすじ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo....oo.............",
    "..........olbo..obbo............",
    "..........olbboobbbo............",
    "..........olbbbbbbbo............",
    ".........olbbwwwbbbo............",
    "...ooooooobbbwowbbbo............",
    "..obbbbbbbbbbwwwbbdo............",
    "..oooooooooobbbbbbdo............",
    "..olo.......obbbbbddo...........",
    "..olo......olbbbbbbddo..........",
    "..........olbbbbbbbddmo.........",
    ".........olybbbbbbbddmmo........",
    ".........oyybbbbbbbbdmmmo.......",
    ".........oyybbbbbbbbddmmo.......",
    ".........oyybbbbbbbbdddmo.......",
    ".........olybbbbbbbbddmo........",
    ".........oyybbbbbbbddo..........",
    ".........oyybbbbbbddo...........",
    "..........oyybbbbddo............",
    "..........obbbbbddo.............",
    "...........obbbbdo..............",
    "...........obbbdo...............",
    "..........obbbbbdo..............",
    ".........obbbbbbdo..............",
    ".........obboobbddo.............",
    ".........obboobbddo.............",
    ".........oooooooooo.............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo....oo.............",
    "..........olbo..obbo............",
    "..........olbboobbbo............",
    "..........olbbbbbbbo............",
    "..........obbbbbbbdo............",
    "..........obbbbbbbdo............",
    "..........obbbbbbbdo............",
    ".........olbbbbbbbddo...........",
    ".........obbbbbbbbddo...........",
    ".........obbmmmbbbddo...........",
    ".........olbmmmmbbbbddo.........",
    ".........obbmmmmbbbbddo.........",
    ".........obbmmmmbbbbddo.........",
    ".........obbbmmmbbbbddo.........",
    ".........obbbmmmbbbbddo.........",
    ".........obbbmmbbbbddo..........",
    ".........obbbmmbbbddo...........",
    "..........obbmmbbddo............",
    "..........obbbbbddo.............",
    "...........obbbbdo..............",
    "...........obbbdo...............",
    "...........obbbdo...............",
    "............obbbbbdo............",
    ".............obbbbbbdo..........",
    ".............obboobbdo..........",
    ".............obboobbdo..........",
    ".............ooooooooo..........",
    "................................"
  ]
});
