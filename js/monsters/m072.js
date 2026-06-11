// No.072 キョリュウガ — 完全復活した巨竜。胸の化石渦巻きが金色に光る（いわ/ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 72,
  id: "kyoryuuga",
  name: "キョリュウガ",
  category: "ふっかつモンスター",
  desc: "かせきの ねむりから かんぜんに よみがえった きょりゅう。むねの うずまきが きんいろに かがやく。",
  stage: 3,
  types: ["rock", "dragon"],
  stats: { hp: 85, atk: 95, def: 90, spd: 60 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "がんせきほう",   type: "rock",   power: 75, acc: 90,  effect: "none" },
    { name: "ドラゴクラッシュ", type: "dragon", power: 80, acc: 85, effect: "none" },
    { name: "うずまきチャージ", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "しっぽなぎ",     type: "normal", power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#d8a048",
  palette: {
    "o": "#2c1c0c",  // アウトライン（暗茶）
    "a": "#d8a048",  // メインの琥珀色（テーマ色）
    "s": "#a07028",  // 影
    "l": "#f0d088",  // ハイライト
    "b": "#ece0c0",  // 骨板・きば・つの
    "g": "#9a8f78",  // 岩の鎧
    "d": "#6b6253",  // 岩の影
    "k": "#6c4418",  // 翼のまく
    "y": "#ffd860",  // 光る渦巻き
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "........oo............oo........",
    "........obo..........obo........",
    ".........obo........obo.........",
    "..........oboooooooobo..........",
    ".........ollaaaaaaaaaso.........",
    ".........oaooaaaaooaaso.........",
    ".........oawwaaaawwaaso.........",
    ".........oaowaaaaowaaso.........",
    "........oaaaaaaaaaaaaso.........",
    "........oaoboobooboaaso.........",
    "..oo.....oaaaaaaaaassso.....oo..",
    "..oko......oooooooooo......oko..",
    "..okko...olaaaaaaaaaaso...okko..",
    "..okkko..oaaggggggggaso..okkko..",
    "..okkkko.oagglggggggaso.okkkko..",
    "..okkbkkooaggyyyyyggasookkbkko..",
    "..okkbkkooaggggggyggasookkbkko..",
    "...okbkkooaggyyygyggasookkbko...",
    "....okkkooaggygggyggasookkko....",
    ".....okkooaggyyyyyggasookko.....",
    ".......oooaaggggggdaasooo.......",
    ".........oaaaggggddaasooo.......",
    ".........oaaaaaaaaaaasoaaso.....",
    ".........oaaaaaaaaaassoaabso....",
    ".........oaaaaaaaaasssoasso.....",
    ".........oooooooooooooooo.......",
    ".........oaaaso..oaasso.........",
    ".........oaaaso..oaasso.........",
    "........obaaaso..obaasso........",
    "........ooooooo..ooooooo........",
    "................................"
  ],
  back: [
    "................................",
    "........oo............oo........",
    "........obo..........obo........",
    ".........obo........obo.........",
    "..........oboooooooobo..........",
    ".........ollaaaaaaaaaso.........",
    ".........olaaaaaaaaaaso.........",
    ".........oaaaaaaaaaaaso.........",
    ".........oaaaaaaaaaasso.........",
    ".........oaaaaaaaaaasso.........",
    ".........oaaaaaaaaaasso.........",
    "..oo.....oaaaaaaaaassso.....oo..",
    "..oko......oooooooooo......oko..",
    "..okko...olaaaabbaaaaso...okko..",
    "..okkko..oaaaabbbbaaaso..okkko..",
    "..okkkko.oaaaaabbaaaaso.okkkko..",
    "..okkbkkooaaaabbbbaaasookkbkko..",
    "..okkbkkooaaaaabbaaaasookkbkko..",
    "...okbkkooaaaabbbbaaasookkbko...",
    "....okkkooaaaaabbaaaasookkko....",
    ".....okkooaaaabbbbaaasookko.....",
    ".......oooaaaaabbaaaasooo.......",
    ".........oaaaaabbaaassooo.......",
    ".........oaaaaaaaaaasoaaso......",
    ".........oaaaaaaaaaasoaabso.....",
    ".........oaaaaaaaaassoasso......",
    ".........ooooooooooooooo........",
    ".........oaasso..oaasso.........",
    ".........oaasso..oaasso.........",
    "........oaaasso..oaaasso........",
    "........ooooooo..ooooooo........",
    "................................"
  ]
});
