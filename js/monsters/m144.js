// No.144 ムーンウサギ — 月光のウサギ。餅をつく杵を持つ（つき・ノーマル/ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 144,
  id: "muun_usagi",
  name: "ムーンウサギ",
  category: "げっこうモンスター",
  desc: "まんげつの よるに きねを ふりおろして もちを つく。その もちを たべると いい ゆめが みられる。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 72, atk: 85, def: 60, spd: 70 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "きねハンマー",   type: "normal", power: 80, acc: 85,  effect: "none" },
    { name: "げっこうだん",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "つきみだんご",   type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "シャドーパンチ", type: "ghost",  power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#e0cc66",
  palette: {
    "o": "#2e2640",  // アウトライン（暗い藍紫）
    "y": "#e0cc66",  // 月光イエロー（テーマ色）
    "d": "#b09a3e",  // 影
    "l": "#f8ecae",  // ハイライト・おなか
    "c": "#ffd83d",  // 三日月の金
    "p": "#f4a9b0",  // 耳のうち
    "w": "#ffffff",  // 白目のかがやき
    "k": "#8a5a32",  // きねの木（暗）
    "h": "#c08a50"   // きねの木（明）
  },
  front: [
    "................................",
    "................................",
    "............oo.....oo...........",
    "..ooooooo..oyyo...oyyo..........",
    "..ohhkkko..oypyo..oypyo.........",
    "..ohhkkko..oypyo..oypyo.........",
    "..ohhkkko..oypyo..oypyo.........",
    "..ohhkkko..oyyo...oyyo..........",
    "..ooooooo..oyyo...oyyo..........",
    "....okho.oyyyyyyyyyyyyo.........",
    "....okho.oyyyyccyyyyyyo.........",
    "....okho.oyyyycyyyyyydo.........",
    "....okho.oyowyccyyyowdo.........",
    "....okho.oyooyyyyyyoodo.........",
    "....okho.oyooyyyyyyoodo.........",
    "....okho.oyyyyyooyyyydo.........",
    "....okho.oyyyyyyyyyyddo.........",
    "....okhooooyyyyyyyyyyo..........",
    "....oyyyyyyyyyyyyyyyyo..........",
    "....okhooooyyllllllyyo..........",
    "....okho..oyyllllllydo..........",
    "....okho..oyyllllllydo..........",
    "....okho..oyyllllllydo..........",
    "....okho..oyyllllllydo..........",
    "....okho..oyyyllllyydo..........",
    "....okho..oyyyyyyyyydo..........",
    "....okho..oyydo..oyydo..........",
    "....oooo..oyyydo.oyyydo.........",
    ".........oyyyydo.oyyyydo........",
    ".........ooooooo.ooooooo........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "............oo.....oo...........",
    "...........oyyo...oyyo.ooooooo..",
    "...........oydyo..oydyoohhkkko..",
    "...........oydyo..oydyoohhkkko..",
    "...........oydyo..oydyoohhkkko..",
    "...........oyyo...oyyo.ohhkkko..",
    "...........oyyo...oyyo.ooooooo..",
    ".........oyyyyyyyyyyyyo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........olyyyyyyyyyddo..okho...",
    ".........oyyyyyyyyyyddo..okho...",
    "..........oyyyyyyyyyyo...okho...",
    "..........oyyyyyyyyyyyyyyyyyyo..",
    "..........oyyyyyyyyyyoooookho...",
    "..........oyyyyyyyyydo...okho...",
    "..........oyyyllllyydo...okho...",
    "..........oyyllllllydo...okho...",
    "..........oyyllllllydo...okho...",
    "..........oyyyllllyydo...okho...",
    "..........oyyyyyyyyydo...okho...",
    "..........oyydo..oyydo...okho...",
    "..........oyydo..oyydo...oooo...",
    ".........oyyddo..oyyddo.........",
    ".........oooooo..oooooo.........",
    "................................",
    "................................"
  ]
});
