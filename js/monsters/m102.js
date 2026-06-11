// No.102 イチマツン — 市松人形の霊。髪が伸びる（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 102,
  id: "ichimatsun",
  name: "イチマツン",
  category: "いちまつモンスター",
  desc: "かなしい おもいでを すいこんで かみが のびる。よなかに ぱちりと めを あけて もちぬしを さがす。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 70, atk: 70, def: 65, spd: 55 },
  catchRate: 110,
  evolvesTo: { id: "noroidooru", level: 34 },
  moves: [
    { name: "かみのびムチ",   type: "ghost",  power: 55, acc: 95,  effect: "none" },
    { name: "じーっとみる",   type: "ghost",  power: 0,  acc: 100, effect: "paralyze" },
    { name: "にんぎょうづき", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "かみがらみ",     type: "ghost",  power: 60, acc: 90,  effect: "spd_down" }
  ],
  themeColor: "#e0345a",
  palette: {
    "o": "#240c12",  // アウトライン（やみ）
    "h": "#381a22",  // ながいかみ
    "g": "#5c2e3c",  // かみのつや
    "f": "#f6e0c4",  // かおのクリーム
    "s": "#d8b896",  // かおの影
    "r": "#e0345a",  // きものの赤（テーマ色）
    "d": "#9c2040",  // 赤の影
    "w": "#ffffff",  // 白目・きものがら
    "k": "#f0a0b4",  // ほっぺ
    "y": "#ffd866"   // おびの黄
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ohhhhhhhhhho..........",
    ".........ohhhhhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhffffffffffhho........",
    "........ohhfwwffffwwfhho........",
    "........ohhfowffffowfhho........",
    "........ohhkffffffffkhho........",
    "........ohhfffooffffshho........",
    "........ohhffffffffsshho........",
    "........ohhorrrddrrrohho........",
    ".......ohhorrrrddrrrrohho.......",
    "......ohhorrrrrddrrrrrohho......",
    "......ohhorwrrrddrrrwrohho......",
    "......ohhoffrrrddrrrffohho......",
    "......ohhoyyyyyyyyyyyyohho......",
    "......ohhorrrrrrrrrrrdohho......",
    "......ohhorrrrrrrrrrrdohho......",
    ".....ohhhorrrrrrrrrrrdohhho.....",
    ".....ohhhorrrrrrrrrrrdohhho.....",
    ".....ohhhodrrrrrrrrrrdohhho.....",
    ".....ohhhoooooooooooooohhho.....",
    ".....ohhho............ohhho.....",
    "......ooo..............ooo......",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ohhhhhhhhhho..........",
    ".........ohgghhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    "........ohhhhhhhhhhhhhho........",
    ".......orrohhhhhhhhhhorro.......",
    "......orrrohhhhhhhhhhorrro......",
    "......orrrohhhhhhhhhhorrro......",
    "......orrrohhhhhhhhhhorrro......",
    "......orrrohhoyyyyohhorrro......",
    "......orrrohhoyooyohhorrro......",
    "......orrrohhoyyyyohhorrro......",
    ".....ohhhorrohhhhhhorrohhho.....",
    ".....ohhhorrohhhhhhorrohhho.....",
    ".....ohhhodrohhhhhhordohhho.....",
    ".....ohhhoooohhhhhhoooohhho.....",
    ".....ohhho..ohhhhhho..ohhho.....",
    "......ooo....oooooo....ooo......",
    "................................",
    "................................",
    "................................"
  ]
});
