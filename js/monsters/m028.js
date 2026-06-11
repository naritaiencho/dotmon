// No.028 カエンチョウ — 炎の尾羽の美しい鳥。翼が燃える（ほのお・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 28,
  id: "kaenchou",
  name: "カエンチョウ",
  category: "ひのとりモンスター",
  desc: "もえあがる おばねは よぞらを いろどる ほむらの おうぎ。とんだ あとに ひばなの あめが ふりそそぐ。",
  stage: 2,
  types: ["fire"],
  stats: { hp: 60, atk: 82, def: 50, spd: 88 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "フレイムウイング", type: "fire",   power: 70, acc: 90,  effect: "none" },
    { name: "つばさカッター",   type: "normal", power: 55, acc: 95,  effect: "none" },
    { name: "おばねのまい",     type: "fire",   power: 0,  acc: 100, effect: "spd_up" },
    { name: "ごうかおとし",     type: "fire",   power: 80, acc: 85,  effect: "burn" }
  ],
  themeColor: "#d63420",
  palette: {
    "o": "#381008",  // アウトライン（暗赤茶）
    "r": "#d63420",  // メインの赤（テーマ色）
    "s": "#951b10",  // 影の赤
    "c": "#ffd9a8",  // むねのクリーム
    "y": "#ffd84a",  // 炎の芯・くちばし・あし
    "f": "#ff8c2e",  // 炎のオレンジ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............oyyo...............",
    "............oyyfo...............",
    ".............oorroo.............",
    "...........oorrrrrroo...........",
    "..........orrwwrrwwrro..........",
    "....oo....orrworrworro....oo....",
    "...offo...orrroyyorrro...offo...",
    "...ofyfo..oosrryyrrsoo..ofyfo...",
    "..offyfo..oorrrrrrrroo..ofyffo..",
    "..orfyfrrrorccccccccrorrrfyfro..",
    "..orfyfrrrorccccccccrorrrfyfro..",
    "..orrffo..orccccccccro..offrro..",
    "...orro...orccccccccro...orro...",
    "....oo....orccccccccro....oo....",
    "..........orccccccccro..........",
    "..........orccccccccro..........",
    "..........osrccccccrso..........",
    "......oo..oosccccccsoo..oo......",
    ".....offo....oyo.oyo....offo....",
    ".....ofyfo...oyo.oyo...ofyfo....",
    "......offo...oyo.oyo...offo.....",
    ".......oo....oyo.oyo....oo......",
    "............oyyyooyyyo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............oyyo...............",
    "............oyyfo...............",
    ".............oorroo.............",
    "...........oorrrrrroo...........",
    "..........orrrrrrrrrro..........",
    "....oo....orrrrrrrrrro....oo....",
    "...offo...orrrrrrrssro...offo...",
    "...ofyfo..oorrrrrrrsoo..ofyfo...",
    "..offyfo..oorrrrrrrroo..ofyffo..",
    "..orfyfrrrorrrrrrrrrrorrrfyfro..",
    "..orfyfrrrorrrrffrrrrorrrfyfro..",
    "..orrffo..orrrfyyfrrro..offrro..",
    "...orro...orrfyyyyfrro...orro...",
    "....oo....orfyyffyyfro....oo....",
    "..........orfyfrrfyfro..........",
    "..........orffrrrrffro..........",
    "..........osrrrrrrrrso..........",
    "......oo..oosrrrrrrsoo..oo......",
    ".....offo....oyo.oyo....offo....",
    ".....ofyfo...oyo.oyo...ofyfo....",
    "......offo...oyo.oyo...offo.....",
    ".......oo....oyo.oyo....oo......",
    "............oyyyooyyyo..........",
    "................................",
    "................................",
    "................................"
  ]
});
