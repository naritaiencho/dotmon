// No.076 ヨルバット — 夜の大コウモリ。翼の裏に月模様（ノーマル/ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 76,
  id: "yorubatto",
  name: "ヨルバット",
  category: "つきよモンスター",
  desc: "つきの でない よるに あらわれる おおコウモリ。つばさの うらの つきもようで なかまと あいずを おくる。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 65, atk: 70, def: 50, spd: 90 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "やみのつばさ",   type: "ghost",  power: 65, acc: 95,  effect: "none" },
    { name: "つばさカッター", type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "つきよのまい",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "おどろかし",     type: "ghost",  power: 45, acc: 100, effect: "paralyze" }
  ],
  themeColor: "#7848b0",
  palette: {
    "o": "#1c1030",  // アウトライン（暗紫）
    "p": "#7848b0",  // メインの紫（テーマ色）
    "s": "#4c2c7c",  // 影
    "l": "#a888d8",  // ハイライト
    "k": "#38205c",  // 翼のまく
    "y": "#f0e088",  // 月もよう・ひかる目",
    "m": "#d8c4ee",  // みみのうち
    "w": "#ffffff"   // きば
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........omo........omo.........",
    ".........omo........omo.........",
    ".........omoooooooooomo.........",
    "..........olppppppppso..........",
    "..........opooppppoopo..........",
    "..oo......opyyppppyyso......oo..",
    "..oko.....opyoppppyoso.....oko..",
    "..okko....opppppppppso....okko..",
    "..okkko...oppowoowopso...okkko..",
    "..okkkko..oppppppppsso..okkkko..",
    "..okkkkkkoolppppppppsookkkkkko..",
    "..okkyykkoolppppppppsookkyykko..",
    "..okykkkkoopppppppppsookkkkyko..",
    "..okykkkkoopppppppppsookkkkyko..",
    "..okkyykkoopppppppppsookkyykko..",
    "..okkkkkkoopppppppppsookkkkkko..",
    "..okkokkkoopppppppppsookkkokko..",
    "...okooko.opppppppppso.okooko...",
    "..........opppppppppso..........",
    "..........oppppppppsso..........",
    "..........oppppppppsso..........",
    "...........oooooooooo...........",
    "............opo..oso............",
    "...........oppo..osso...........",
    "...........oooo..oooo...........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........oso........oso.........",
    ".........oso........oso.........",
    ".........osooooooooooso.........",
    "..........olppppppppso..........",
    "..........olppppppppso..........",
    "..oo......opppppppppso......oo..",
    "..oko.....opppppppppso.....oko..",
    "..okko....opppppppppso....okko..",
    "..okkko...opppppppppso...okkko..",
    "..okkkko..oppppppppsso..okkkko..",
    "..okkkkkkoolppppppppsookkkkkko..",
    "..okkkkkkoolppppppppsookkkkkko..",
    "..okkkkkkoopppppppppsookkkkkko..",
    "..okkkkkkoopppppppppsookkkkkko..",
    "..okkkkkkoopppppppppsookkkkkko..",
    "..okkkkkkoopppppppppsookkkkkko..",
    "..okkokkkoopppppppppsookkkokko..",
    "...okooko.opppppppppso.okooko...",
    "..........opppppppppso..........",
    "..........oppppppppsso..........",
    "..........oppppppppsso..........",
    "...........oooooooooo...........",
    "............oso..oso............",
    "...........osso..osso...........",
    "...........oooo..oooo...........",
    "................................",
    "................................",
    "................................"
  ]
});
