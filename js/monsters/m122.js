// No.122 ハネトカゲ — 小さな羽トカゲ。滑空が得意（ドラゴン・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 122,
  id: "hanetokage",
  name: "ハネトカゲ",
  category: "かっくうモンスター",
  desc: "たかい きの うえから つばさを ひろげて かっくうする。かぜを よむのが うまく めったに じめんに おりない。",
  stage: 1,
  types: ["dragon"],
  stats: { hp: 42, atk: 48, def: 38, spd: 70 },
  catchRate: 210,
  evolvesTo: { id: "yokuryuu", level: 16 },
  moves: [
    { name: "こりゅうのいぶき", type: "dragon", power: 40, acc: 100, effect: "none" },
    { name: "かっくうダイブ",   type: "normal", power: 50, acc: 90,  effect: "none" },
    { name: "かみつき",       type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "しっぽふり",     type: "normal", power: 0,  acc: 100, effect: "def_down" }
  ],
  themeColor: "#5fc448",
  palette: {
    "o": "#1e3a14",  // アウトライン（暗緑）
    "g": "#5fc448",  // メインの緑
    "d": "#3f9a32",  // 影の緑
    "l": "#a8e87c",  // ハイライト
    "m": "#d4f0a0",  // つばさのまく
    "c": "#f6f0cc",  // おなかのクリーム
    "w": "#ffffff",  // 白目
    "p": "#f4a0b0"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oooooooooo............",
    ".........ogglllgggggo...........",
    "........oggllgggggggdo..........",
    "........ogwwwggggwwwgdo.........",
    "........ogwowggggwowgdo.........",
    "........ogpgggggggggpdo.........",
    "........oggggoogggggddo.........",
    ".........oggggggggggdo..........",
    "..........ooggggggoo............",
    "......oo..ogccccccgdo..oo.......",
    "....oommooogccccccgdooommoo.....",
    "...ommmmoooogccccccgdooommmmo...",
    "..ommmmmoooogccccccgdooommmmmo..",
    "..oommmoo.ogccccccgdo.oommmoo...",
    "....oo....oggccccggdo...........",
    "...olgo..oggcccccggddo..........",
    "...olggoogggccccggddo...........",
    ".........oggoggggoggdo..........",
    ".........ooooooooooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oooooooooo............",
    ".........ogglllgggggo...........",
    "........oggllgggggggdo..........",
    "........oggggggggggggdo.........",
    "........oggggggggggggdo.........",
    "........ogggggggggggddo.........",
    "........ogggggggggggddo.........",
    ".........oggggggggggdo..........",
    "..........ooggggggoo............",
    "......oo..oggddddggdo..oo.......",
    "....oommoooggddddggdooommoo.....",
    "...ommmmooooggddddggdooommmmo...",
    "..ommmmmooooggddddggdooommmmmo..",
    "..oommmoo.oggddddggdo.oommmoo...",
    "..........oggddddggdo....oo.....",
    ".........oggdddddggddo..oglo....",
    ".........oggddddddggddoogglo....",
    ".........oggoggggoggdo..........",
    ".........ooooooooooooo..........",
    "................................",
    "................................"
  ]
});
