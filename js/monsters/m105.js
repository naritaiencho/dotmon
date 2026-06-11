// No.105 カラカサオウ — からかさの大妖怪。傘が何枚も重なる（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 105,
  id: "karakasaou",
  name: "カラカサオウ",
  category: "ばけがさモンスター",
  desc: "なんびゃくねんも いきた かさの おおようかい。かさねた かさを ひろげて あらしを まきおこす。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 85, atk: 75, def: 90, spd: 45 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "おばけベロン",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "かさなりガード", type: "ghost",  power: 0,  acc: 100, effect: "def_up" },
    { name: "おおがさおとし", type: "normal", power: 65, acc: 90,  effect: "none" },
    { name: "あめつぶて",     type: "water",  power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#5c38d4",
  palette: {
    "o": "#1c1440",  // アウトライン（暗紺）
    "u": "#5c38d4",  // かさのすみれいろ（テーマ色）
    "d": "#3f2698",  // かさの影・ほね
    "l": "#9a82f0",  // ハイライト
    "t": "#f06080",  // ながい舌
    "w": "#ffffff",  // おおきなひとつ目
    "b": "#c89858"   // 木のあし・げた
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oudo..............",
    "............oluuuudo............",
    "...........oluuuuuudo...........",
    "...........oooooooooo...........",
    "..........oluuuuuuuudo..........",
    "........oluuuuuuuuuuuddo........",
    "......oluuuuuuuuuuuuuuuuddo.....",
    "......oooooooooooooooooooo......",
    ".........oluuuuuuuuuddo.........",
    ".......oluuuuoooooouuuudo.......",
    ".....oluuuuuuowwwwouuuuuddo.....",
    "....oluuuuuuuooowwouuuuuuddo....",
    "....oluuuuuuuoooooouuuuuuddo....",
    "...oluuuuuuuuuuuuuuuuuuuuuddo...",
    "...oooooooooottooooooooooooo....",
    ".....oo......ottoobo.....oo.....",
    ".............ottoobo............",
    "..............otoobo............",
    "...............o.obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    "..............obbbbbbbo.........",
    "...............oo...oo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oudo..............",
    "............oluuuudo............",
    "...........oluuduuudo...........",
    "...........oooooooooo...........",
    "..........oluuduuduudo..........",
    "........oluuduuuduuuduudo.......",
    "......oluuuduuuuduuuuduudo......",
    "......oooooooooooooooooooo......",
    ".........oluuuduuuduudo.........",
    ".......oluuuuduuuuduuuudo.......",
    ".....oluuuuuduuuuuduuuuuddo.....",
    "....oluuuuuuduuuuuuduuuuuudo....",
    "....oluuuuuuduuuuuuduuuuuudo....",
    "...oluuuuuuuduuuuuuduuuuuuudo...",
    "...oooooooooooooooooooooooooo...",
    ".....oo..........obo.....oo.....",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    ".................obo............",
    "..............obbbbbbbo.........",
    "...............oo...oo..........",
    "................................",
    "................................",
    "................................"
  ]
});
