// No.058 カラクロイド — 大型からくり武者。胸に歯車、目が発光（でんき・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 58,
  id: "karakuroido",
  name: "カラクロイド",
  category: "からくりモンスター",
  desc: "むねの はぐるまが まわりだすと めが あおく ひかる。ぬしを まもる ために つくられた からくりの むしゃ。",
  stage: 2,
  types: ["electric"],
  stats: { hp: 70, atk: 85, def: 85, spd: 45 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "からくりぎり",   type: "normal",   power: 65, acc: 95,  effect: "none" },
    { name: "ボルテックギア", type: "electric", power: 75, acc: 85,  effect: "paralyze" },
    { name: "ゼンマイチャージ", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "スパークアロー", type: "electric", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#b87020",
  palette: {
    "o": "#281806",  // アウトライン
    "b": "#b87020",  // どうの よろい
    "d": "#804612",  // よろいの影
    "h": "#e8a850",  // ハイライト
    "s": "#c8ccd4",  // はぐるま・ゼンマイ
    "m": "#8e939c",  // ぎんの影
    "g": "#ffd84a",  // まえだての きん
    "f": "#3a444e",  // めんの くろがね
    "e": "#66e0ff",  // ひかる め・スパーク
    "w": "#ffffff"   // きらめき
  },
  front: [
    "................................",
    "...........oo.....oo............",
    "...........ogo...ogo.....e......",
    "............ogo.ogo.............",
    "............oogggoo.............",
    "..........ohbbbbbbbdo...e.......",
    ".........ohbbbbbbbbbdo..........",
    "........ooooooooooooooo.........",
    ".........ofeefffffeefo..........",
    ".........ofeefffffeefo..........",
    ".........offofofofoffo..........",
    "..........ooooooooooo...........",
    "....ooooooooooooooooooooooo.....",
    "....ohbbdohbbbbbbbbbdobbddo.....",
    "....ohbbdohbbbosobbbdobbddo.....",
    "....ohbbdohbosssssobdobbddo.....",
    "....oooooohossooossodoooooo.....",
    ".....obdoohossooossodoobdo......",
    ".....obdoohbosssssobdoobdo......",
    ".....obdoohbbbosobbbdoobdo......",
    ".....obdoohbbbbbbbbbdoobdo......",
    ".....oooooooooooooooooo.........",
    "........ohbbobbbbbobbdo.........",
    "........ohbbobbbbbobbdo.........",
    "........ohbbobbbbbobbdo.........",
    "........ooooooooooooooo.........",
    "..........obdo...obdo...........",
    "..........obdo...obdo...........",
    "..........oooo...oooo...........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "...........oo.....oo............",
    "...........ogo...ogo.....e......",
    "............ogo.ogo.............",
    "............oogggoo.............",
    "..........ohbbbbbbbdo...e.......",
    ".........ohbbbbbbbbbdo..........",
    "........ooooooooooooooo.........",
    ".........obbbbbbbbbbbdo.........",
    ".........obbbbbbbbbbbdo.........",
    ".........obbbbbbbbbbbdo.........",
    "..........ooooooooooo...........",
    "....ooooooooooooooooooooooo.....",
    "....ohbbdohbbbbbbbbbdobbddo.....",
    "....ohbbdohbbooboobbdobbddo.....",
    "....ohbbdohbosssssobdobbddo.....",
    "....oooooohbbosssobbdoooooo.....",
    ".....obdoohbbbosobbbdoobdo......",
    ".....obdoohbbbosobbbdoobdo......",
    ".....obdoohbbbooobbbdoobdo......",
    ".....obdoohbbbbbbbbbdoobdo......",
    ".....oooooooooooooooooo.........",
    "........ohbbobbbbbobbdo.........",
    "........ohbbobbbbbobbdo.........",
    "........ohbbobbbbbobbdo.........",
    "........ooooooooooooooo.........",
    "..........obdo...obdo...........",
    "..........obdo...obdo...........",
    "..........oooo...oooo...........",
    "................................",
    "................................",
    "................................"
  ]
});
