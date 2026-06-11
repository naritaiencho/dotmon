// No.067 ドリモグラン — ドリル爪の大モグラ、鼻もドリル（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 67,
  id: "dorimoguran",
  name: "ドリモグラン",
  category: "ドリルモンスター",
  desc: "はなと つめが ドリルのように まわる。かたい いわばんも あなだらけに して ちかに みちを つくる。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 65, atk: 95, def: 60, spd: 65 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ドリルづめ",   type: "rock",   power: 65, acc: 95,  effect: "none" },
    { name: "はなドリル",   type: "rock",   power: 75, acc: 85,  effect: "none" },
    { name: "じめんもぐり", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "あばれづめ",   type: "normal", power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#9c6434",
  palette: {
    "o": "#33200e",  // アウトライン（暗茶）
    "b": "#9c6434",  // 毛皮メイン（茶）
    "s": "#6b3f1c",  // 毛皮の影
    "l": "#c08c54",  // 毛皮ハイライト
    "c": "#e8d5a8",  // おなかのクリーム
    "d": "#b5a070",  // おなかの影
    "m": "#b8b8c0",  // ドリルのメタル
    "n": "#787884",  // メタルの影
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........ollbbbbbbbbbso.........",
    "........olbbbbbbbbbbbsso........",
    "........olboobbbbboobbso........",
    "........olbwwbbbbbwwbbso........",
    "........olbowbbbbbowbbso........",
    "........olbbbommmnobbbso........",
    "........olbbbommnnobbbso........",
    "......olbbbbbomnmnobbbbsso......",
    "......olbbbbbbomnobbbbbsso......",
    "......olbbbbbbboobbbbbbsso......",
    ".oooooolbbbbccccccccbbbssoooooo.",
    ".ommnoolbbbcccccccccbbbssoommno.",
    ".ommnoolbbbccccccccccbbssoommno.",
    "..omnoolbbccccccccccbbsssoomno..",
    "..omnoolbbcccccccccdbbsssoomno..",
    "..onnoosbbccccccccddbbsssoonno..",
    "...onoosbbbccccccddbbbsssoono...",
    "...onoosbbbbccccddbbbbsssoono...",
    "....ooosbbbbbbddbbbbbbsssooo....",
    ".......ossbbbbbbbbbbsssso.......",
    "........oooooooooooooooo........",
    ".........obbso....obsso.........",
    ".........obbso....obsso.........",
    "........olbbbso..obbbsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........ollbbbbbbbbbso.........",
    "........olbbbbbbbbbbbsso........",
    "........olbbsbbbbbbbbsso........",
    "........olbbbbbsbbbbbsso........",
    "........olbsbbbbbbbsbbso........",
    "........olbbbbbbbbbbssso........",
    "........olbbbbsbbbbbssso........",
    "......olbbbbbbsbbbbbbbbsso......",
    "......olbbbsbbbbbbbbbbbsso......",
    "......olbbbbbbbbbbsbbbbsso......",
    ".oooooolbbbbbbsbbbbbbbbssoooooo.",
    ".ommnoolbbbbbbbbbbsbbbbssoommno.",
    ".ommnoolbbsbbbbbbbbbbbbssoommno.",
    "..omnoolbbbbbbsbbbbbbbsssoomno..",
    "..omnoolbbbbbbbbbbbsbbsssoomno..",
    "..onnoosbbbsbbbbbbbbbbsssoonno..",
    "...onoosbbbbbbbbsbbbbssssoono...",
    "...onoosbbbbbbbbbbbbsssssoono...",
    "....oooossbbbbbbbbbbssssssoo....",
    ".......ossbbbbbbbbbbsssso.......",
    "........oooooooooooooooo........",
    ".........obbso....obsso.........",
    ".........obbso....obsso.........",
    "........olbbbso..obbbsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ]
});
