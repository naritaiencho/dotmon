// No.150 リュウマオウ —【伝説】No.150の魔竜王。漆黒の体に紫の炎。最強の存在感（ドラゴン/ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 150,
  id: "ryuumaou",
  name: "リュウマオウ",
  category: "まおうモンスター",
  desc: "しっこくの からだに むらさきの ほのおを まとう まおう。そのちからは すべてを のみこむと いう。",
  stage: 9,
  types: ["dragon", "ghost"],
  stats: { hp: 100, atk: 130, def: 95, spd: 90 },
  catchRate: 10,
  evolvesTo: null,
  moves: [
    { name: "まりゅうほう", type: "dragon", power: 90, acc: 80,  effect: "none" },
    { name: "やみのごうか", type: "ghost",  power: 75, acc: 90,  effect: "burn" },
    { name: "まおうのめ",   type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "じごくのつめ", type: "dragon", power: 65, acc: 100, effect: "none" }
  ],
  themeColor: "#9b3fd9",
  palette: {
    "o": "#120821",  // アウトライン（闇）
    "k": "#2c1b40",  // 漆黒の体
    "s": "#44295e",  // 体の浮き上がる影
    "p": "#9b3fd9",  // 紫の炎（テーマ色）
    "m": "#c98aff",  // 炎の輝き・ツメ
    "e": "#f070ff",  // 目の魔光
    "w": "#ffffff"   // キバ・ツメの先
  },
  front: [
    "................................",
    ".......oo..............oo.......",
    "......osso............osso......",
    "..p...osso............osso...p..",
    ".pp....osso..........osso....pp.",
    ".pmp....ossoooooooooosso....pmp.",
    ".pmp....ossokkkkkkkkosso....pmp.",
    "..pp.....okkkkkkkkkkkko.....pp..",
    ".oo......okeekkkkkkeeko......oo.",
    ".oko.....okeekkkkkkeeko.....oko.",
    ".okko....okkkkkkkkkkkko....okko.",
    "okkko....okwokwokwokwko....okkko",
    "okkko....ookkkkkkkkkkoo....okkko",
    "okkko...okkkkkkkkkkkkkko...okkko",
    "okkko.okkookskkskkskkookko.okkko",
    "okkko.okkookskkskkskkookko.okkko",
    "okkko.okkookskkskkskkookko.okkko",
    ".okko.owmwookkkkkkkkoowmwo.okko.",
    "..oko.....okssssssssko.....oko..",
    "...oo.....okssssssssko.....oo...",
    "..........okssssssssko..........",
    "..........okssssssssko..........",
    "..........okkkkkkkkkko..........",
    ".......p..okkkkkkkkkko..p.......",
    ".........okkkso..okkkso.........",
    ".........okkkso..okkkso.........",
    ".........okkkso..okkkso.........",
    ".......okkkkkso..okkkkkso.......",
    "......owkkkkwso..owkkkkwso......",
    "......ooooooooo..ooooooooo......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".......oo..............oo.......",
    "......osso............osso......",
    "..p...osso............osso...p..",
    ".pp....osso..........osso....pp.",
    ".pmp....ossoooooooooosso....pmp.",
    ".pmp....ossokkkkkkkkosso....pmp.",
    "..pp.....okkkkkkkkkkkko.....pp..",
    ".oo......okkkkkkkkkkkko......oo.",
    ".oko.....okkkkkkkkkkkko.....oko.",
    ".okko....okkkkkkkkkkkko....okko.",
    "okkko....okkkkkkkkkkkko....okkko",
    "okkko....ookkkkkkkkkkoo....okkko",
    "okkko...okkkkkkkkkkkkkko...okkko",
    "okkko.okkookkkksskkkkookko.okkko",
    "okkko.okkookkkksskkkkookko.okkko",
    "okkko.okkookkkksskkkkookko.okkko",
    ".okko.okkkookkkksskkkkookkko.oko",
    "..oko.....okkkksskkkko.....oko..",
    "...oo.....okkkksskkkko.....oo...",
    "..........okkkksskkkko..........",
    "..........okkkkkkkkkko..........",
    "..........okkkkkkkkkkkkko.......",
    "..........okkkkkkkkkko.okko.....",
    ".........okkkso..okkkso.okko....",
    ".........okkkso..okkkso..okko...",
    ".........okkkso..okkkso..ommo...",
    ".......okkkkkso..okkkkkso.oo....",
    "......okkkkkkso..okkkkkkso......",
    "......ooooooooo..ooooooooo......",
    "................................",
    "................................"
  ]
});
