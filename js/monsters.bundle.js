// 自動生成: node tools/bundle.js（直接編集禁止 — 元は js/monsters/*.js）

// ===== m001.js =====
// No.001 メバエル — 双葉の芽が生えた小さな草ネコ（スターター・くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 1,
  id: "mebaeru",
  name: "メバエル",
  category: "ふたばモンスター",
  desc: "あたまの ふたばで ひざしを あびて げんきを たくわえる。ひなたで ひるねを するのが だいすき。",
  stage: 1,
  types: ["grass"],
  stats: { hp: 46, atk: 50, def: 42, spd: 57 },
  catchRate: 190,
  evolvesTo: { id: "riifen", level: 16 },
  moves: [
    { name: "はっぱカット", type: "grass",  power: 40, acc: 100, effect: "none" },
    { name: "とびつき",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ひなたぼっこ", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "リーフスピン", type: "grass",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#58c44a",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#58c44a",  // メインの緑（テーマ色）
    "d": "#379a3c",  // 影の緑
    "l": "#a6e87e",  // ハイライト
    "s": "#86e85a",  // 双葉・しっぽの葉
    "c": "#f8efcf",  // 胸とおなかのクリーム
    "p": "#f4a9b0",  // ほっぺのピンク
    "w": "#ffffff"   // 白目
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
    "..........oo......oo............",
    ".........osso....osso...........",
    ".........ossso..ossso...........",
    "..........oooossoooo............",
    "........o....osso....o..........",
    ".......opo...osso...opo.........",
    ".......oggooooooooooggo.........",
    ".......ogllowggggowgggo.........",
    ".......oglgowggggowggdo.........",
    ".......ogggowggggowggdo.........",
    ".......ogpggggggggggpdo.........",
    ".......ogggggoogggggddo.........",
    "........oggggggggggddo..........",
    ".........oooooooooooo...........",
    "..........ogccccccgo.oo.........",
    "..........ogccccccgoosso........",
    "..........ogccccccgoosso........",
    ".........oggccccccggoogo........",
    ".........oggccccccgdoogo........",
    ".........oggccccccgdooo.........",
    ".........ogcccocccgdo...........",
    ".........ogcccocccgdo...........",
    ".........oooooooooooo...........",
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
    "..........oo......oo............",
    ".........osso....osso...........",
    ".........ossso..ossso...........",
    "..........oooossoooo............",
    "........o....osso....o..........",
    ".......ogo...osso...ogo.........",
    ".......oggooooooooooggo.........",
    ".......ogllgggggggggggo.........",
    ".......oggggggggggggddo.........",
    ".......oggggggggggggddo.........",
    ".......oggggggggggggddo.........",
    ".......oggggggggggggddo.........",
    "........oggggggggggddo..........",
    ".........oooooooooooo...........",
    "..........ogggssggdo.oo.........",
    "..........ogggssggdoosso........",
    "..........ogggssggdoosso........",
    ".........oggggssggddoogo........",
    ".........oggggggggddoogo........",
    ".........oggggggggddooo.........",
    ".........oggggggggddo...........",
    ".........oggoggggoddo...........",
    ".........oooooooooooo...........",
    "................................"
  ]
});

// ===== m002.js =====
// No.002 リーフェン — 葉のたてがみが生えた若い草ネコ。すらり俊敏（メバエルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 2,
  id: "riifen",
  name: "リーフェン",
  category: "あおばモンスター",
  desc: "もりを かけぬける はやさは いちばん。くびの はっぱは はしるほど みずみずしく かがやく。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 58, atk: 64, def: 48, spd: 88 },
  catchRate: 120,
  evolvesTo: { id: "shinrion", level: 32 },
  moves: [
    { name: "リーフエッジ", type: "grass",  power: 60, acc: 95,  effect: "none" },
    { name: "しっぷうづき", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "かぜがまえ",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "このはあらし", type: "grass",  power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4eb845",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#4eb845",  // メインの緑（テーマ色）
    "d": "#2f8f36",  // 影の緑
    "l": "#a6e87e",  // ハイライト
    "s": "#86e85a",  // たてがみ・耳の葉
    "e": "#2e7a2a",  // 濃い葉・しっぽ
    "c": "#f8efcf",  // 胸のクリーム
    "p": "#f4a9b0",  // ほっぺのピンク
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o........o............",
    ".........oso......oso...........",
    ".........osso....osso...........",
    ".......ooossoooooossooo.........",
    ".......oglgggggggggggdo.oso.....",
    ".......oglggggggggggddooslso....",
    ".......oggowgggggowggdoossseo...",
    ".......oggowgggggowggdoosseeo...",
    ".......ogggggooggggggdo.oeeo....",
    ".......ogpggggggggggpdo.oeo.....",
    "........oggggggggggddo..oeo.....",
    "......ossssssssssssssseo.oeo....",
    "......oso..oso..oso.oeo.oeo.....",
    ".........oggggggggddo..oeo......",
    ".........ogccccccgddo.oeo.......",
    ".........ogccccccgddoeeo........",
    ".........ogccccccgddoeo.........",
    "..........ogccccgddo............",
    "..........ogccccgddo............",
    ".........oggccccggddo...........",
    ".........oggggooggddo...........",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oooo..oooo............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o........o............",
    ".........oso......oso...........",
    ".........osso....osso...........",
    ".......ooossoooooossooo.........",
    ".......oglggggggggggggo.oso.....",
    ".......oglgggggggggggdooslso....",
    ".......oggggggggggggddoossseo...",
    ".......oggggggggggggddoosseeo...",
    ".......oggggggggggggddo.oeeo....",
    ".......oggggggggggggddo.oeo.....",
    "........oggggggggggddo..oeo.....",
    "......ossssssssssssssseo.oeo....",
    "......oso..oso..oso.oeo.oeo.....",
    ".........oggggggggddo...oeo.....",
    ".........oggggggggddo.oeo.......",
    ".........oggggsgggddoeeo........",
    ".........ogggsssggddoeo.........",
    "..........oggsgggddo............",
    "..........oggggggddo............",
    ".........oggggggggddo...........",
    ".........oggggooggddo...........",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oggo..ogdo............",
    "..........oooo..oooo............",
    "................................"
  ]
});

// ===== m003.js =====
// No.003 シンリオン — 葉と花のたてがみが燃え上がる森の王ライオン（リーフェンの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 3,
  id: "shinrion",
  name: "シンリオン",
  category: "しんりんモンスター",
  desc: "もりの おうじゃ。たてがみの はなが さくと もり ぜんたいが ざわめき よろこぶと いわれる。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 80, atk: 95, def: 68, spd: 92 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "じゅかいのキバ", type: "grass",  power: 75, acc: 95,  effect: "none" },
    { name: "はなふぶき",     type: "grass",  power: 60, acc: 100, effect: "none" },
    { name: "おたけび",       type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "キングプレス",   type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3fae3e",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#3fae3e",  // メインの緑（テーマ色）
    "d": "#277f2e",  // 影の緑
    "l": "#a6e87e",  // ハイライト
    "s": "#7fe055",  // たてがみの葉
    "e": "#2e7a2a",  // たてがみの影・しっぽ
    "c": "#f8efcf",  // マズルと胸のクリーム
    "p": "#f48fb0",  // たてがみの花ピンク
    "y": "#ffd866",  // 花のしべイエロー
    "w": "#ffffff"   // 白目・キバ
  },
  front: [
    "................................",
    "................................",
    "..........oo....oo....oo........",
    ".........osso..osso..osso.......",
    "........osspysssssssssssso......",
    ".......ossssssssssssssssssso....",
    "......ossssssssssssssssssssso...",
    "......ossssooooooooooossssso....",
    "......ossssogggggggggossssso....",
    ".....osppssogooggggoogossssso...",
    ".....ospyssogowgggowgosssssso...",
    "....ossssssogowgggowgossssseeo..",
    ".....osssssogccooccgdosssseeo...",
    ".....osssssogccccccgdosppeeo....",
    "......ossssogcwccwcgdosypeo.....",
    "......ossssogccccccgdossseo.....",
    ".......ooooooooooooooooooo......",
    ".......osoogggggggggggooso.o....",
    ".........oggcccccccggddo..oso...",
    ".........oggcccccccggddo.oslso..",
    ".........oggcccccccggddo.oeo....",
    ".........oggcccccccggddoeeo.....",
    ".........oggdooooooogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    "........olggdo....olggdo........",
    "........ogggdo....ogggdo........",
    "........oooooo....oooooo........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..........oo....oo....oo........",
    ".........osso..osso..osso.......",
    "........osssssssssssssssso......",
    ".......ossssssssssssssssssso....",
    "......ossssssssssssssssssssso...",
    "......osssssssssssssssssssso....",
    "......osssssssssssssssssssso....",
    ".....ossssssssssssssssseeeeo....",
    ".....ossssssssssssssssseeeeo....",
    "....osssssssssssssssssseeeeeo...",
    ".....ossssssssssssssssseeeeo....",
    ".....osspposssssssssssseeeeo....",
    "......ossssssssssssssseeeeo.....",
    "......ossssssssssssssseeeeo.....",
    ".......ooooooooooooooooooo.oso..",
    ".......osoogggggggggggoosooslso.",
    ".........ogggggggggggddo..oeo...",
    ".........oggggsssggggddo.oeo....",
    ".........oggggsssggggddoeeo.....",
    ".........ogggggggggggddo........",
    ".........oggdooooooogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    ".........oggdo.....ogddo........",
    "........olggdo....olggdo........",
    "........ogggdo....ogggdo........",
    "........oooooo....oooooo........",
    "................................"
  ]
});

// ===== m004.js =====
// No.004 ヒグマル — しっぽの先に小さな火が灯った子グマ（スターター・ほのお）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 4,
  id: "higumaru",
  name: "ヒグマル",
  category: "ひだねモンスター",
  desc: "しっぽの ひが きえると げんきを なくす。やまの はちみつを なめて ひを おおきく そだてる。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 54, atk: 58, def: 46, spd: 37 },
  catchRate: 190,
  evolvesTo: { id: "kaenguma", level: 16 },
  moves: [
    { name: "ひだねパンチ",  type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "くまでひっかき", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "つめみがき",    type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "しっぽファイア", type: "fire",   power: 60, acc: 90,  effect: "burn" }
  ],
  themeColor: "#c05a2e",
  palette: {
    "o": "#33180e",  // アウトライン（焦げ茶）
    "b": "#c05a2e",  // メインの赤茶（テーマ色）
    "d": "#8f3c1c",  // 影の赤茶
    "l": "#e08a52",  // ハイライト
    "m": "#f2cf9a",  // マズルとおなかのクリーム
    "f": "#ff8c28",  // 炎オレンジ
    "y": "#ffd84e",  // 炎イエロー
    "w": "#ffffff"   // 白目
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
    ".........ooo......ooo...........",
    ".........omo......omo...........",
    ".........oooooooooooo...........",
    "........obllbbbbbbbbdo..........",
    "........obbowbbbbowbdo..........",
    "........obbowbbbbowbdo..........",
    "........obbbmmmmmmbbdo..........",
    "........obbbmmoommbbdo..........",
    "........obbbmmommmbbdo..........",
    "........obbbbbbbbbbbbo..........",
    "........obbbbmmmmbbddo.oo.......",
    "........obbbbmmmmbbddooyfo......",
    "........obbbbmmmmbbddoofyo......",
    "........obbbbmmmmbbddoofo.......",
    "........obbbbmmmmbbddobo........",
    "........obbbbmmmmbbddoo.........",
    "........obbbbbbbbbbddo..........",
    "........obbbbboobbbbbo..........",
    "........obbdbboobbdbbo..........",
    ".........obbbo..obbbo...........",
    ".........ooooo..ooooo...........",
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
    ".........ooo......ooo...........",
    ".........omo......omo...........",
    ".........oooooooooooo...........",
    "........obllbbbbbbbbbo..........",
    "........obbbbbbbbbbbbo..........",
    "........obbbbbbbbbbbbo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbboobbdddo..........",
    "........obbbboyfobdddo..........",
    "........obbbbofyobdddo..........",
    "........obbbboooobdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbbbbbbdddo..........",
    "........obbbbboobbbbbo..........",
    "........obbdbboobbdbbo..........",
    ".........obbbo..obbbo...........",
    ".........ooooo..ooooo...........",
    "................................"
  ]
});

// ===== m005.js =====
// No.005 カエングマ — 背中に炎が灯った二足歩行の若グマ（ヒグマルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 5,
  id: "kaenguma",
  name: "カエングマ",
  category: "ほむらモンスター",
  desc: "せなかの ほのおは おこると たかく もえあがる。はちみつより からい きのみが だいこうぶつ。",
  stage: 2,
  types: ["fire"],
  stats: { hp: 70, atk: 76, def: 56, spd: 52 },
  catchRate: 120,
  evolvesTo: { id: "goukaou", level: 34 },
  moves: [
    { name: "かえんづめ",     type: "fire",   power: 60, acc: 95,  effect: "none" },
    { name: "くまパンチ",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "せなかのほのお", type: "fire",   power: 0,  acc: 100, effect: "atk_up" },
    { name: "ヒートハッグ",   type: "fire",   power: 70, acc: 90,  effect: "burn" }
  ],
  themeColor: "#c05a2e",
  palette: {
    "o": "#33180e",  // アウトライン（焦げ茶）
    "b": "#c05a2e",  // メインの赤茶（テーマ色）
    "d": "#8f3c1c",  // 影の赤茶
    "l": "#e08a52",  // ハイライト
    "m": "#f2cf9a",  // マズルとおなかのクリーム
    "f": "#ff8c28",  // 炎オレンジ
    "y": "#ffd84e",  // 炎イエロー
    "w": "#ffffff"   // 白目・ツメ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "......o...ooo......ooo...o......",
    ".....oyo..omo......omo..oyo.....",
    "....ofyo.oooooooooooo.ofyo......",
    "....ofyoobllbbbbbbbbbddoofyo....",
    "....ofyoobboobbbboobbddoofyo....",
    "....ofyoobbowbbbbowbbddoofyo....",
    "....ofyoobbowbbbbowbbddoofyo....",
    "....offoobbmmmmmmmmbbddooffo....",
    ".....oo.obbmmmoommmbbddo.oo.....",
    "........obbmwmmmmwmbbddo........",
    "........obbmmmmmmmmbbddo........",
    ".........oooooooooooooo.........",
    ".........obbbbbbbbbbddo.........",
    "......oboobbbmmmmmmbddoodo......",
    "......oboobbbmmmmmmbddoodo......",
    "......oboobbbmmmmmmbddoodo......",
    "......owoobbbmmmmmmbddoowo......",
    ".........obbbmmmmmmbddo.........",
    ".........obbbmmmmmmbddo.........",
    ".........obbbbmmmmbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbdoooooobddo.........",
    ".........obbdo....obddo.........",
    ".........obbdo....obddo.........",
    "........olbbdo...olbddo.........",
    "........oooooo...oooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........ooo......ooo..........",
    "..........obo......obo..........",
    "........oooooooooooooooo........",
    "........obllbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........oooooooooooooooo........",
    ".........obbboobbobbddo.........",
    ".........obboffyyfobddo.........",
    "......obooboffyyyyfoddoodo......",
    "......obooboffyyyyfoddoodo......",
    "......obooboffyyyyfoddoodo......",
    "......oooobboffyyfobddoooo......",
    ".........obbbofffobbddo.........",
    ".........obbbbooobbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbdoooooobddo.........",
    ".........obbdo....obddo.........",
    ".........obbdo....obddo.........",
    "........obbbdo...obbddo.........",
    "........oooooo...oooooo.........",
    "................................"
  ]
});

// ===== m006.js =====
// No.006 ゴウカオウ — 業火を背負う巨大なクマの王。肩から火柱（カエングマの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 6,
  id: "goukaou",
  name: "ゴウカオウ",
  category: "ごうかモンスター",
  desc: "かたから ふきあげる ひばしらは そらを こがす。いかりが たかまるほど ほのおは しろく なる。",
  stage: 3,
  types: ["fire"],
  stats: { hp: 96, atk: 110, def: 80, spd: 54 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "ごうかのツメ",   type: "fire",   power: 80, acc: 90,  effect: "none" },
    { name: "おうじゃパンチ", type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "ひばしらガード", type: "fire",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ヘルファイア",   type: "fire",   power: 90, acc: 75,  effect: "burn" }
  ],
  themeColor: "#b3512a",
  palette: {
    "o": "#33180e",  // アウトライン（焦げ茶）
    "b": "#b3512a",  // メインの赤茶（テーマ色）
    "d": "#823517",  // 影の赤茶
    "l": "#d97f4a",  // ハイライト
    "m": "#f2cf9a",  // マズルとおなかのクリーム
    "f": "#ff8c28",  // 炎オレンジ
    "y": "#ffd84e",  // 炎イエロー
    "w": "#ffffff"   // 白目・キバ・ツメ
  },
  front: [
    "...o........................o...",
    "..oyo......................oyo..",
    "..ofyo....................oyfo..",
    "..offyo...ooo......ooo..oyffo...",
    "..offyo..oobooooooooboo.oyffo...",
    "..offyo..obllbbbbbbbddo.oyffo...",
    "..ofyyo..obboobbbbooddo.oyyfo...",
    "..offyo..obbowbbbbowddo.oyffo...",
    "..ofyyo..obbowbbbbowddo.oyyfo...",
    "..offyo..obmmmmmmmmmddo.oyffo...",
    "..ofyyo..obmmoooommmddo.oyyfo...",
    "..offyo..obmwmmmmwmmddo.oyffo...",
    "..ofyyo..obmmmmmmmmmddo.oyyfo...",
    "..offyo..oooooooooooooo.oyffo...",
    "..offyoobbbbbbbbbbbbbdddooyffo..",
    ".....obbbbbbbbbbbbbbbbddddo.....",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...obbdoobbmmmmmmmmbbddoobddo...",
    "...owwwoobbmmmmmmmmbbddoowwwo...",
    "........obbmmmmmmmmbbddo........",
    "........obbmmmmmmmmbbddo........",
    "........obbbmmmmmmbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbdoooooooobddo........",
    "........obbdo......obddo........",
    "........obbdo......obddo........",
    ".......olbbdo.....olbddo........",
    ".......oooooo.....oooooo........"
  ],
  back: [
    "...o........................o...",
    "..oyo......................oyo..",
    "..ofyo....................oyfo..",
    "..offyo...ooo......ooo..oyffo...",
    "..offyo..oobooooooooboo.oyffo...",
    "..offyo..obllbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..obbbbbbbbbbddo.oyffo...",
    "..ofyyo..obbbbbbbbbbddo.oyyfo...",
    "..offyo..oooooooooooooo.oyffo...",
    "..offyoobbbbbbbbbbbbbdddooyffo..",
    ".....obbbbbbbbbbbbbbbbddddo.....",
    "...obbdoobboffyyffobbddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdooboffyyyyffobddoobddo...",
    "...obbdoobboffyyffobbddoobddo...",
    "...obbdoobbbofyyfobbdddoobddo...",
    "...obbdoobbbboffobbbdddoobddo...",
    "........obbbbboobbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbdoooooooobddo........",
    "........obbdo......obddo........",
    "........obbdo......obddo........",
    ".......obbbdo.....obbddo........",
    ".......oooooo.....oooooo........"
  ]
});

// ===== m007.js =====
// No.007 プカガメ — 水にぷかぷか浮かぶのが得意な子ガメ。まんまる甲羅（スターター・みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 7,
  id: "pukagame",
  name: "プカガメ",
  category: "うきがめモンスター",
  desc: "まんまるの こうらは うきわの ように みずに うく。なみに ゆられて ねむるのが とくいワザ。",
  stage: 1,
  types: ["water"],
  stats: { hp: 56, atk: 42, def: 60, spd: 42 },
  catchRate: 190,
  evolvesTo: { id: "namigamesu", level: 16 },
  moves: [
    { name: "あわてっぽう",  type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "こうらタックル", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ぷかぷかうき",  type: "water",  power: 0,  acc: 100, effect: "def_up" },
    { name: "なみカッター",  type: "water",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#5aa9e0",
  palette: {
    "o": "#142840",  // アウトライン（濃紺）
    "b": "#5aa9e0",  // メインの水色（テーマ色・肌）
    "d": "#3a7cba",  // 影の青
    "l": "#aadcf2",  // ハイライト
    "s": "#2e62b4",  // 甲羅の濃青
    "h": "#4a86d2",  // 甲羅の模様
    "m": "#f2e6c2",  // おなかのクリーム
    "w": "#ffffff"   // 白目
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
    "................................",
    "...........oooooooo.............",
    "..........obllbbbbbo............",
    "..........obowbbowbo............",
    "..........obowbbowbo............",
    "..........obowbbowbo............",
    "..........obboobbbbo............",
    "...........oooooooo.............",
    "........ooommmmmmmmooo..........",
    ".......ossommmmmmmmosso.........",
    "....oo.ossommmmmmmmosso.oo......",
    "...obboossommmmmmmmossoobbo.....",
    "....oo.ossommommommosso.oo......",
    ".......ossommmmmmmmosso.........",
    "........osommmmmmmmoso..........",
    ".........oommmmmmmmoo...........",
    "........obboooooooobbo..........",
    "........obbo......obbo..........",
    "........obbo......obbo..........",
    "........oooo......oooo..........",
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
    "............oooooo..............",
    "...........obllbbbo.............",
    "...........obbbbbdo.............",
    "...........obbbbbdo.............",
    "........oooobbbbbboooo..........",
    ".......osssobbbbbbossso.........",
    ".......oshhoooooooossso.........",
    ".......osssssshhsssssso.........",
    ".......osssshhsshhssddo.........",
    ".......osshhsssssshhddo.........",
    ".......osshhsssssshhddo.........",
    ".......osssshhsshhssddo.........",
    ".......osssssshhssssddo.........",
    ".......ossssssssssssddo.........",
    "........ossssssssssddo..........",
    ".........oooooooooooo...........",
    "........obbo..obo.obbo..........",
    "........obbo..obo.obbo..........",
    "........obbo..obo.obbo..........",
    "........oooo..ooo.oooo..........",
    "................................"
  ]
});

// ===== m008.js =====
// No.008 ナミガメス — 甲羅に波模様が出た青いウミガメ。ヒレが大きい（プカガメの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 8,
  id: "namigamesu",
  name: "ナミガメス",
  category: "おおなみモンスター",
  desc: "おおなみの ひに うまれた こだけが こうらに なみもようを もつと いわれる。およぎは いちりゅう。",
  stage: 2,
  types: ["water"],
  stats: { hp: 72, atk: 58, def: 84, spd: 46 },
  catchRate: 110,
  evolvesTo: { id: "taikaizaa", level: 33 },
  moves: [
    { name: "うずしおスピン", type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "ヒレビンタ",     type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "なみのたて",     type: "water",  power: 0,  acc: 100, effect: "def_up" },
    { name: "なみがしら",     type: "water",  power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a9bd8",
  palette: {
    "o": "#142840",  // アウトライン（濃紺）
    "b": "#4a9bd8",  // メインの青（テーマ色・肌）
    "d": "#3470ad",  // 影の青
    "l": "#aadcf2",  // ハイライト・波もよう
    "s": "#2e62b4",  // 甲羅の濃青
    "h": "#4a86d2",  // 甲羅の中間色
    "m": "#f2e6c2",  // おなかのクリーム
    "w": "#ffffff"   // 白目・なみの あわ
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
    "............oooooooo............",
    "..........obllbbbbbbdo..........",
    "..........obbowbbowbdo..........",
    "..........obbowbbowbdo..........",
    "..........obbbbbbbbddo..........",
    "..........obboooobbddo..........",
    "..........obbbbbbbbddo..........",
    "...........obbbbbbddo...........",
    ".........osssssssssssso.........",
    ".....obboosmmmmmmmmmmsoobdo.....",
    "....obbboosmmmmmmmmmmsoobbdo....",
    "....obbboosmmmommommmsoobbdo....",
    "....obbboosmmmmmmmmmmsoobbdo....",
    ".....obboosmmmmmmmmmmsoobdo.....",
    "......oboosmmmmmmmmmmsooodo.....",
    ".........osmmmmmmmmmmso.........",
    ".........osssssssssssso.........",
    ".........oooooooooooooo.........",
    "..........obbdo..obbdo..........",
    "..........obbdo..obbdo..........",
    ".........olbbdo.olbbdo..........",
    ".........oooooo.oooooo..........",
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
    "............oooooooo............",
    "...........obllbbbbdo...........",
    "...........obbbbbbbdo...........",
    "...........obbbbbbbdo...........",
    "...........ooooooooo............",
    ".........osssssssssssso.........",
    "........osssssssssssssso........",
    ".......ossssssssssssssssso......",
    "...obboosssssllwlsssssshoobdo...",
    "...obboosssllssllsssssshoobdo...",
    "...obboossllssssssllssshoobdo...",
    "...obboosllssssssssllsshoobdo...",
    "...obboosssssssssssssllhoobdo...",
    "....obooossssssssssssshhhoodo...",
    ".......ossssssssssssshhho.......",
    "........osssssssssssshho........",
    ".........osssssssssshho.........",
    ".........oooooooooooooo.........",
    "..........obbdo..obbdo..........",
    "..........obbdo..obbdo..........",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ]
});

// ===== m009.js =====
// No.009 タイカイザー — 大海の皇帝ガメ。甲羅から水砲、王冠のようなトサカ（ナミガメスの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 9,
  id: "taikaizaa",
  name: "タイカイザー",
  category: "たいかいモンスター",
  desc: "うみの こうてい と よばれる。こうらの おおづつから うちだす みずの たまは やまも くだく。",
  stage: 3,
  types: ["water"],
  stats: { hp: 90, atk: 76, def: 112, spd: 50 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "うみのたいほう", type: "water",  power: 80, acc: 90,  effect: "none" },
    { name: "こうらクラッシュ", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "しおのよろい",   type: "water",  power: 0,  acc: 100, effect: "def_up" },
    { name: "だいかいしょう", type: "water",  power: 90, acc: 75,  effect: "none" }
  ],
  themeColor: "#3f8fd2",
  palette: {
    "o": "#142840",  // アウトライン（濃紺）
    "b": "#3f8fd2",  // メインの青（テーマ色・肌）
    "d": "#2c6aa8",  // 影の青
    "l": "#aadcf2",  // ハイライト・波もよう
    "s": "#28549c",  // 甲羅の濃紺
    "h": "#4a86d2",  // 甲羅の中間色・水砲
    "m": "#f2e6c2",  // おなかのクリーム
    "y": "#ffd84e",  // 王冠のトサカ",
    "w": "#ffffff"   // 白目・しぶき
  },
  front: [
    ".............o..o..o............",
    "............oyooyooyo...........",
    ".....l.l....oyyyyyyyo...l.l.....",
    "....ooooo..ooooooooooo..ooooo...",
    "....oshho.obllbbbbbbbdo.ohhso...",
    "....oshho.oboobbboobddo.ohhso...",
    "....oshho.obowbbbowbddo.ohhso...",
    "....oshho.obowbbbowbddo.ohhso...",
    "....oshho.obbooobbbbddo.ohhso...",
    "....oshho.obbbbbbbbbddo.ohhso...",
    "....oshho..ooooooooooo..ohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oshhoosmmmmmmmmmshdoohhso...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmommommmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....obbdoosmmommommmshdoobbdo...",
    "....obbdoosmmmmmmmmmshdoobbdo...",
    "....owwdoosmmmmmmmmmshdoowwdo...",
    ".........osmmmmmmmmmshdo........",
    ".........osmmmmmmmmmshdo........",
    ".........ossssssssssshdo........",
    ".........ooooooooooooooo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    "........olbbbdo..olbbddo........",
    "........ooooooo..ooooooo........",
    "................................"
  ],
  back: [
    ".............o..o..o............",
    "............oyooyooyo...........",
    "............oyyyyyyyo...........",
    "...........ooooooooooo..........",
    "...........obbbbbbbbdo..........",
    "...........obbbbbbbbdo..........",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..obbbbbbbbdo..ohhso...",
    "....oshho..ooooooooooo..ohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oshhoosssssssssssssoohhso...",
    "....oooooosssssssssssssoooooo...",
    ".......osssssssssssssshhho......",
    "......osssssssssssssssshhho.....",
    "......ossssssllwlsssssshhho.....",
    "......ossssllssllsssssshhho.....",
    "......osssllssssssllssshhho.....",
    "......ossllssssssssllsshhho.....",
    "......osssssssssssssllshhho.....",
    "......osssssssssssssssshhho.....",
    "......osssssssssssssssshhho.....",
    ".......osssssssssssssshhho......",
    "........osssssssssssshhho.......",
    "........ooooooooooooooooo.......",
    ".........obbbdooboobbddo........",
    ".........obbbdo.o.obbddo........",
    ".........obbbdo...obbddo........",
    ".........obbbdo...obbddo........",
    "........obbbbdo..obbbddo........",
    "........ooooooo..ooooooo........",
    "................................"
  ]
});

// ===== m010.js =====
// No.010 サボミ — 丸い小サボテン。短い手足ととぼけた顔（くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 10,
  id: "sabomi",
  name: "サボミ",
  category: "サボテンモンスター",
  desc: "さばくで のんびり そだつ ちいさな サボテン。あたまの はなは きげんが いい ひだけ さく。",
  stage: 1,
  types: ["grass"],
  stats: { hp: 50, atk: 48, def: 55, spd: 40 },
  catchRate: 220,
  evolvesTo: { id: "sabondo", level: 16 },
  moves: [
    { name: "トゲとばし",   type: "grass",  power: 40, acc: 100, effect: "none" },
    { name: "ころがり",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "みずたくわえ", type: "grass",  power: 0,  acc: 100, effect: "heal" },
    { name: "ニードルガン", type: "grass",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#3ecb72",
  palette: {
    "o": "#14301c",  // アウトライン（暗緑）
    "g": "#3ecb72",  // メインの緑（テーマ色）
    "d": "#2a9e54",  // 影の緑
    "l": "#8ce8a8",  // ハイライト
    "k": "#1e5c34",  // サボテンのすじ
    "p": "#f4a0c0",  // 花びらピンク
    "y": "#ffd866",  // 花のしん
    "w": "#ffffff"   // 白目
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
    "..............opo...............",
    ".............opypo..............",
    "..............opo...............",
    "............oooooo..............",
    "..........ollgggggdo............",
    ".........ollggggggddo...........",
    "........olgggggggggddo..........",
    ".......ooggowggggowgdoo.........",
    "........oggowggggowgdo..........",
    "........oggowggggowgdo..........",
    "........oggggggggggddo..........",
    ".......oogggggooggggdoo.........",
    "........ogkggggggggkdo..........",
    ".....oooogkggggggggkdoooo.......",
    ".....oggogkggggggggkdogdo.......",
    ".....oooogkggggggggkdoooo.......",
    ".........oggggggggddo...........",
    "..........oggggggddo............",
    "...........oooooooo.............",
    "............ogo..ogo............",
    "............ooo..ooo............",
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
    "..............opo...............",
    ".............opypo..............",
    "..............opo...............",
    "............oooooo..............",
    "..........ollgggggdo............",
    ".........ollggggggddo...........",
    "........olgggggggggddo..........",
    ".......oogggggggggggdoo.........",
    "........ogkgggkggggkdo..........",
    "........ogkgggkggggkdo..........",
    "........ogkgggkggggkdo..........",
    ".......oogkgggkggggkdoo.........",
    "........ogkgggkggggkdo..........",
    ".....oooogkgggkggggkdoooo.......",
    ".....oggogkgggkggggkdogdo.......",
    ".....oooogkgggkggggkdoooo.......",
    ".........oggggggggddo...........",
    "..........oggggggddo............",
    "...........oooooooo.............",
    "............ogo..ogo............",
    "............ooo..ooo............",
    "................................"
  ]
});

// ===== m011.js =====
// No.011 サボンド — 腕が生えたサボテン。トゲがいかつい（くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 11,
  id: "sabondo",
  name: "サボンド",
  category: "トゲうでモンスター",
  desc: "うでが はえると なわばりを まもる ために たたかう。トゲは いちまんぼん いじょう あると いわれる。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 65, atk: 72, def: 78, spd: 45 },
  catchRate: 120,
  evolvesTo: { id: "saboterasu", level: 34 },
  moves: [
    { name: "トゲアーム",     type: "grass",  power: 50, acc: 100, effect: "none" },
    { name: "サボテンパンチ", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "とげガード",     type: "grass",  power: 0,  acc: 100, effect: "def_up" },
    { name: "ミリオントゲ",   type: "grass",  power: 65, acc: 90,  effect: "none" }
  ],
  themeColor: "#3ecb72",
  palette: {
    "o": "#14301c",  // アウトライン（暗緑）
    "g": "#3ecb72",  // メインの緑（テーマ色）
    "d": "#2a9e54",  // 影の緑
    "l": "#8ce8a8",  // ハイライト
    "k": "#1e5c34",  // サボテンのすじ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "............olggggdo............",
    ".....oooo...olggggdo...oooo.....",
    ".....olgo...oowggwoo...ogdo.....",
    ".....olgo...oowggwoo...ogdo.....",
    ".....olgo...ogggggdo...ogdo.....",
    ".....olgo...ogooogdo...ogdo.....",
    ".....oggo...ogggggdo...ogdo.....",
    ".....oggo...ogkggkdo...ogdo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oooooooogkggkdoooooooo.....",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogggggdo............",
    "............oooooooo............",
    "...........ogo....ogo...........",
    "...........ooo....ooo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "............olggggdo............",
    ".....oooo...olggggdo...oooo.....",
    ".....olgo...olggggdo...ogdo.....",
    ".....olgo...olggggdo...ogdo.....",
    ".....olgo...olggggdo...ogdo.....",
    ".....olgo...ogkggkdo...ogdo.....",
    ".....oggo...ogkggkdo...ogdo.....",
    ".....oggo...ogkggkdo...ogdo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oooooooogkggkdoooooooo.....",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "............ogkggkdo............",
    "...........oogkggkdoo...........",
    "............ogkggkdo............",
    "............ogggggdo............",
    "............oooooooo............",
    "...........ogo....ogo...........",
    "...........ooo....ooo...........",
    "................................"
  ]
});

// ===== m012.js =====
// No.012 サボテラス — 巨大柱サボテン。花の冠、ガンマンのような風格（くさ・最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 12,
  id: "saboterasu",
  name: "サボテラス",
  category: "さばくおうモンスター",
  desc: "さばくの ぬしと よばれる おおサボテン。トゲを うちだす はやさは だれにも まけない。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 85, atk: 100, def: 85, spd: 70 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "はやうちトゲ",     type: "grass",  power: 55, acc: 100, effect: "none" },
    { name: "ガトリングソーン", type: "grass",  power: 85, acc: 80,  effect: "none" },
    { name: "さばくのまい",     type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "パワフルアーム",   type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3ecb72",
  palette: {
    "o": "#14301c",  // アウトライン（暗緑）
    "g": "#3ecb72",  // メインの緑（テーマ色）
    "d": "#2a9e54",  // 影の緑
    "l": "#8ce8a8",  // ハイライト
    "k": "#1e5c34",  // サボテンのすじ
    "p": "#f4a0c0",  // 花の冠ピンク
    "y": "#ffd866",  // 花のしん
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "..........oooooooooooo..........",
    "..........opypppyppypo..........",
    "..........opppyppypppo..........",
    "..........oooooooooooo..........",
    "...ooooo...olggggggdo...ooooo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...ogooggoogo...oggdo...",
    "...olggo...ogowggowgo...oggdo...",
    "...olggo...ogggggggdo...oggdo...",
    "...olggo...oggoooogdo...oggdo...",
    "...olggo...ogggggggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...oggggggggggggggggggdddddddo..",
    "...oggggggggggggggggggdddddddo..",
    "...ooooooooogkggkggdooooooooo...",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "...........oggggggddo...........",
    "...........oooooooooo...........",
    "..........oggo....oggo..........",
    "..........oooo....oooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..........oooooooooooo..........",
    "..........oppppppppppo..........",
    "..........oppppppppppo..........",
    "..........oooooooooooo..........",
    "...ooooo...olggggggdo...ooooo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...olggggggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...olggo...ogkggkggdo...oggdo...",
    "...oggggggggggggggggggdddddddo..",
    "...oggggggggggggggggggdddddddo..",
    "...ooooooooogkggkggdooooooooo...",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "..........oogkggkggdoo..........",
    "...........ogkggkggdo...........",
    "...........ogkggkggdo...........",
    "...........oggggggddo...........",
    "...........oooooooooo...........",
    "..........oggo....oggo..........",
    "..........oooo....oooo..........",
    "................................"
  ]
});

// ===== m013.js =====
// No.013 キノポ — 小さなキノコの子。傘が頭（くさ・茶系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 13,
  id: "kinopo",
  name: "キノポ",
  category: "こキノコモンスター",
  desc: "あめあがりの もりに あらわれる。あたまの カサは いちにちで すこしずつ おおきく なる。",
  stage: 1,
  types: ["grass"],
  stats: { hp: 58, atk: 42, def: 55, spd: 35 },
  catchRate: 230,
  evolvesTo: { id: "kasadake", level: 15 },
  moves: [
    { name: "カサアタック",   type: "grass",  power: 40, acc: 100, effect: "none" },
    { name: "ずつき",         type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ほうしのこな",   type: "grass",  power: 0,  acc: 100, effect: "spd_down" },
    { name: "このはぐるま",   type: "grass",  power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#c8822e",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c8822e",  // カサの茶（テーマ色）
    "s": "#9a5c1c",  // カサの影
    "h": "#eab05c",  // カサのハイライト
    "c": "#f4e2bc",  // じくのクリーム
    "d": "#cdb083",  // じくの影
    "p": "#e88a8a",  // ほっぺ
    "w": "#ffffff"   // 白目・もよう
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
    ".............oooooo.............",
    "...........ohhhhhbbso...........",
    ".........ohhhhbbbbbbsso.........",
    "........obhwwbbbbbwwbsso........",
    ".......obhwwbbbbbbbwwbsso.......",
    ".......obbbbbbbbbbbbbssso.......",
    ".......obbbbwwbbbbbbbssso.......",
    ".......oossssssssssssssoo.......",
    "........oooooooooooooooo........",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........opccoocpdo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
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
    ".............oooooo.............",
    "...........ohhhhhbbso...........",
    ".........ohhhhbbbbbbsso.........",
    "........obhbbbwwbbbbbsso........",
    ".......obhbbbbbbbbwwbbsso.......",
    ".......obbbbbbbbbbbbbssso.......",
    ".......obwwbbbbbbbbwwbsso.......",
    ".......oossssssssssssssoo.......",
    "........oooooooooooooooo........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
    "................................"
  ]
});

// ===== m014.js =====
// No.014 カサダケ — 傘が大きく開いたキノコ。胞子をまく（くさ・茶系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 14,
  id: "kasadake",
  name: "カサダケ",
  category: "ほうしモンスター",
  desc: "カサを ひらいて ほうしを まきちらす。ほうしを すいこむと からだが しびれて うごけなく なる。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 78, atk: 55, def: 75, spd: 50 },
  catchRate: 130,
  evolvesTo: { id: "oodakeron", level: 33 },
  moves: [
    { name: "ほうしばくだん", type: "grass",  power: 60, acc: 95,  effect: "none" },
    { name: "ずつき",         type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "しびれほうし",   type: "grass",  power: 0,  acc: 100, effect: "paralyze" },
    { name: "めぐみのつゆ",   type: "grass",  power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#c8822e",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c8822e",  // カサの茶（テーマ色）
    "s": "#9a5c1c",  // カサの影
    "h": "#eab05c",  // カサのハイライト
    "c": "#f4e2bc",  // じくのクリーム
    "d": "#cdb083",  // じくの影
    "p": "#e88a8a",  // ほっぺ
    "y": "#e8e8a0",  // ほうし
    "w": "#ffffff"   // 白目・もよう
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "......yy................yy......",
    "...y........................y...",
    "............oooooooo............",
    ".........ohhhhbbbbbbbso.........",
    "......obhhwwbbbbbbbwwbbsso......",
    "..y..obbhwwbbbbbbbwwbbbssso.....",
    "....obbbbbbbbbbwwbbbbbssssso....",
    "....obbbbbbbbbbbbbbbbbsssssso...",
    "....ossssssssssssssssssssssso...",
    "....oooooooooooooooooooooooo....",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........ocowccowco...........",
    "...........opccoocpdo...........",
    "...........occccccddo...........",
    "........ooooccccccddoooo........",
    "........occoccccccddocdo........",
    "........ooooccccccddoooo........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "......yy................yy......",
    "...y........................y...",
    "............oooooooo............",
    ".........ohhhhbbbbbbbso.........",
    "......obhhbbbbbwwbbbbbbsso......",
    "..y..obbhbbwwbbbbbbbwwbbsso.....",
    "....obbbbbbbbbbwwbbbbbssssso....",
    "....obbbbbbbbbbbbbbbbbsssssso...",
    "....ossssssssssssssssssssssso...",
    "....oooooooooooooooooooooooo....",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "........ooooccccccddoooo........",
    "........occoccccccddocdo........",
    "........ooooccccccddoooo........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "...........occccccddo...........",
    "............occccddo............",
    "............oooooooo............",
    "............oco..oco............",
    "............ooo..ooo............",
    "................................"
  ]
});

// ===== m015.js =====
// No.015 オオダケロン — 森の主の巨大キノコ。傘が何段も重なる（くさ・最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 15,
  id: "oodakeron",
  name: "オオダケロン",
  category: "もりのぬしモンスター",
  desc: "なんびゃくねんも もりを みまもる ぬし。カサの したで あまやどりを すると げんきに なれる。",
  stage: 3,
  types: ["grass"],
  stats: { hp: 110, atk: 70, def: 100, spd: 40 },
  catchRate: 50,
  evolvesTo: null,
  moves: [
    { name: "オオカサおとし", type: "grass",  power: 80, acc: 85,  effect: "none" },
    { name: "ばくはつほうし", type: "grass",  power: 65, acc: 90,  effect: "paralyze" },
    { name: "もりのいのり",   type: "grass",  power: 0,  acc: 100, effect: "heal" },
    { name: "メガずつき",     type: "normal", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#c8822e",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c8822e",  // カサの茶（テーマ色）
    "s": "#9a5c1c",  // カサの影
    "h": "#eab05c",  // カサのハイライト
    "c": "#f4e2bc",  // じくのクリーム
    "d": "#cdb083",  // じくの影
    "m": "#6aa83e",  // コケの緑
    "w": "#ffffff"   // 白目・もよう
  },
  front: [
    "................................",
    ".............oooooo.............",
    "...........ohhbbbbsso...........",
    "..........ohhbbwwbbsso..........",
    "..........oooooooooooo..........",
    "........ohhbbbbbbbbbssso........",
    ".......ohbbwwbbbbbwwbbsso.......",
    ".......ohbbbbbbbbbbbbbsso.......",
    ".......oooooooooooooooooo.......",
    "....ohhbbbbbbbbbbbbbbbbsssso....",
    "...ohbwwbbbbbbwwbbbbbbwwbssso...",
    "..ohbbbbbbbbbbbbbbbbbbbbssssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "........osccccccccccccso........",
    ".........occowccccowcdo.........",
    ".........occowccccowcdo.........",
    ".........occowccccowcdo.........",
    ".........occcooooooccdo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........ommcccccccmddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    "........occccccccccccddo........",
    "........occccccccccccddo........",
    ".......ommmmcccccccmmmmdo.......",
    "......ommmmmmmmmmmmmmmmmdo......",
    ".....ommmmmmmmmmmmmmmmmmmdo.....",
    ".....oooooooooooooooooooooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".............oooooo.............",
    "...........ohhbbbbsso...........",
    "..........ohhbbbbbbsso..........",
    "..........oooooooooooo..........",
    "........ohhbbbbbbbbbssso........",
    ".......ohbbbbwwbbbbbbbsso.......",
    ".......ohbbbbbbbbbbbbbsso.......",
    ".......oooooooooooooooooo.......",
    "....ohhbbbbbbbbbbbbbbbbsssso....",
    "...ohbbbbbwwbbbbbbbwwbbbssso....",
    "..ohbbbbbbbbbbbbbbbbbbbbssssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "........osccccccccccccso........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    ".........ommcccccccmddo.........",
    ".........occccccccccddo.........",
    ".........occccccccccddo.........",
    "........occccccccccccddo........",
    "........occccccccccccddo........",
    ".......ommmmcccccccmmmmdo.......",
    "......ommmmmmmmmmmmmmmmmdo......",
    ".....ommmmmmmmmmmmmmmmmmmdo.....",
    ".....oooooooooooooooooooooo.....",
    "................................",
    "................................"
  ]
});

// ===== m016.js =====
// No.016 ポポワタ — タンポポの綿毛の妖精。ふわふわ浮く（くさ・黄系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 16,
  id: "popowata",
  name: "ポポワタ",
  category: "わたげモンスター",
  desc: "かぜに のって せかいじゅうを たびする。ちゃくちした ばしょで ひとばん ねむると めが でる。",
  stage: 1,
  types: ["grass"],
  stats: { hp: 42, atk: 40, def: 35, spd: 75 },
  catchRate: 235,
  evolvesTo: { id: "watafuwari", level: 15 },
  moves: [
    { name: "わたタックル", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "タネとばし",   type: "grass",  power: 40, acc: 100, effect: "none" },
    { name: "かぜにのる",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "ねばりわた",   type: "grass",  power: 0,  acc: 100, effect: "spd_down" }
  ],
  themeColor: "#e8d44a",
  palette: {
    "o": "#3a3214",  // アウトライン（暗オリーブ）
    "y": "#e8d44a",  // 顔の黄（テーマ色）
    "w": "#ffffff",  // わたげの白
    "f": "#c8d8e0",  // わたげの影
    "g": "#78b440",  // くきの緑
    "p": "#f0a0b0"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".............w....w.............",
    "..........w.....................",
    ".............oooooo.............",
    "...........owwwwwwffo...........",
    "..........owwwwwwwwffo..........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwwffo.........",
    ".........owwoyyyyyyowfo.........",
    ".........owwoowyyowowfo.........",
    ".........owwoowyyowowfo.........",
    ".........owwopyooypowfo.........",
    ".........owwoyyyyyyowfo.........",
    ".........owwoooooooowfo.........",
    ".........owwwwwwwwwfffo.........",
    ".........owwwwwwwwwfffo.........",
    "..........owwwwwwwfffo..........",
    "...........owwwwwfffo...........",
    ".............oooooo.............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".............w....w.............",
    ".....................w..........",
    ".............oooooo.............",
    "...........owwwwwwffo...........",
    "..........owwwwwwwwffo..........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwwffo.........",
    ".........owwwwwwwwwfffo.........",
    ".........owwwwwwwwwfffo.........",
    ".........owwwwwwwwwfffo.........",
    ".........owwwwwwwwwfffo.........",
    ".........owwwwwwwwwfffo.........",
    "..........owwwwwwwfffo..........",
    "...........owwwwwfffo...........",
    ".............oooooo.............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m017.js =====
// No.017 ワタフワリ — 綿毛が雲のように広がった姿。風に乗る（くさ・黄系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 17,
  id: "watafuwari",
  name: "ワタフワリ",
  category: "かぜのりモンスター",
  desc: "くもと まちがえられる ほど おおきな わたげ。かぜを あやつり そらを じゆうに とびまわる。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 60, atk: 58, def: 48, spd: 95 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "わたあらし",   type: "grass",  power: 60, acc: 95,  effect: "none" },
    { name: "かぜのやいば", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "かぜまかせ",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "わたやすめ",   type: "grass",  power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#e8d44a",
  palette: {
    "o": "#3a3214",  // アウトライン（暗オリーブ）
    "y": "#e8d44a",  // 顔の黄（テーマ色）
    "w": "#ffffff",  // わたげの白
    "f": "#c8d8e0",  // わたげの影
    "g": "#78b440",  // つるの緑
    "p": "#f0a0b0"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".....w....................w.....",
    "........w..............w........",
    ".............oooooo.............",
    "......oooo..owwwwwfo..oooo......",
    ".....owwwwwwwwwwwwwwwfffffo.....",
    "....owwwwwwwwwwwwwwwwwfffffo....",
    "...owwwwwwwwwwwwwwwwwwffffffo...",
    "...owwwwwwwwoyyyyyyowwffffffo...",
    "...owwwwwwwwoowyyowowwffffffo...",
    "...owwwwwwwwoowyyowowwffffffo...",
    "...owwwwwwwwopyooypowwffffffo...",
    "...owwwwwwwwoyyyyyyowwffffffo...",
    "...owwwwwwwwoooooooowwffffffo...",
    "...owwwwwwwwwwwwwwwwwfffffffo...",
    "....owwwwwwwwwwwwwwwwffffffo....",
    ".....owwwwwwwwwwwwwwffffffo.....",
    "......owwwwwwwwwwwwffffffo......",
    ".......oooooooooooooooooo.......",
    "...............ogo..............",
    "..............ogo...............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".....w....................w.....",
    "........w..............w........",
    ".............oooooo.............",
    "......oooo..owwwwwfo..oooo......",
    ".....owwwwwwwwwwwwwwwfffffo.....",
    "....owwwwwwwwwwwwwwwwwfffffo....",
    "...owwwwwwwwwwwwwwwwwwffffffo...",
    "...owwwwwwwwwwwwwwwwwwffffffo...",
    "...owwwwwwwwwwwwwwwwwwffffffo...",
    "...owwwwwwwwwwwwwwwwwwffffffo...",
    "...owwwwwwwwwwwwwwwwwfffffffo...",
    "...owwwwwwwwwwwwwwwwwfffffffo...",
    "...owwwwwwwwwwwwwwwwwfffffffo...",
    "...owwwwwwwwwwwwwwwwwfffffffo...",
    "....owwwwwwwwwwwwwwwwffffffo....",
    ".....owwwwwwwwwwwwwwffffffo.....",
    "......owwwwwwwwwwwwffffffo......",
    ".......oooooooooooooooooo.......",
    "...............ogo..............",
    "..............ogo...............",
    "...............ogo..............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m018.js =====
// No.018 パクリーフ — 小さな食虫植物。大きな口がチャームポイント（くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 18,
  id: "pakuriifu",
  name: "パクリーフ",
  category: "パックンモンスター",
  desc: "おおきな くちで むしを まるのみに する。たべすぎると くちが ひらかなく なって こまる。",
  stage: 1,
  types: ["grass"],
  stats: { hp: 48, atk: 62, def: 48, spd: 44 },
  catchRate: 210,
  evolvesTo: { id: "oopakusa", level: 16 },
  moves: [
    { name: "パックンバイト", type: "grass",  power: 50, acc: 95,  effect: "none" },
    { name: "とびかかり",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "とけるしる",     type: "grass",  power: 0,  acc: 100, effect: "def_down" },
    { name: "リーフダーツ",   type: "grass",  power: 45, acc: 100, effect: "none" }
  ],
  themeColor: "#6cc83c",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#6cc83c",  // メインの黄緑（テーマ色）
    "d": "#4a9a28",  // 影の緑
    "l": "#aae87a",  // ハイライト
    "r": "#e85a78",  // くちの中
    "m": "#a03050",  // くちの奥
    "w": "#ffffff"   // 白目・は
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
    ".............oooooo.............",
    "...........olgggggddo...........",
    ".........ollggggggggddo.........",
    "........olgowggggowggddo........",
    "........olgowggggowggddo........",
    "........oggowggggowggddo........",
    "........oggggggggggggddo........",
    ".......oooooooooooooooooo.......",
    ".......owrrwrrwrrwrrwrrmo.......",
    ".......orrrrrrrrrrrrrrmmo.......",
    ".......omrrrrrrrrrrrrmmmo.......",
    ".......orrwrrwrrwrrwrrwmo.......",
    ".......oooooooooooooooooo.......",
    ".........oggggggggggddo.........",
    "...........oggggggddo...........",
    "............oooooooo............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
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
    ".............oooooo.............",
    "...........olgggggddo...........",
    ".........ollggggggggddo.........",
    "........ollggggggggggddo........",
    "........ollggggggggggddo........",
    "........olgggggggggggddo........",
    "........oggggggggggggddo........",
    ".......olgggggggggggggddo.......",
    ".......ogggggggdgggggggdo.......",
    ".......ogggggggdgggggggdo.......",
    ".......ogggggggdgggggggdo.......",
    ".......ogggggggdgggggggdo.......",
    ".......oooooooooooooooooo.......",
    ".........oggggggggggddo.........",
    "...........oggggggddo...........",
    "............oooooooo............",
    "...............ogo..............",
    "...............ogo..............",
    "............oggggggo............",
    "...........oggo..oggo...........",
    "..........ogggo..ogggo..........",
    "..........ooooo..ooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m019.js =====
// No.019 オオパクサ — 巨大な食虫植物。ツタの腕、ギザギザの口（くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 19,
  id: "oopakusa",
  name: "オオパクサ",
  category: "しょくちゅうモンスター",
  desc: "ツタの うでで えものを つかまえて まるのみする。いちど くわえたら ぜったいに はなさない。",
  stage: 2,
  types: ["grass"],
  stats: { hp: 75, atk: 98, def: 62, spd: 50 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "おおあぎと",   type: "grass",  power: 75, acc: 90,  effect: "none" },
    { name: "ツタしばり",   type: "grass",  power: 45, acc: 100, effect: "spd_down" },
    { name: "がぶりつき",   type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "しょうかえき", type: "grass",  power: 0,  acc: 100, effect: "def_down" }
  ],
  themeColor: "#6cc83c",
  palette: {
    "o": "#1c3018",  // アウトライン（暗緑）
    "g": "#6cc83c",  // メインの黄緑（テーマ色）
    "d": "#4a9a28",  // 影の緑
    "l": "#aae87a",  // ハイライト
    "r": "#e85a78",  // くちの中
    "m": "#a03050",  // くちの奥
    "w": "#ffffff"   // 白目・きば
  },
  front: [
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    ".........ollggggggggddo.........",
    "........ollggggggggggddo........",
    ".......olgooggggggooggddo.......",
    ".......olgowggggggowggddo.......",
    ".......oggowggggggowggddo.......",
    "......oggggggggggggggddddo......",
    ".....oooooooooooooooooooooo.....",
    ".....owwrrwwrrwwrrwwrrwwrmo.....",
    ".....owrrrwrrrwrrrwrrrwrrmo.....",
    ".....orrrrrrrrrrrrrrrrrmmmo.....",
    ".....omrrrrrrrrrrrrrrrmmmmo.....",
    ".....orrwrrrwrrrwrrrwrrrmmo.....",
    ".....oooooooooooooooooooooo.....",
    "...oggooggggggggggggggddooggo...",
    "..oggo...oggggggggggddo...oggo..",
    "..oggo.....oooooooooo.....oggo..",
    ".oggggo.......ogdo.......oggggo.",
    ".oggggo.......ogdo.......oggggo.",
    "..oooo........ogdo........oooo..",
    "..............ogdo..............",
    "..............ogdo..............",
    "..............ogdo..............",
    "...........oggggggddo...........",
    ".........ogggo....ogggo.........",
    "........olgggo....ogggdo........",
    "........oooooo....oooooo........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    ".........ollggggggggddo.........",
    "........ollggggggggggddo........",
    ".......ollggggggggggggddo.......",
    ".......ollggggggggggggddo.......",
    ".......olgggggggggggggddo.......",
    "......oggggggggggggggddddo......",
    ".....ollgggggggddggggggggdo.....",
    ".....ollgggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....ogggggggggddggggggggdo.....",
    ".....oooooooooooooooooooooo.....",
    "...oggooggggggggggggggddooggo...",
    "..oggo...oggggggggggddo...oggo..",
    "..oggo.....oooooooooo.....oggo..",
    ".oggggo.......ogdo.......oggggo.",
    ".oggggo.......ogdo.......oggggo.",
    "..oooo........ogdo........oooo..",
    "..............ogdo..............",
    "..............ogdo..............",
    "..............ogdo..............",
    "...........oggggggddo...........",
    ".........ogggo....ogggo.........",
    "........olgggo....ogggdo........",
    "........oooooo....oooooo........",
    "................................",
    "................................"
  ]
});

// ===== m020.js =====
// No.020 ヒノコロ — 火の粉をまとったコロコロ子犬（ほのお・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 20,
  id: "hinokoro",
  name: "ヒノコロ",
  category: "こいぬモンスター",
  desc: "しっぽの ひばなを ちらして かけまわる こいぬ。よろこぶと あたまの ほのおが おおきく もえる。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 42, atk: 55, def: 38, spd: 60 },
  catchRate: 200,
  evolvesTo: { id: "kaenken", level: 16 },
  moves: [
    { name: "ひばなっこ",     type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "コロタックル",   type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "ワンワンエール", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "しっぽファイア", type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e8432c",
  palette: {
    "o": "#38100a",  // アウトライン（暗赤茶）
    "r": "#e8432c",  // メインの赤（テーマ色）
    "s": "#a8281a",  // 影の赤
    "c": "#ffd9a8",  // マズル・おなかのクリーム
    "f": "#ff8c2e",  // 炎オレンジ
    "y": "#ffd84a",  // 炎の芯の黄
    "w": "#ffffff"   // 目のハイライト
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    ".............oyyffo.............",
    ".............oyffo..............",
    "..............offo..............",
    "..........oooooooooooo..........",
    ".......ooorrrrrrrrrrrrooo.......",
    "......ossorrrrrrrrrrrrosso......",
    "......ossorroorrrroorrosso......",
    ".......ooorrworrrrworrooo.......",
    ".........orrrccccccrrro.........",
    ".........orrrccooccrrro.........",
    ".........orrccoccoccrro.........",
    ".........osrrrrrrrrrrso.........",
    "..........oooooooooooo..oyo.....",
    "..........orrccccccrro..offo....",
    "..........orrccccccrro.osso.....",
    "..........orrccccccrrooso.......",
    "..........orrccccccrro..........",
    "..........orrccccccrro..........",
    "..........osrccccccrso..........",
    ".........oorrccccccrroo.........",
    ".........orrroccccorrro.........",
    ".........orsroccccorsro.........",
    ".........oooooooooooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    ".............oyyffo.............",
    ".............oyffo..............",
    "..............offo..............",
    "..........oooooooooooo..........",
    ".......ooorrrrrrrrrrrrooo.......",
    "......ossorrrrrrrrrrrrosso......",
    "......ossorrrrrrrrrrrrosso......",
    ".......ooorrrrrrrrrrrrooo.......",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........osrrrrrrrrrsso.........",
    "..........oooooooooooo..oyo.....",
    "..........orrrrrrrrrro..offo....",
    "..........orrrrrrrrrro.osso.....",
    "..........orrrrrrrrrrooso.......",
    "..........orrrrrrrrrro..........",
    "..........orrrrrsrrrro..........",
    "..........osrrrrrrrrso..........",
    ".........oorrrrrrrrrroo.........",
    ".........orrrorrrrorrro.........",
    ".........orsrorssrorsro.........",
    ".........oooooooooooooo.........",
    "................................"
  ]
});

// ===== m021.js =====
// No.021 カエンケン — 炎のたてがみの精悍な猟犬（ほのお・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 21,
  id: "kaenken",
  name: "カエンケン",
  category: "りょうけんモンスター",
  desc: "やまの えものを ほのおの たてがみを なびかせて おう。はしる はやさは かぜよりも はやいと いわれる。",
  stage: 2,
  types: ["fire"],
  stats: { hp: 58, atk: 78, def: 52, spd: 82 },
  catchRate: 110,
  evolvesTo: { id: "gouenga", level: 34 },
  moves: [
    { name: "かえんキバ",       type: "fire",   power: 55, acc: 95,  effect: "burn" },
    { name: "とっしん",         type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "ほえたける",       type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ファイアラッシュ", type: "fire",   power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#e03a22",
  palette: {
    "o": "#38100a",  // アウトライン（暗赤茶）
    "r": "#e03a22",  // メインの赤（テーマ色）
    "s": "#9e2112",  // 影の赤
    "c": "#ffd9a8",  // マズル・むねのクリーム
    "f": "#ff8c2e",  // たてがみの炎
    "y": "#ffd84a",  // 炎の芯の黄
    "w": "#ffffff"   // 目のハイライト・キバ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    "..........oo........oo..........",
    "..........oro......oro..........",
    ".........oorro....orroo.........",
    ".........orrroooooorrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orroorrrroorro.........",
    ".........orrworrrrworro.........",
    ".........orrrccccccrrro.........",
    ".........orrrccooccrrro.........",
    ".........orrcowccwocrro.........",
    ".........osrrccccccrrso.........",
    ".......ofoooooooooooooofo.......",
    "......offyffffffffffffyffo......",
    ".......ooffoffffffoffoo.........",
    ".........oorrccccrroo..of.......",
    ".........orrrccccrrro.ofo.......",
    ".........orrrccccrrro.oyfo......",
    ".........orrrrrrrrrro.offo......",
    ".........orrrrrrrrrrooffo.......",
    ".........osrrrrrrrrso...........",
    ".........oorrrrrrrroo...........",
    ".........orro....orro...........",
    ".........orro....orro...........",
    ".........orro....orro...........",
    ".........osro....osro...........",
    ".........oooo....oooo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    "..........oo........oo..........",
    "..........oso......oso..........",
    ".........oosso....ossoo.........",
    ".........orrroooooorrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrrrro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........orrrrrrrrrssro.........",
    ".........osrrrrrrrrrsso.........",
    ".........osrrrrrrrrrsso.........",
    ".......ofoooooooooooooofo.......",
    "......offyffffffffffffyffo......",
    ".......ooffoffffffoffoo.........",
    ".........oorrrrrrrroo..of.......",
    ".........orrrrrrrrrro.ofo.......",
    ".........orrrrrrrrrro.oyfo......",
    ".........orrrrsrrrrro.offo......",
    ".........orrrrsrrrrrooffo.......",
    ".........osrrrrrrrrso...........",
    ".........oorrrrrrrroo...........",
    ".........orso....orso...........",
    ".........orso....orso...........",
    ".........orso....orso...........",
    ".........osso....osso...........",
    ".........oooo....oooo...........",
    "................................"
  ]
});

// ===== m022.js =====
// No.022 ゴウエンガ — 業火をまとう地獄の番犬（ほのお・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 22,
  id: "gouenga",
  name: "ゴウエンガ",
  category: "ばんけんモンスター",
  desc: "じごくの もんを まもると いわれる でんせつの ばんけん。いかると ぜんしんの ほのおが あおく もえあがる。",
  stage: 3,
  types: ["fire"],
  stats: { hp: 80, atk: 110, def: 68, spd: 90 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "れんごくキバ",   type: "fire",   power: 75, acc: 90,  effect: "burn" },
    { name: "ガブリバイト",   type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "じごくボイス",   type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "ヒートブラスト", type: "fire",   power: 90, acc: 80,  effect: "none" }
  ],
  themeColor: "#d63418",
  palette: {
    "o": "#2e0c06",  // アウトライン（焦げ茶）
    "r": "#d63418",  // メインの赤（テーマ色）
    "s": "#8e1c0c",  // 影の赤
    "c": "#f5e6c8",  // むね・ツメの骨色
    "f": "#ff7a1e",  // 業火オレンジ
    "y": "#ffd23c",  // 炎の芯・目の金
    "w": "#ffffff"   // キバ
  },
  front: [
    "................................",
    "...........o....o....o..........",
    "..........oyo..oyo..oyo.........",
    "..........oyfo.oyfo.oyfo........",
    ".........oyffooyffooyffo........",
    ".........offfffffffffffo........",
    "........ooooooooooooooooo.......",
    "........orrrrrrrrrrrrrrro.......",
    "...o....orrrrrrrrrrrrrrro....o..",
    "..oyo...orrooorrrrrooorro...oyo.",
    "..oyfo..orroyoorrrooyorro..oyfo.",
    ".oyffo..orrooorrrrrooorro.oyffo.",
    "..offo..osrrrrrrrrrrrrrso..offo.",
    "...oo...oroooooooooooooro.......",
    "........orowosssssssoworo.......",
    "........orrooooooooooorro.......",
    ".......oorrrrrrrrrrrrrrroo......",
    "......orrrrrccccccccrrrrro......",
    "......orrrrrccccccccrrrrro......",
    "......orrrrrccccccccrrrrro......",
    "......osrrrrccccccccrrrrso......",
    "......osrrrrsccccccsrrrrso......",
    "......orrrrrooccccoorrrrro......",
    "......orrrro........orrrro......",
    "......orrrro...of...orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..offo..orrrro......",
    "......osrrro...oo...osrrro......",
    "......ocrrso........osrrco......",
    "......oooooo........oooooo......",
    "................................"
  ],
  back: [
    "................................",
    "...........o....o....o..........",
    "..........oyo..oyo..oyo.........",
    "..........oyfo.oyfo.oyfo........",
    ".........oyffooyffooyffo........",
    ".........offfffffffffffo........",
    "........ooooooooooooooooo.......",
    "........orrrrrrrrrrrrrrro.......",
    "...o....orrrrrrrrrrrrrrro....o..",
    "..oyo...orrrrrrrrrrrrrrro...oyo.",
    "..oyfo..orrrrrrrrrrrrssro..oyfo.",
    ".oyffo..orrrrrrrrrrrrssro.oyffo.",
    "..offo..orrrrrrrrrrrrssro..offo.",
    ".......oorrrrrrrrrrrrrrroo......",
    "......orrrrrroffforrrrrrro......",
    "......orrrrrofyyfforrrrrro......",
    "......orrrrrofyyfforrrrrro......",
    "......orrrrrroffforrrrrrro......",
    "......orrrrrrroforrrrrrrro......",
    "......orrrrrrrrrrrrrrrrrro......",
    "......osrrrrrrrrrrrrrrrrso......",
    "......osrrrrrrrrrrrrrrrrso......",
    "......orrrrroorrrroorrrrro......",
    "......orrrro........orrrro......",
    "......orrrro...of...orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..offo..orrrro......",
    "......osrrro...oo...osrrro......",
    "......osrrso........osrrso......",
    "......oooooo........oooooo......",
    "................................"
  ]
});

// ===== m023.js =====
// No.023 マグヤモ — 溶岩色のヤモリ。かべにぺたぺた張り付く（ほのお・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 23,
  id: "maguyamo",
  name: "マグヤモ",
  category: "ヤモリモンスター",
  desc: "ようがんの ちかくの いわかべに すみつき ぺたぺたと のぼる。しっぽの さきは さわると あつい。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 46, atk: 50, def: 54, spd: 44 },
  catchRate: 210,
  evolvesTo: { id: "yougamori", level: 17 },
  moves: [
    { name: "ひのこタッチ",   type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "ぺたぺたビンタ", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "かべのぼり",     type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "マグマしっぽ",   type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e8732a",
  palette: {
    "o": "#3a1505",  // アウトライン（暗赤茶）
    "r": "#e8732a",  // メインの溶岩オレンジ（テーマ色）
    "s": "#a8481a",  // 影のオレンジ
    "c": "#ffdf9e",  // おなかのクリーム
    "y": "#ffc83c",  // 指のパッド・しっぽの発光
    "w": "#ffffff"   // 白目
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
    "..........oo......oo............",
    ".........orro....orro...........",
    "........oorrooooooorroo.........",
    ".......orrrrrrrrrrrrrrro........",
    ".......orwwwrrrrrrrwwwro........",
    ".......orowwrrrrrrrowwro........",
    ".......orwwwrrrrrrrwwwro........",
    ".......orrrrrorrrorrrrso........",
    ".......osrooooooooooorso........",
    "........oorrrrrrrrrrroo.........",
    ".........oorrrrrrrroo...........",
    "....oooooorccccccccro..ooooo....",
    "...oyyyrrorccccccccrorryyyo.....",
    "...ooooooorccccccccrooooooo.....",
    ".........orccccccccro..oo.......",
    ".........orccccccccro.oyyo......",
    ".........orccccccccro.orro......",
    ".........orccccccccrooro........",
    ".........osccccccccso...........",
    "........ooyyooooooyyoo..........",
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
    "..........oo......oo............",
    ".........orro....orro...........",
    "........oorrooooooorroo.........",
    ".......orrrrrrrrrrrrrrro........",
    ".......orrrrrrrrrrrrrsso........",
    ".......orryrrrrrrrryrsso........",
    ".......orrrrrrrrrrrrrsso........",
    ".......orrrryrrrryrrrsso........",
    ".......osrrrrrrrrrrrrsso........",
    "........oorrrrrrrrrrsoo.........",
    ".........oorrrrrrrsoo...........",
    "....oooooorrrrrrrrrro..ooooo....",
    "...oyyyrrorryrrrryrrorryyyo.....",
    "...ooooooorrrrrrrrrrooooooo.....",
    ".........orrrrrrrrsro..oo.......",
    ".........orryrrrrysro.oyyo......",
    ".........orrrrrrrrsro.orro......",
    ".........orrrrrrrrsrooro........",
    ".........osrrrrrrrsso...........",
    "........ooyyooooooyyoo..........",
    "................................",
    "................................"
  ]
});

// ===== m024.js =====
// No.024 ヨウガモリ — 溶岩の鎧をまとった大ヤモリ。背中のひびが発光（ほのお/いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 24,
  id: "yougamori",
  name: "ヨウガモリ",
  category: "ようがんモンスター",
  desc: "ひえて かたまった ようがんの よろいを まとう。せなかの われめから まっかな ひかりが もれている。",
  stage: 2,
  types: ["fire", "rock"],
  stats: { hp: 72, atk: 70, def: 96, spd: 36 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ようがんだま",   type: "fire", power: 60, acc: 90,  effect: "none" },
    { name: "いわなだれ",     type: "rock", power: 55, acc: 95,  effect: "none" },
    { name: "がんせきガード", type: "rock", power: 0,  acc: 100, effect: "def_up" },
    { name: "マグマなめ",     type: "fire", power: 40, acc: 100, effect: "burn" }
  ],
  themeColor: "#e8721e",
  palette: {
    "o": "#2e1206",  // アウトライン（焦げ茶）
    "r": "#e8721e",  // メインの溶岩オレンジ（テーマ色）
    "s": "#a8440e",  // 影のオレンジ
    "g": "#7a6450",  // 岩の鎧
    "k": "#4e3a2c",  // 岩の影
    "c": "#ffdf9e",  // おなかのクリーム
    "y": "#ffd23c",  // 指のパッド・ひびの発光
    "f": "#ff8c28",  // ひびのマグマ
    "w": "#ffffff"   // 白目・キバ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........oo........oo...........",
    "........oggo......oggo..........",
    ".......oogggooooooogggoo........",
    "......oggggggggggggggggggo......",
    "......oggkkkkggggggkkkkggo......",
    "......orrowwwrrrrrrwwworro......",
    "......orrwwowrrrrrrwowwrro......",
    "......orrwwwwrrrrrrwwwwrro......",
    "......orrrrrrorrrorrrrrrso......",
    "......osroowoooooooowoorso......",
    "......oosrrrrrrrrrrrrrrsoo......",
    "........oorrrrrrrrrrrroo........",
    "........orrccccccccccrro........",
    "..ooooooorrccccccccccrrooooooo..",
    ".oyyyrrrorrccccccccccrrorrryyyo.",
    ".oyyyrrrorrccccccccccrrorrryyyo.",
    ".oooooooorrccccccccccrroooooooo.",
    "........orrccccccccccrro........",
    "........orrccccccccccrro..oo....",
    "........orrccccccccccrro.oyyo...",
    "........orrccccccccccrro.oyyo...",
    "........orrccccccccccrro.orro...",
    "........osrccccccccccrsooro.....",
    "........oosccccccccccsoo........",
    ".......ooyyyooooooooyyyoo.......",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........oo........oo...........",
    "........oggo......oggo..........",
    ".......oogggooooooogggoo........",
    "......oggggggggggggggggggo......",
    "......oggggggggggggggggkko......",
    "......ogkkgggggggggggkgkko......",
    "......oggggggkggggggggkkgo......",
    "......oggggggggkgggggggkko......",
    "......ogggkggggggggggggkko......",
    "......osgggggggggggggggkko......",
    "......oosggggggggggggggsoo......",
    "........oogggggggggggsoo........",
    "........orggggggggggggro........",
    "..ooooooorgggggfggggggrooooooo..",
    ".oyyyrrrorggggfyggggggrorrryyyo.",
    ".oyyyrrrorgggggyfgggggrorrryyyo.",
    ".oooooooorggggfyggggggroooooooo.",
    "........orgggggfgggggkro........",
    "........orggggfygggggkro..oo....",
    "........orgggggyfggggkro.oyyo...",
    "........orggggggfgggggro.oyyo...",
    "........orgggggggggggkro.orro...",
    "........osgggggggggggksooro.....",
    "........oosggggggggggsoo........",
    ".......ooyyyooooooooyyyoo.......",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m025.js =====
// No.025 アカリン — 小さな提灯の火の精。ゆらゆら浮く（ほのお・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 25,
  id: "akarin",
  name: "アカリン",
  category: "ちょうちんモンスター",
  desc: "ふるい ちょうちんに やどった ひのこの せい。よみちで まよった ひとを あかりで みちびく という。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 40, atk: 52, def: 38, spd: 65 },
  catchRate: 220,
  evolvesTo: { id: "tourouga", level: 18 },
  moves: [
    { name: "ひのこゆらり",   type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "ふわりタックル", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ともしびダンス", type: "fire",   power: 0,  acc: 100, effect: "spd_up" },
    { name: "ぽっとファイア", type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#f5a82e",
  palette: {
    "o": "#3c1a04",  // アウトライン（暗茶）
    "a": "#f5a82e",  // 提灯のあかり色（テーマ色）
    "s": "#c07314",  // 影・ほねの線
    "y": "#ffe06a",  // ハイライトの黄
    "f": "#ff8c28",  // 炎・ふさのオレンジ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............ofyyfo.............",
    "..............offo..............",
    "..........oooooooooooo..........",
    "...........oayyyyyaao...........",
    "..........oaayyyyyaaso..........",
    ".........osssssssssssso.........",
    "....oo...oawwwaaaawwwso...oo....",
    "...offo..oawowaaaawowso..offo...",
    "...offo..oawwwaaaawwwso..offo...",
    "....oo...oaaaooooooaaso...oo....",
    ".........oaaaaaaaaaaaso.........",
    ".........osssssssssssso.........",
    ".........oaaaaaaaaaasso.........",
    "..........oaaaaaaaasso..........",
    "...........oaaaaaasso...........",
    "...........oooooooooo...........",
    "..............oyyo..............",
    "..............offo..............",
    "..............offo..............",
    ".............offffo.............",
    "..............oooo..............",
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
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............ofyyfo.............",
    "..............offo..............",
    "..........oooooooooooo..........",
    "...........oayyyyyaao...........",
    "..........oaayyyyyaaso..........",
    ".........osssssssssssso.........",
    "....oo...oaayaaaaaaaaso...oo....",
    "...offo..oaayaaaaaaaaso..offo...",
    "...offo..oaaaaaaaaaasso..offo...",
    "....oo...oaaaaaaaaaasso...oo....",
    ".........oaaaaaaaaaasso.........",
    ".........osssssssssssso.........",
    ".........oaaaaaaaaaasso.........",
    "..........oaaaaaaaasso..........",
    "...........oaaaaaasso...........",
    "...........oooooooooo...........",
    "..............oyyo..............",
    "..............offo..............",
    "..............offo..............",
    ".............offffo.............",
    "..............oooo..............",
    "................................",
    "................................"
  ]
});

// ===== m026.js =====
// No.026 トウロウガ — 古い石灯籠に宿った炎の霊。青白い炎が混ざる（ほのお/ゴースト・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 26,
  id: "tourouga",
  name: "トウロウガ",
  category: "とうろうモンスター",
  desc: "ふるびた いしどうろうに ほのおの れいが やどった すがた。あおじろい ひが まざると きけんの しらせ。",
  stage: 2,
  types: ["fire", "ghost"],
  stats: { hp: 64, atk: 78, def: 58, spd: 75 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "とうろうフレア", type: "fire",  power: 70, acc: 90,  effect: "burn" },
    { name: "あおびだま",     type: "ghost", power: 55, acc: 95,  effect: "none" },
    { name: "ゆらめくかげ",   type: "ghost", power: 0,  acc: 100, effect: "spd_down" },
    { name: "こいしなげ",     type: "rock",  power: 40, acc: 100, effect: "none" }
  ],
  themeColor: "#f0a02c",
  palette: {
    "o": "#241a14",  // アウトライン（墨色）
    "g": "#8a8078",  // 石の灰色
    "h": "#b0a89c",  // 石のハイライト
    "k": "#56504a",  // 石の影
    "a": "#f0a02c",  // ともしびのあかり（テーマ色）
    "y": "#ffe06a",  // 炎の芯
    "f": "#ff8c28",  // 炎のオレンジ
    "b": "#8ed8f0"   // あおじろい炎
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............offyfo.............",
    "..............oggo..............",
    "............ohhggggko...........",
    ".........ohhhggggggggkko........",
    ".......ohhhggggggggggggkko......",
    ".......ooooooooooooooooooo......",
    "..........ogggggggggggo.........",
    "....oo....ogaaagggaaago...oo....",
    "...obbo...ogayagggayago..obbo...",
    "...obbo...ogaaagggaaago..obbo...",
    "....oo....oggaoaoaoaggo...oo....",
    "..........ooooooooooooo.........",
    ".........oggggggggggggko........",
    ".........okkkkkkkkkkkkko........",
    "............oggggkko............",
    "............ogkggkko............",
    "............oggggkko............",
    "............ogggkkko............",
    "..........ohgggggggggko.........",
    ".........ohggggggggggkko........",
    ".........oggggggggggkkko........",
    ".........ooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............offo..............",
    ".............ofyyfo.............",
    ".............offyfo.............",
    "..............oggo..............",
    "............ohhggggko...........",
    ".........ohhhggggggggkko........",
    ".......ohhhggggggggggggkko......",
    ".......ooooooooooooooooooo......",
    "..........ogggggggggggo.........",
    "....oo....oggggggggggko...oo....",
    "...obbo...ogggakgggggko..obbo...",
    "...obbo...oggggakggggko..obbo...",
    "....oo....oggggggggggko...oo....",
    "..........ooooooooooooo.........",
    ".........oggggggggggggko........",
    ".........okkkkkkkkkkkkko........",
    "............oggggkko............",
    "............oggkgkko............",
    "............oggggkko............",
    "............ogggkkko............",
    "..........ohgggggggggko.........",
    ".........ohggggggggggkko........",
    ".........oggggggggggkkko........",
    ".........ooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m027.js =====
// No.027 ヒバドリ — 火花を散らすヒヨコ型の小鳥（ほのお・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 27,
  id: "hibadori",
  name: "ヒバドリ",
  category: "ことりモンスター",
  desc: "くちばしから ひばなを ちらして うたう ことりが いる。あさひと ともに もっとも おおきく さえずる。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 40, atk: 56, def: 34, spd: 68 },
  catchRate: 230,
  evolvesTo: { id: "kaenchou", level: 16 },
  moves: [
    { name: "ひばなつつき",   type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "ピヨタックル",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "はばたきエール", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "もえるくちばし", type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e6402a",
  palette: {
    "o": "#381008",  // アウトライン（暗赤茶）
    "r": "#e6402a",  // メインの赤（テーマ色）
    "s": "#a02414",  // 影の赤
    "c": "#ffd9a8",  // おなかのクリーム
    "y": "#ffd84a",  // くちばし・あし・火花の黄
    "f": "#ff8c2e",  // 火花のオレンジ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............oyyo...............",
    "..............oyyo..............",
    ".............oyfo...............",
    "...........oorrrrrroo...........",
    "...oyo...oorrrrrrrrrroo..oyo....",
    "........orrrrrrrrrrrrrro........",
    "........orwwwrrrrrrwwwro........",
    "........orwowrrrrrrwowro........",
    "........orwwwoyyyyowwwro........",
    "........orrrrroyyorrrrro........",
    "........orrccccccccccrro........",
    "......oorrrccccccccccrrroo......",
    "......osrrrccccccccccrrrso......",
    ".......oorrccccccccccrroo.......",
    "........orrccccccccccrro........",
    "........orrccccccccccrro........",
    ".........osrccccccccrso.........",
    ".........oosccccccccsoo.........",
    "..........oooooooooooo..........",
    "............oyo..oyo............",
    "...........oyyyooyyyo...........",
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
    "................................",
    "................................",
    "..............oo................",
    ".............oyyo...............",
    "..............oyyo..............",
    ".............oyfo...............",
    "...........oorrrrrroo...........",
    "...oyo...oorrrrrrrrrroo..oyo....",
    "........orrrrrrrrrrrrrro........",
    "........orrrrrrrrrrrssro........",
    "........orrrrrrrrrrrssro........",
    "........orrrrrrrrrrrrsro........",
    "........orrrrrrrrrrrrsro........",
    "........orrrrrrrrrrrrsro........",
    "......oorrrrrrrrrrrrrrrsoo......",
    "......osrrrrrrrrrrrrrrrsso......",
    ".......oorrrrroyyorrrrroo.......",
    "........orrrroyfyorrrrso........",
    "........orrrrroyyorrrrso........",
    ".........osrrrrrrrrrso..........",
    ".........oosrrrrrrrsoo..........",
    "..........oooooooooooo..........",
    "............oyo..oyo............",
    "...........oyyyooyyyo...........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m028.js =====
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

// ===== m029.js =====
// No.029 マグナメ — のんびり顔の溶岩ナメクジ。ドロドロの体（ほのお・stage0）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 29,
  id: "maguname",
  name: "マグナメ",
  category: "ナメクジモンスター",
  desc: "ようがんの いけを のんびり およぐ。とおった あとには ドロドロの マグマが ほそながく のこる。",
  stage: 0,
  types: ["fire"],
  stats: { hp: 105, atk: 70, def: 92, spd: 28 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "ひのこつぶ",       type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "のんびりタックル", type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "とけるからだ",     type: "fire",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ねばねばマグマ",   type: "fire",   power: 55, acc: 95,  effect: "burn" }
  ],
  themeColor: "#e87f24",
  palette: {
    "o": "#3a1404",  // アウトライン（暗赤茶）
    "m": "#e87f24",  // メインの溶岩オレンジ（テーマ色）
    "s": "#aa4c10",  // 影のオレンジ
    "k": "#5a3014",  // ひえてかたまったクラスト
    "y": "#ffd23c",  // マグマの発光
    "f": "#ff9430",  // マグマの明るいオレンジ
    "w": "#ffffff"   // 白目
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
    ".........ooo.....ooo............",
    "........owwwo...owwwo...........",
    "........owowo...owowo...........",
    "........owwwo...owwwo...........",
    ".........omo.....omo............",
    ".........omo.....omo............",
    "..........omo...omo.............",
    "........oommmmmmmmmoo...........",
    "......oommmmmmmmmmmmmoo.........",
    ".....ommmmmmmmmmmmmmmmmmo.......",
    "....ommmmmmmoooommmmmmmmmo......",
    "...ommmmmmmmmmmmmyymmmmmmmo.....",
    "...ommmmkmmmmmmmyfymmmmmmmo.....",
    "..ommmmmmmmkmmmmmmyymmmmmmmo....",
    "..ommmmmmmfmmmmmmmmmmmssssso....",
    "..ommmmkmmmmmmmmmmmmmsssssso....",
    "..osmmmmmmmmmmmmmmmmssssssso....",
    "..osssssssssssssssssssssssso....",
    "..oooooommooooommooooommoooo....",
    ".......omso...omso...omso.......",
    ".......oyo....oyo....oyo........",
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
    "................................",
    "................................",
    "................................",
    ".........ooo.....ooo............",
    "........ommmo...ommmo...........",
    "........ommmo...ommmo...........",
    "........osmmo...osmmo...........",
    ".........omo.....omo............",
    ".........omo.....omo............",
    "..........omo...omo.............",
    "........oommmmmmmmmoo...........",
    "......oommmmmmmmmmmmmoo.........",
    ".....ommmmmmmmmmmmmmmmmmo.......",
    "....ommmmmmmmyymmmmmmmmmmo......",
    "...ommmmmmmmmyfymmmmmmmmmmo.....",
    "...ommmmmmmmyffymmmmmmmmmmo.....",
    "..ommmmmmmmmyffymmmmmmmmmmmo....",
    "..ommmmmmmmmyfymmmmmmmssssso....",
    "..ommmmkmmmmyymmmmmmmsssssso....",
    "..osmmmmmmmmymmmmmmmmsssssso....",
    "..osssssssssssssssssssssssso....",
    "..oooooommooooommooooommoooo....",
    ".......omso...omso...omso.......",
    ".......oyo....oyo....oyo........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m030.js =====
// No.030 サメポ — ちっちゃいサメの子。まんまる目（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 30,
  id: "samepo",
  name: "サメポ",
  category: "こザメモンスター",
  desc: "うまれたての こザメ。せびれを ぴこぴこ ふって およぐ。まんまるの めで なんでも じっと みつめる。",
  stage: 1,
  types: ["water"],
  stats: { hp: 44, atk: 56, def: 40, spd: 62 },
  catchRate: 220,
  evolvesTo: { id: "zabuzame", level: 17 },
  moves: [
    { name: "あわパンチ",     type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "かみかみ",       type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ぴこぴこおよぎ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "ザブンダイブ",   type: "water",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#58aae8",
  palette: {
    "o": "#16284a",  // アウトライン（暗紺）
    "b": "#58aae8",  // メインの青（テーマ色）
    "d": "#3a7ab8",  // 影の青
    "l": "#a8d8f8",  // ハイライト
    "c": "#eaf6ff",  // おなかの白
    "w": "#ffffff",  // 白目・歯
    "p": "#f8a0a8"   // ほっぺ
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
    "...............oo...............",
    "..............olbo..............",
    "..............olbbo.............",
    ".............olbbdo.............",
    ".............obbddo.............",
    "............oobbdoo.............",
    "..........oooobbdooooo..........",
    ".........ollbbbbbbbbbddo........",
    ".......oolbbbbbbbbbbbbdoo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    "......olbbwwwbbbbwwwbdddo.......",
    "......obbbwoobbbbwoobbddo.......",
    "......obbbwoobbbbwoobbddo.......",
    "......obppbbbbbbbbbbppddo.......",
    "......obbbbbboooooobbbddo.......",
    "....ooobbbbcccwcccccbbddooo.....",
    "...obboobbbcccccccccbbddoddo....",
    "...obboobbbcccccccccbbddoddo....",
    "....ooobbbbcccccccccbbddooo.....",
    ".......obbbcccccccccbddo........",
    "........obbccccccccbddo.obo.....",
    ".........obbbbbbbdddoobbddo.....",
    "..........ooooooooooo.ooooo.....",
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
    "...............oo...............",
    "..............olbo..............",
    "..............olbbo.............",
    ".............olbbdo.............",
    ".............obbddo.............",
    "............oobbdoo.............",
    "..........oooobbdooooo..........",
    ".........ollbbbbbbbbbddo........",
    ".......oolbbbbbbbbbbbbdoo.......",
    "......ollbbbbbbbbbbbbbddo.......",
    "......olbbbbbbbbbbbbbdddo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    "......obbbbbbbbbbbbbbbddo.......",
    "......obbbbbbbdbbbbbbbddo.......",
    "......obbbbbbddbbbbbbbddo.......",
    "....ooobbbbbbddbbbbbbbddooo.....",
    "...obboobbbbbddbbbbbbddoddo.....",
    "...obboobbbbbddbbbbbbddoddo.....",
    "....ooobbbbbbddbbbbbbddooo......",
    ".......obbbbbddbbbbbddo.........",
    "........obbbbddbbbbddo..obo.....",
    ".........obbbbbbbdddoobbddo.....",
    "..........ooooooooooo.ooooo.....",
    "................................"
  ]
});

// ===== m031.js =====
// No.031 ザブザメ — 波を切る中型ザメ。背ビレが大きい（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 31,
  id: "zabuzame",
  name: "ザブザメ",
  category: "なみきりモンスター",
  desc: "おおきな せびれで なみを きりさいて すすむ。スピードに のった たいあたりは いわも くだくという。",
  stage: 2,
  types: ["water"],
  stats: { hp: 62, atk: 78, def: 52, spd: 83 },
  catchRate: 120,
  evolvesTo: { id: "oozamega", level: 34 },
  moves: [
    { name: "なみきりフィン",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "するどいキバ",     type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "みをけずる",       type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "シャークダッシュ", type: "water",  power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3a8ad8",
  palette: {
    "o": "#14264a",  // アウトライン（暗紺）
    "b": "#3a8ad8",  // メインの青（テーマ色）
    "d": "#2a62a8",  // 影の青
    "l": "#88c0f0",  // ハイライト
    "c": "#e8f4ff",  // おなかの白
    "w": "#ffffff"   // 白目・歯
  },
  front: [
    "................................",
    "................................",
    "................oo..............",
    "...............olbo.............",
    "..............olbbdo............",
    "..............olbbbdo...........",
    ".............olbbbddo...........",
    ".............obbbbbddo..........",
    ".........ooobbbbbdddo...........",
    ".......oolbbbbbbbbbbbddoo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    ".....olboobbbbbbbbboobbddo......",
    ".....olbwwwbbbbbwwwbbbdddo......",
    ".....olboowbbbbbboowbbdddo......",
    ".....olboowbbbbbboowbbdddo......",
    "...oo.olbbbbbbbbbbbbbbbddo.oo...",
    "..obbbbbbbbbbbbbbbbbbbddddbddo..",
    "..obdbbbbooooooooooooobddbdddo..",
    "...oo.obbbowowowowowowobdd.oo...",
    ".....obbbooooooooooooobdddo.....",
    ".....obbccccccccccccbbdddo......",
    ".....obbccccccccccccbbdddo......",
    "......obcccccccccccbbdddo.......",
    ".......obccccccccccbbddo........",
    "........obccccccccbbddo.........",
    "..........obbbbbbbdddo..........",
    "........obbbbbdbbbbbbddo........",
    "......obbbbbooooooobbbbddo......",
    ".....obbbdo.........obbddo......",
    ".....oooooo.........oooooo......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................oo..............",
    "...............obdo.............",
    "..............olbbdo............",
    "..............olbbbdo...........",
    ".............olbbbddo...........",
    ".............obbbbbddo..........",
    ".........ooobbbbbdddo...........",
    ".......oolbbbbbbbbbbbddoo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    ".....olbbbbbbdbbbbbbbbdddo......",
    ".....olbbbbbddbbbbbbbbdddo......",
    ".....olbbbbbddbbbbbbbbdddo......",
    "...oo.olbbbbbddbbbbbbbbddo.oo...",
    "..obbbbbbbbbbddbbbbbbbddddbddo..",
    "..obdbbbbbbbddddbbbbbbbddbdddo..",
    "...oo.obbbbbddddbbbbbbbddd.oo...",
    ".....obbbbbbddddbbbbbbbdddo.....",
    ".....obbbbbbbddbbbbbbbbdddo.....",
    ".....obbbbbbbddbbbbbbbbdddo.....",
    "......obbbbbbddbbbbbbbdddo......",
    ".......obbbbbddbbbbbbddo........",
    "........obbbbddbbbbbddo.........",
    "..........obbbbbbbdddo..........",
    "........obbbbbdbbbbbbddo........",
    "......obbbbbooooooobbbbddo......",
    ".....obbbdo.........obbddo......",
    ".....oooooo.........oooooo......",
    "................................"
  ]
});

// ===== m032.js =====
// No.032 オオザメガ — 巨大な暴れザメ。傷だらけの体、ギザギザの歯（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 32,
  id: "oozamega",
  name: "オオザメガ",
  category: "あばれザメモンスター",
  desc: "きずだらけの からだは あばれまわった あかし。ギザギザの キバは なんども はえかわり するどさを ます。",
  stage: 3,
  types: ["water"],
  stats: { hp: 80, atk: 116, def: 62, spd: 104 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "メガトンバイト", type: "normal", power: 80, acc: 85,  effect: "none" },
    { name: "うずしおキバ",   type: "water",  power: 75, acc: 90,  effect: "none" },
    { name: "あれくるう",     type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "なみくだき",     type: "water",  power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#2a6ac8",
  palette: {
    "o": "#0e2240",  // アウトライン（暗紺）
    "b": "#2a6ac8",  // メインの青（テーマ色）
    "d": "#1a4a98",  // 影の青
    "l": "#6aa8e8",  // ハイライト
    "c": "#dceeff",  // あごの白
    "w": "#ffffff",  // 歯・白目
    "r": "#e84848",  // 目の赤
    "s": "#a8d0f0"   // きずあと
  },
  front: [
    ".....................oo.........",
    "....................olbo........",
    "...................olbbo........",
    "..................olbbdo........",
    ".................olbbbdo........",
    "................olbbbbdo........",
    "...............olbbbbddo........",
    "........oooooooobbbbdddoooo.....",
    ".....ollbbbbbbbbbbbbbbbdddddo...",
    "...ollbbbbbbbbbbbbbbbbbbdddddo..",
    "..olbboooobbbbbbbboooobbbddddo..",
    "..obbbwwwwbbbbbbbbwwwwbbbddddo..",
    "..obbbwrrwbbbbbbbbwrrwbbbddddo..",
    "..obbsbbbbbbbbbbbbbbbbbsbddddo..",
    "..obbbsbbbbbbbbbbbbbbbsbbddddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbddddo..",
    "..obboooooooooooooooooooooobddo.",
    "..obbwwowwowwowwowwowwowwowbddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obbowwowwowwowwowwowwowwobddo.",
    "..obboooooooooooooooooooooobddo.",
    "..obcccccccccccccccccccbbddddo..",
    "..obcccccccccccccccccccbbddddo..",
    "..obcccccccccccccccccccbbddddo..",
    "....obcccccccccccccccbbddddo....",
    ".....obccccccccccccccbbdddo.....",
    ".......obccccccccccbbdddo.......",
    ".........obbbbbbbbddddo.........",
    "......obbbbbooooooooobbbbddo....",
    ".....obbddo..........obbddo.....",
    ".....oooooo..........oooooo....."
  ],
  back: [
    ".....................oo.........",
    "....................olbo........",
    "...................olbbo........",
    "..................olbbdo........",
    ".................olbbbdo........",
    "................olbbbbdo........",
    "...............olbbbbddo........",
    "........oooooooobbbbdddoooo.....",
    ".....ollbbbbbbbbbbbbbbbdddddo...",
    "...ollbbbbbbbbbbbddbbbbbdddddo..",
    "..olbbbbbbbbbbbbbddbbbbbbddddo..",
    "..olbbsbbbbbbbbbbddbbbbsbddddo..",
    "..obbbbsbbbbbbbbbddbbbsbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbbbbbbbbbbddddbbbbbddddo..",
    "..obbbbsbbbbbbbbddddbbbbbbdddo..",
    "..obbbsbbbbbbbbbddddbbbsbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbsbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbddddbbbbbbdddo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "..obbbbbbbbbbbbbbddbbbbbbdddoo..",
    "....obbbbbbbbbbbbddbbbbdddoo....",
    ".....obbbbbbbbbbbddbbbdddoo.....",
    ".......obbbbbbbbbddbdddoo.......",
    ".........obbbbbbbbddddo.........",
    "......obbbbbooooooooobbbbddo....",
    ".....obbddo..........obbddo.....",
    ".....oooooo..........oooooo....."
  ]
});

// ===== m033.js =====
// No.033 ケロプチ — 小さなアマガエル。つぶら目（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 33,
  id: "keropuchi",
  name: "ケロプチ",
  category: "アマガエルモンスター",
  desc: "あめが ふると うれしくて ケロケロ うたいだす。ほっぺを ぷくっと ふくらませて リズムを とる。",
  stage: 1,
  types: ["water"],
  stats: { hp: 48, atk: 42, def: 40, spd: 65 },
  catchRate: 230,
  evolvesTo: { id: "kerogama", level: 16 },
  moves: [
    { name: "ぴょんアタック", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "あわとばし",     type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "ケロケロおんど", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "したでペチン",   type: "normal", power: 45, acc: 95,  effect: "none" }
  ],
  themeColor: "#3ec8a0",
  palette: {
    "o": "#0e3028",  // アウトライン（暗緑青）
    "g": "#3ec8a0",  // メインのみどり（テーマ色）
    "d": "#259878",  // 影
    "l": "#8ce8c8",  // ハイライト
    "c": "#f0f8d8",  // おなかのクリーム
    "w": "#ffffff",  // 白目
    "p": "#f8a8a8"   // ほっぺ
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
    "................................",
    "................................",
    "................................",
    "........ooo..........ooo........",
    ".......owwwo........owwwo.......",
    ".......owooo........ooowo.......",
    "........ooo..........ooo........",
    "......oooooooooooooooooooo......",
    ".....olggggggggggggggggggdo.....",
    ".....olgggggggoggogggggggdo.....",
    ".....olppggggggggggggggppdo.....",
    ".....ogggooooooooooooooggdo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    "......ogccccccccccccccggdo......",
    "......ogccccccccccccccggdo......",
    "...ogggoooooooooooooooogggo.....",
    "..ooooo.................ooooo...",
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
    "................................",
    "................................",
    "................................",
    "........ooo..........ooo........",
    ".......olggo........olggo.......",
    ".......olggo........olggo.......",
    "........ooo..........ooo........",
    "......oooooooooooooooooooo......",
    ".....olggggggggggggggggggdo.....",
    ".....olgggggggggggggggggddo.....",
    ".....olgggggggggggggggggddo.....",
    ".....ogggggggddddggggggdddo.....",
    ".....ogggggggddddggggggdddo.....",
    ".....oggggggggggggggggggddo.....",
    ".....oggggggddggggddggggddo.....",
    ".....oggggggddggggddggggddo.....",
    "......oggggggggggggggggddo......",
    "......oggggggggggggggggddo......",
    "...ogggoooooooooooooooogggo.....",
    "..ooooo.................ooooo...",
    "................................"
  ]
});

// ===== m034.js =====
// No.034 ケロガマ — がっしりしたガマガエル。ほっぺが膨らむ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 34,
  id: "kerogama",
  name: "ケロガマ",
  category: "ガマガエルモンスター",
  desc: "ほっぺを ぷくっと ふくらませて あめの においを かぎわける。せなかの いぼから ぬるぬるの みずを だす。",
  stage: 2,
  types: ["water"],
  stats: { hp: 78, atk: 60, def: 70, spd: 54 },
  catchRate: 120,
  evolvesTo: { id: "gamagooji", level: 34 },
  moves: [
    { name: "アワバズーカ",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "したべろムチ",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "ぷくっとガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "どろかぶせ",     type: "water",  power: 50, acc: 90,  effect: "spd_down" }
  ],
  themeColor: "#2fbe92",
  palette: {
    "o": "#0c2c24",  // アウトライン（暗緑青）
    "g": "#2fbe92",  // メインのみどり（テーマ色）
    "d": "#1f8f6c",  // 影
    "l": "#7fe0bd",  // ハイライト
    "c": "#f0f8d8",  // おなかのクリーム
    "w": "#ffffff",  // 白目
    "p": "#f8a8a8"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "......oooo.........oooo.........",
    ".....owwwwo.......owwwwo........",
    ".....owoowo.......owoowo........",
    ".....oggggo.......oggggo........",
    "....oogggggooooooogggggoo.......",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggoggoggggggdddo...",
    "...oppppggggggggggggggggppppo...",
    "...oppppooooooooooooooooppppo...",
    "...oppppggggggggggggggggppppo...",
    "...olggggggggggggggggggggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "....ogggggggggggggggggggdddo....",
    "...ogggggoooooooooooooogggggo...",
    "..olgggggo............ogggggdo..",
    "..oooooooo............oooooooo..",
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
    "......oooo.........oooo.........",
    ".....olgggo.......olgggo........",
    ".....ogggdo.......ogggdo........",
    ".....ogggdo.......ogggdo........",
    "....oogggggooooooogggggoo.......",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olgggggddgggggddggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olgggggddgggggddggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "....ogggggggggggggggggggdddo....",
    "...ogggggoooooooooooooogggggo...",
    "..olgggggo............ogggggdo..",
    "..oooooooo............oooooooo..",
    "................................"
  ]
});

// ===== m035.js =====
// No.035 ガマゴージ — 貫禄の大ガマ親分。傷と模様、腕組み（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 35,
  id: "gamagooji",
  name: "ガマゴージ",
  category: "オオガマモンスター",
  desc: "いくつもの きずは ながい たたかいの あかし。うでぐみを といたときが しょうぶの あいずと いわれる。",
  stage: 3,
  types: ["water"],
  stats: { hp: 95, atk: 85, def: 88, spd: 52 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "ゴウインウェーブ", type: "water",  power: 75, acc: 85,  effect: "none" },
    { name: "いわくだき",       type: "rock",   power: 60, acc: 95,  effect: "none" },
    { name: "ドスのにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ベロスイング",     type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#2aa886",
  palette: {
    "o": "#0a261e",  // アウトライン（暗緑）
    "g": "#2aa886",  // メインのみどり（テーマ色）
    "d": "#1b7a5e",  // 影
    "l": "#6fd8b4",  // ハイライト
    "c": "#e8f0c8",  // おなかのクリーム
    "s": "#f0e0a0",  // きずあと
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    ".....oooooo..........oooooo.....",
    "....olggggdo........olggggdo....",
    "....ogggggdo........ogggggdo....",
    "....owwowwdo........owwowwdo....",
    "....owwowwdo........owwowwdo....",
    "...oogggggdooooooooooogggggdoo..",
    "..olgggggggggggggggggggggggddo..",
    "..olggssgggggggggoggoggggggddo..",
    "..olgsggsggggggggggggggggggddo..",
    "..olgogggggggggggggggggggogddo..",
    "..olgooooooooooooooooooooogddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggoooooooooooooooooogggddo..",
    "..ogglggggggggggggggggggoggddo..",
    "..ogggggggoogggggggggggggdddo...",
    "..ogggggggggggggoogggggggdddo...",
    "..ogoooooooooooooooooooooogddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..oggccccccccccccccccccccggddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggoooooooooooogggggddo..",
    ".olggggggdo..........oggggggddo.",
    ".olggggggdo..........oggggggddo.",
    ".oooooooooo..........oooooooooo.",
    "................................"
  ],
  back: [
    "................................",
    ".....oooooo..........oooooo.....",
    "....olggggdo........olggggdo....",
    "....ogggggdo........ogggggdo....",
    "....ogggggdo........ogggggdo....",
    "....ogggggdo........ogggggdo....",
    "...oogggggdooooooooooogggggdoo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggddggggggddggggggddddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggddgggggddgggggddggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..olgggggggggggggggggggggggddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggggggggggggggggggdddo..",
    "..ogggggggoooooooooooogggggddo..",
    ".olggggggdo..........oggggggddo.",
    ".olggggggdo..........oggggggddo.",
    ".oooooooooo..........oooooooooo.",
    "................................"
  ]
});

// ===== m036.js =====
// No.036 オトシゴン — 小さなタツノオトシゴ。くるんとした尾（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 36,
  id: "otoshigon",
  name: "オトシゴン",
  category: "タツノコモンスター",
  desc: "しっぽを かいそうに まきつけて ながされないように ねむる。おやこで しっぽを つなぐことも ある。",
  stage: 1,
  types: ["water"],
  stats: { hp: 44, atk: 40, def: 58, spd: 48 },
  catchRate: 220,
  evolvesTo: { id: "ryuutatsuo", level: 18 },
  moves: [
    { name: "あわまきちらし", type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "しっぽまき",     type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "つのつつき",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "うずしおごっこ", type: "water",  power: 50, acc: 90,  effect: "none" }
  ],
  themeColor: "#38b8d0",
  palette: {
    "o": "#0c2838",  // アウトライン（暗青）
    "b": "#38b8d0",  // メインの水色（テーマ色）
    "d": "#2188a8",  // 影
    "l": "#90e0f0",  // ハイライト
    "y": "#f8d878",  // おなかのすじ・ヒレ
    "w": "#ffffff",  // 白目
    "p": "#f8a8a8"   // ほっぺ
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
    ".............o.o.o..............",
    ".............obobobo............",
    "............obbbbbbo............",
    "...........olbbbbbbbo...........",
    "...........olbwwwbbbo...........",
    ".....ooooooobbwowbbbo...........",
    "....obbbbbbbbbwwwbbbo...........",
    "....ooooooobbbbbbpbdo...........",
    "...........obbbbbbbddo..........",
    "..........olbbbbbbbbddo.........",
    ".........olyybbbbbbbddoyo.......",
    ".........oyybbbbbbbbbdoyyo......",
    ".........oyybbbbbbbbbdoyo.......",
    ".........olybbbbbbbbddo.........",
    "..........oyybbbbbbddo..........",
    "..........oyybbbbbddo...........",
    "...........oybbbbddo............",
    "...........obbbddo..............",
    "..........obbbbbdo..............",
    ".........obbobbdo...............",
    ".........ooooooo................",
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
    ".............o.o.o..............",
    ".............obobobo............",
    "............obbbbbbo............",
    "...........olbbbbbbbo...........",
    "...........olbbbbbbbo...........",
    "...........olbbbbbbbo...........",
    "...........obbbbbbbdo...........",
    "...........obbbbbbbdo...........",
    "...........obbbbbbbddo..........",
    "..........olbbbbbbbbddo.........",
    ".......oyolbbbbbbbbbddo.........",
    "......oyyobbbbbbbbbbddo.........",
    ".......oyobbbbbbbbbbddo.........",
    ".........olbbbbbbbbddo..........",
    "..........obbbbbbbddo...........",
    "..........obbbbbbddo............",
    "...........obbbbddo.............",
    "...........obbbddo..............",
    "..............obbbbdo...........",
    "..............obbobbdo..........",
    "..............ooooooo...........",
    "................................"
  ]
});

// ===== m037.js =====
// No.037 リュウタツオ — 龍に近づいたタツノオトシゴ。たてがみとヒゲ（みず・ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 37,
  id: "ryuutatsuo",
  name: "リュウタツオ",
  category: "うみりゅうモンスター",
  desc: "うみの そこで ひゃくねん しゅぎょうを つむと りゅうに なれると しんじて たきを のぼろうと する。",
  stage: 2,
  types: ["water", "dragon"],
  stats: { hp: 62, atk: 72, def: 58, spd: 70 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "たつまきブレス", type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "げきりゅうづき", type: "water",  power: 65, acc: 90,  effect: "none" },
    { name: "ヒゲセンサー",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "うずまきテール", type: "water",  power: 50, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#2898c8",
  palette: {
    "o": "#0a2438",  // アウトライン（暗青）
    "b": "#2898c8",  // メインの青（テーマ色）
    "d": "#1c6e96",  // 影
    "l": "#80dcf0",  // ハイライト・ヒゲ
    "m": "#a8f0e0",  // たてがみ
    "y": "#f0d068",  // おなかのすじ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo....oo.............",
    "..........olbo..obbo............",
    "..........olbboobbbo............",
    "..........olbbbbbbbo............",
    ".........olbbwwwbbbo............",
    "...ooooooobbbwowbbbo............",
    "..obbbbbbbbbbwwwbbdo............",
    "..oooooooooobbbbbbdo............",
    "..olo.......obbbbbddo...........",
    "..olo......olbbbbbbddo..........",
    "..........olbbbbbbbddmo.........",
    ".........olybbbbbbbddmmo........",
    ".........oyybbbbbbbbdmmmo.......",
    ".........oyybbbbbbbbddmmo.......",
    ".........oyybbbbbbbbdddmo.......",
    ".........olybbbbbbbbddmo........",
    ".........oyybbbbbbbddo..........",
    ".........oyybbbbbbddo...........",
    "..........oyybbbbddo............",
    "..........obbbbbddo.............",
    "...........obbbbdo..............",
    "...........obbbdo...............",
    "..........obbbbbdo..............",
    ".........obbbbbbdo..............",
    ".........obboobbddo.............",
    ".........obboobbddo.............",
    ".........oooooooooo.............",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo....oo.............",
    "..........olbo..obbo............",
    "..........olbboobbbo............",
    "..........olbbbbbbbo............",
    "..........obbbbbbbdo............",
    "..........obbbbbbbdo............",
    "..........obbbbbbbdo............",
    ".........olbbbbbbbddo...........",
    ".........obbbbbbbbddo...........",
    ".........obbmmmbbbddo...........",
    ".........olbmmmmbbbbddo.........",
    ".........obbmmmmbbbbddo.........",
    ".........obbmmmmbbbbddo.........",
    ".........obbbmmmbbbbddo.........",
    ".........obbbmmmbbbbddo.........",
    ".........obbbmmbbbbddo..........",
    ".........obbbmmbbbddo...........",
    "..........obbmmbbddo............",
    "..........obbbbbddo.............",
    "...........obbbbdo..............",
    "...........obbbdo...............",
    "...........obbbdo...............",
    "............obbbbbdo............",
    ".............obbbbbbdo..........",
    ".............obboobbdo..........",
    ".............obboobbdo..........",
    ".............ooooooooo..........",
    "................................"
  ]
});

// ===== m038.js =====
// No.038 カニッコ — 片方のハサミだけ大きい小ガニ（みず・赤系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 38,
  id: "kanikko",
  name: "カニッコ",
  category: "こガニモンスター",
  desc: "かたほうの ハサミだけ おおきく そだつ。おもくて ころんでも ハサミを ふりあげて げんきに あいさつ する。",
  stage: 1,
  types: ["water"],
  stats: { hp: 42, atk: 55, def: 60, spd: 35 },
  catchRate: 210,
  evolvesTo: { id: "hasamigani", level: 17 },
  moves: [
    { name: "シオシャワー",   type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "カニパンチ",     type: "normal", power: 45, acc: 95,  effect: "none" },
    { name: "こうらがため",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "すなかけダッシュ", type: "rock",  power: 40, acc: 90,  effect: "spd_down" }
  ],
  themeColor: "#e85038",
  palette: {
    "o": "#3a1410",  // アウトライン（暗赤茶）
    "r": "#e85038",  // メインの赤（テーマ色）
    "d": "#b02c20",  // 影
    "l": "#ff9078",  // ハイライト
    "w": "#ffffff"   // 白目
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........ooo.....ooo............",
    "........owwwo...owwwo...........",
    "........owowo...owowo...........",
    ".........oro.....oro............",
    ".........oro.....oro............",
    ".ooooo..oooooooooooooooo.ooo....",
    "olrrrdo.olrrrrrrrrrrrrdoolrdo...",
    "oo..rrdoolrrrrrrrrrrrddoorrdo...",
    "olrrrdo.orrrrrroorrrrrdoooooo...",
    ".ooooo..orrrrrrrrrrrrddo........",
    "........orrrrrrrrrrrrddo........",
    "........oooooooooooooooo........",
    ".......or..or......ro..ro.......",
    "......or...or......ro...ro......",
    "......oo...oo......oo...oo......",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........ooo.....ooo............",
    "........orrro...orrro...........",
    "........orrdo...orrdo...........",
    ".........oro.....oro............",
    ".........oro.....oro............",
    "...ooo..oooooooooooooooo.ooooo..",
    "..olrdo.olrrrrrrrrrrrrdo.olrrrdo",
    "..odrro.olrrrrrrrrrrrddoodrr..oo",
    "..ooooo.orrrrrrrrrrrrddoorrrrdo.",
    "........orrrrrrrrrrrrddo.ooooo..",
    "........orrrrrddddrrrddo........",
    "........oooooooooooooooo........",
    ".......or..or......ro..ro.......",
    "......or...or......ro...ro......",
    "......oo...oo......oo...oo......",
    "................................"
  ]
});

// ===== m039.js =====
// No.039 ハサミガニ — 巨大なハサミの大ガニ。鎧のような甲殻（みず・赤系）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 39,
  id: "hasamigani",
  name: "ハサミガニ",
  category: "よろいガニモンスター",
  desc: "よろいのような こうらは たいほうでも やぶれない。きょだいな ハサミで いわを くだいて すみかを つくる。",
  stage: 2,
  types: ["water"],
  stats: { hp: 70, atk: 78, def: 92, spd: 38 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ハサミギロチン", type: "normal", power: 70, acc: 85,  effect: "none" },
    { name: "しおまきカノン", type: "water",  power: 65, acc: 90,  effect: "none" },
    { name: "てっぺきシェル", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いわはさみ",     type: "rock",   power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#d84028",
  palette: {
    "o": "#2e0e0a",  // アウトライン（暗赤茶）
    "r": "#d84028",  // メインの赤（テーマ色）
    "d": "#a02418",  // 影
    "l": "#ff8868",  // ハイライト
    "c": "#f8dcb8",  // はらのクリーム
    "w": "#ffffff"   // 白目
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
    ".........oo...oo...oo...........",
    "..oooo...oro..oro..oro....oooo..",
    ".olrrdooooooooooooooooooorrddo..",
    "olrrrdoolrrrrrrrrrrrrrrdoorrrrdo",
    "oo..rdoolrowworrrowworrdoorr..oo",
    "olrrrdoolrowoorrrowoorrdoorrrrdo",
    "oorrrdoolrooorrrrooorrrdoorrrdoo",
    ".oorrdoolrrrrrrrrrrrrrddoorrdoo.",
    "..oordoolrroooooooooorrdoordoo..",
    "...ooooolrrrrrrrrrrrrrddooooo...",
    ".......orrrrrrrrrrrrrrddo.......",
    ".......orrrrrrrrrrrrrdddo.......",
    ".......occccccccccccccddo.......",
    ".......occccccccccccccddo.......",
    ".......occccccccccccccddo.......",
    ".......oooooooooooooooooo.......",
    ".......or..or......ro..ro.......",
    ".......or..or......ro..ro.......",
    ".......or..or......ro..ro.......",
    "......oor..or......ro..roo......",
    ".....oor...or......ro...roo.....",
    ".....ooo...oo......oo...ooo.....",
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
    ".........oo...oo...oo...........",
    "..oooo...oro..oro..oro....oooo..",
    ".olrrdooooooooooooooooooorrddo..",
    "olrrrdoolrrrrrrrrrrrrrrdoorrrrdo",
    "oo..rdoolrrrrrrrrrrrrrrdoorr..oo",
    "olrrrdoolrrrddrrrrddrrrdoorrrrdo",
    "oorrrdoolrrrrrrrrrrrrrddoorrrdoo",
    ".oorrdoolrddrrrrrrrrrddroorrdoo.",
    "..oordoolrrrrrrrrrrrrrddoordoo..",
    "...ooooolrddrrrrrrrrrddrooooo...",
    ".......orrddrrrrrrrddrrdo.......",
    ".......orrrrrrrrrrrrrdddo.......",
    ".......orrrrrrrrrrrrddddo.......",
    ".......orrrrrrrrrrrrddddo.......",
    ".......orrrrrrrrrrrrddddo.......",
    ".......oooooooooooooooooo.......",
    ".......or..or......ro..ro.......",
    ".......or..or......ro..ro.......",
    ".......or..or......ro..ro.......",
    "......oor..or......ro..roo......",
    ".....oor...or......ro...roo.....",
    ".....ooo...oo......oo...ooo.....",
    "................................"
  ]
});

// ===== m040.js =====
// No.040 プカクジ — 空気で膨らんだ子クジラ。潮を小さく吹く（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 40,
  id: "pukakuji",
  name: "プカクジ",
  category: "こくじらモンスター",
  desc: "からだに くうきを ためて ぷかぷか うかぶ。うれしいと あたまから ちいさな しおを ふく。",
  stage: 1,
  types: ["water"],
  stats: { hp: 68, atk: 45, def: 52, spd: 32 },
  catchRate: 210,
  evolvesTo: { id: "namikujira", level: 16 },
  moves: [
    { name: "しおミスト",   type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "ぷかタックル", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "しんこきゅう", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "バブルポン",   type: "water",  power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#5a8cf0",
  palette: {
    "o": "#14254a",  // アウトライン（暗紺）
    "b": "#5a8cf0",  // メインの青（テーマ色）
    "d": "#3358b8",  // 影の青
    "l": "#9cc2ff",  // ハイライト
    "c": "#e8f2ff",  // おなかの白
    "a": "#7fd8ff",  // 潮しぶき
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・潮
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
    "...........a..a..a..............",
    "............a.w.a...............",
    ".............awa................",
    "..............w.................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbddo..........",
    ".......olbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbowbbbbbbbbbbddooo......",
    "......obbowbbbbbbbbbbddobbo.....",
    "......obpbbbbbbbbbbbbddobbo.....",
    "......oboooobbbbbbbbbddooo......",
    "......obbbbbbbbbbbbbbddo........",
    "......obccccccccccccbddo........",
    "......obccccccccccccbddo........",
    "......obccccccccccccbddo........",
    ".......occccccccccccddo.........",
    "........occccccccccddo..........",
    ".........oooooooooooo...........",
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
    "...........a..a..a..............",
    "............a.w.a...............",
    ".............awa................",
    "..............w.................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbddo..........",
    ".......olbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddooo......",
    "......obbbbbbbbbbbbbbddobbo.....",
    "......obbbbbbbbbbbbbbddobbo.....",
    "......obbbbbbbbbbbbbbddooo......",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbddo.........",
    "........obbbbbbbbbbddo..........",
    ".........oooooooooooo...........",
    "................................"
  ]
});

// ===== m041.js =====
// No.041 ナミクジラ — 波模様の青いクジラ。立派な尾びれ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 41,
  id: "namikujira",
  name: "ナミクジラ",
  category: "おおなみモンスター",
  desc: "からだの なみもようは うみの きぶんで かわるという。おおきな おびれの ひとふりで おおなみを おこす。",
  stage: 2,
  types: ["water"],
  stats: { hp: 90, atk: 62, def: 70, spd: 38 },
  catchRate: 110,
  evolvesTo: { id: "shiofukioo", level: 34 },
  moves: [
    { name: "おおなみおこし", type: "water",  power: 65, acc: 90,  effect: "none" },
    { name: "おびれスイング", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "うみのいぶき",   type: "water",  power: 0,  acc: 100, effect: "heal" },
    { name: "ずしんプレス",   type: "normal", power: 45, acc: 100, effect: "def_down" }
  ],
  themeColor: "#4a7ee8",
  palette: {
    "o": "#14254a",  // アウトライン（暗紺）
    "b": "#4a7ee8",  // メインの青（テーマ色）
    "d": "#2f55b5",  // 影の青
    "l": "#9cc2ff",  // ハイライト
    "c": "#e8f2ff",  // おなかの白
    "a": "#7fd8ff",  // 潮・波模様
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・潮
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........a...w...a.............",
    "...........a..w..a..............",
    "............awwwa...............",
    ".............www................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbbddo.........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "....obbowwbbbbbbbbbbbbbbddo.....",
    "....obbowwbbbbbbbbbbbbbbddo.....",
    "....obpbbbbbbbbbbbbbbbbbddo.....",
    "....oboooooobbbbbbbbbbbbddo.....",
    "....obaabbbaabbbaabbbaabddo.....",
    "....oabbaabbbaabbbaabbbaddo.oo..",
    "....obbbbbbbbbbbbbbbbbbbddoobbo.",
    "....obcccccccccccccccccbddoobbbo",
    "....obcccccccccccccccccbddoobbbo",
    "....obcccccccccccccccccbddoobbo.",
    "....obcccccccccccccccccbddo.oo..",
    "....obcccccccccccccccccbddo.....",
    "....obcccccccccccccccccbddo.....",
    ".....obcccccccccccccccbddo......",
    "......obccccccccccccbddo........",
    ".......oooooooooooooo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........a...w...a.............",
    "...........a..w..a..............",
    "............awwwa...............",
    ".............www................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbbddo.........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obaabbbaabbbaabbbaabddo.....",
    "....oabbaabbbaabbbaabbbaddo.oo..",
    "....obbbbbbbbbbbbbbbbbbbddoobbo.",
    "....obbbbbbbbbddbbbbbbbbddoobbbo",
    "....obbbbbbbbbddbbbbbbbbddoobbbo",
    "....obbbbbbbbbddbbbbbbbbddoobbo.",
    "....obbbbbbbbbddbbbbbbbbddo.oo..",
    "....obbbbbbbbbddbbbbbbbbddo.....",
    "....obbbbbbbbbddbbbbbbbbddo.....",
    ".....obbbbbbbbddbbbbbbbddo......",
    "......obbbbbbddbbbbbbddo........",
    ".......oooooooooooooo...........",
    "................................"
  ]
});

// ===== m042.js =====
// No.042 シオフキオー — 大噴水を吹き上げる巨大クジラの王（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 42,
  id: "shiofukioo",
  name: "シオフキオー",
  category: "くじらおうモンスター",
  desc: "あたまから ふきあげる しおは あめぐもに なるという。うみの おうとして クジラたちを たばねる。",
  stage: 3,
  types: ["water"],
  stats: { hp: 125, atk: 85, def: 90, spd: 38 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "だいふんすい",   type: "water",  power: 80, acc: 85,  effect: "none" },
    { name: "キングプレス",   type: "normal", power: 70, acc: 90,  effect: "none" },
    { name: "うみなりのうた", type: "water",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "しおまきあげ",   type: "water",  power: 55, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#3a6ae0",
  palette: {
    "o": "#101c40",  // アウトライン（暗紺）
    "b": "#3a6ae0",  // メインの青（テーマ色）
    "d": "#2a4aa8",  // 影の青
    "l": "#88b4ff",  // ハイライト
    "c": "#dceeff",  // おなかの白
    "a": "#7fd8ff",  // 大噴水
    "y": "#ffd866",  // 王冠の金
    "w": "#ffffff"   // 白目・潮
  },
  front: [
    "........a...a..w..a...a.........",
    ".........a..a..w..a..a..........",
    "..........a..a.w.a..a...........",
    "...........a.awwwa.a............",
    "............awwwwwa.............",
    "............awwwwwa.............",
    ".............wwwww..............",
    ".............wwwww..............",
    "..............www...............",
    "...........oyoyoyoyoyo..........",
    "...........oyyyyyyyyyo..........",
    "........oolllbbbbbbbbboo........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbbdo......",
    "....olbbbbbbbbbbbbbbbbbbbddo....",
    "...olbbbbbbbbbbbbbbbbbbbbbddo...",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbowwbbbbbbbbbbbbbbwwobbddo..",
    "..obbowwbbbbbbbbbbbbbbwwobbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbboooooooooooooooobbbbddo..",
    "..obaabbbaabbbaabbbaabbbaabddo..",
    "..oabbaabbbaabbbaabbbaabbbaddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "..obcclcclcclcclcclcclcclcbddo..",
    "..obccccccccccccccccccccccbddo..",
    "...obbccccccccccccccccccccbbdo..",
    "....oooooooooooooooooooooooo...."
  ],
  back: [
    "........a...a..w..a...a.........",
    ".........a..a..w..a..a..........",
    "..........a..a.w.a..a...........",
    "...........a.awwwa.a............",
    "............awwwwwa.............",
    "............awwwwwa.............",
    ".............wwwww..............",
    ".............wwwww..............",
    "..............www...............",
    "...........oyoyoyoyoyo..........",
    "...........oyyyyyyyyyo..........",
    "........oolllbbbbbbbbboo........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbbdo......",
    "....olbbbbbbbbbbbbbbbbbbbddo....",
    "...olbbbbbbbbbbbbbbbbbbbbbddo...",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbbbbbbbbbbbbbbddo..",
    "..obaabbbaabbbaabbbaabbbaabddo..",
    "..oabbaabbbaabbbaabbbaabbbaddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "..obbbbbbbbbbbddbbbbbbbbbbbddo..",
    "...obbbbbbbbbbbddbbbbbbbbbbbdo..",
    "....oooooooooooooooooooooooo...."
  ]
});

// ===== m043.js =====
// No.043 プヨラゲ — ぷよぷよの小さなクラゲ。透けた体（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 43,
  id: "puyorage",
  name: "プヨラゲ",
  category: "ぷよぷよモンスター",
  desc: "からだの ほとんどが みずで できていて むこうが すけて みえる。なみに ゆられて ぷかぷか ただよう。",
  stage: 1,
  types: ["water"],
  stats: { hp: 52, atk: 38, def: 36, spd: 64 },
  catchRate: 220,
  evolvesTo: { id: "denkurage", level: 17 },
  moves: [
    { name: "しずくショット",   type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "プヨプヨアタック", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ぷるぷるガード",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "うみのしずく",     type: "water",  power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#8a6af0",
  palette: {
    "o": "#251a4a",  // アウトライン（暗紫）
    "m": "#8a6af0",  // メインの紫青（テーマ色）
    "d": "#5f48c0",  // 影
    "l": "#c2b2ff",  // ハイライト
    "c": "#efeaff",  // 透けた体・しょくしゅ
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "................................",
    ".............oooooo.............",
    "...........olllllloo............",
    ".........olllmmmmmmddo..........",
    "........ollmmmmmmmmmddo.........",
    "........olmmmmmmmmmmmddo........",
    "........omowmmmmmowmmddo........",
    "........omowmmmmmowmmddo........",
    "........opmmmmmmmmmmpddo........",
    "........ommmmmoommmmmddo........",
    "........oooooooooooooooo........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........o...o...o...o.........",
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
    "................................",
    ".............oooooo.............",
    "...........olllllloo............",
    ".........olllmmmmmmddo..........",
    "........ollmmmmmmmmmddo.........",
    "........olmmmmmmmmmmmddo........",
    "........ommmmmmmmmmmmddo........",
    "........ommmmmmmmmmmmddo........",
    "........ommmmmddmmmmmddo........",
    "........ommmmmddmmmmmddo........",
    "........oooooooooooooooo........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........co..co..co..co........",
    ".........oc..oc..oc..oc.........",
    "..........o...o...o...o.........",
    "................................",
    "................................"
  ]
});

// ===== m044.js =====
// No.044 デンクラゲ — 電気を帯びたクラゲ。触手がビリビリ光る（みず・でんき）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 44,
  id: "denkurage",
  name: "デンクラゲ",
  category: "でんきクラゲモンスター",
  desc: "しょくしゅには つよい でんきが ながれている。あらしの よるに むれで ひかって うみを てらす。",
  stage: 2,
  types: ["water", "electric"],
  stats: { hp: 64, atk: 78, def: 52, spd: 92 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "びりびりタッチ",   type: "electric", power: 45, acc: 100, effect: "paralyze" },
    { name: "うずまきしめつけ", type: "water",    power: 55, acc: 95,  effect: "none" },
    { name: "ひかるしょくしゅ", type: "electric", power: 65, acc: 90,  effect: "none" },
    { name: "プラズマまく",     type: "electric", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#7a5ae8",
  palette: {
    "o": "#1f1444",  // アウトライン（暗紫）
    "m": "#7a5ae8",  // メインの紫（テーマ色）
    "d": "#5238b0",  // 影
    "l": "#b4a0ff",  // ハイライト
    "c": "#ece4ff",  // うちがわ
    "y": "#ffe24a",  // でんきの光
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "......y..............y..........",
    "...........y........y...........",
    "............oooooooo............",
    "..........oollllllloo...........",
    "........oolllmmmmmmmoo..........",
    ".......olllmmmmmmmmmmddo........",
    "......ollmmmmmmmmmmmmmddo.......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmowmmmmmmmmowmmddo......",
    ".....olmmowmmmmmmmmowmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmoooommmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....oymmymmymmymmymmymddo......",
    ".....ooooooooooooooooooooo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".........y....y.....y....y......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "......y..............y..........",
    "...........y........y...........",
    "............oooooooo............",
    "..........oollllllloo...........",
    "........oolllmmmmmmmoo..........",
    ".......olllmmmmmmmmmmddo........",
    "......ollmmmmmmmmmmmmmddo.......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmddmmmmmmmddo......",
    ".....olmmmmmmmmmmmmmmmmddo......",
    ".....oymmymmymmymmymmymddo......",
    ".....ooooooooooooooooooooo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".......om...om....om...om.......",
    "........mo...mo....mo...mo......",
    ".........y....y.....y....y......",
    "................................",
    "................................"
  ]
});

// ===== m045.js =====
// No.045 アンコビ — 小さなアンコウ。頭の提灯が光る（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 45,
  id: "ankobi",
  name: "アンコビ",
  category: "ちょうちんモンスター",
  desc: "くらい うみの そこで あたまの あかりを ゆらして えものを さそう。あかりは ねむるときも きえない。",
  stage: 1,
  types: ["water"],
  stats: { hp: 50, atk: 56, def: 40, spd: 42 },
  catchRate: 215,
  evolvesTo: { id: "shinkaikou", level: 18 },
  moves: [
    { name: "あぶくショット",   type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "ちびガブリ",       type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "ちょうちんライト", type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "しんかいダイブ",   type: "water",  power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#5a64e8",
  palette: {
    "o": "#141a44",  // アウトライン（暗紺）
    "b": "#5a64e8",  // メインの青紫（テーマ色）
    "d": "#3a40b0",  // 影
    "l": "#9aa2ff",  // ハイライト
    "y": "#ffe66a",  // ちょうちんの光
    "c": "#dce2ff",  // おなか
    "w": "#ffffff"   // 白目・は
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
    "................oyyo............",
    "...............oywwyo...........",
    "................oyyo............",
    "...............o................",
    "..............o.................",
    ".............oo.................",
    ".............o..................",
    "...........ooooooooo............",
    ".........oollbbbbbboo...........",
    "........olbbbbbbbbbbdo..........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbowwbbbbowwbbbddo......",
    "......olbbowwbbbbowwbbbddo......",
    "......obbboooooooooobbbddo......",
    "......obbbowowowowowbbbddo......",
    "......obbboooooooooobbbddo......",
    "......obbcccccccccccccbddo......",
    "......obbcccccccccccccbddo......",
    ".......obcccccccccccccbddo......",
    "........obbcccccccccbbddo.......",
    ".........ooooooooooooooo........",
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
    "................oyyo............",
    "...............oywwyo...........",
    "................oyyo............",
    "...............o................",
    "..............o.................",
    ".............oo.................",
    ".............o..................",
    "...........ooooooooo............",
    ".........oollbbbbbboo...........",
    "........olbbbbbbbbbbdo..........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbbbddo......",
    "......olbbbbbbbbbbbbbbbddo......",
    "......obbbbbbbbbbbbbbbbddo......",
    "......obbbbbbbbbbbbbbbbddo......",
    "......obbbbbbbbbbbbbbbbddo......",
    "......obbbbbbbbddbbbbbbddo......",
    "......obbbbbbbbddbbbbbbddo......",
    ".......obbbbbbddbbbbbbbddo......",
    "........obbbbbddbbbbbbddo.......",
    ".........ooooooooooooooo........",
    "................................",
    "................................"
  ]
});

// ===== m046.js =====
// No.046 シンカイコウ — 深海の大アンコウ。大きな口と鋭い歯、提灯が妖しい（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 46,
  id: "shinkaikou",
  name: "シンカイコウ",
  category: "しんかいモンスター",
  desc: "ふかい うみのそこでは ひかる ちょうちんだけが みえる。おおきな くちは なんでも まるのみに する。",
  stage: 2,
  types: ["water"],
  stats: { hp: 72, atk: 96, def: 58, spd: 44 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "しんかいガブリ", type: "water",  power: 70, acc: 90,  effect: "none" },
    { name: "くらやみしぶき", type: "water",  power: 50, acc: 100, effect: "none" },
    { name: "まるのみ",       type: "normal", power: 75, acc: 80,  effect: "none" },
    { name: "やみよのライト", type: "normal", power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#4a50d0",
  palette: {
    "o": "#0e1238",  // アウトライン（暗紺）
    "b": "#4a50d0",  // メインの深海青（テーマ色）
    "d": "#31368f",  // 影
    "l": "#8a92f0",  // ハイライト
    "y": "#ffe24a",  // ちょうちんの光
    "c": "#d6dcff",  // あご・はら
    "w": "#ffffff"   // するどい歯・白目
  },
  front: [
    "................................",
    "................................",
    "...............oyyo.............",
    "..............oywwyo............",
    "..............oyyyyo............",
    "...............oyyo.............",
    "..............o.................",
    ".............o..................",
    ".............o..................",
    "............oo..................",
    "............o...................",
    "..........ooooooooooo...........",
    "........oolllbbbbbbbboo.........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "...obbbbowbbbbbbbbbbbwobbbddo...",
    "...obbbbowbbbbbbbbbbbwobbbddo...",
    "...obbbbbbbbbbbbbbbbbbbbbbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obbwoowoowoowoowoowoobbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obboowoowoowoowoowoowbbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obccccccccccccccccccccbddo...",
    "...obccccccccccccccccccccbddo...",
    "....obccccccccccccccccccbddo....",
    ".....obccccccccccccccccbddo.....",
    "......obbccccccccccccbbddo......",
    "....obbbboooooooooooobbbbddo....",
    "....obbdo............obbddo.....",
    "....ooooo............oooooo....."
  ],
  back: [
    "................................",
    "................................",
    "...............oyyo.............",
    "..............oywwyo............",
    "..............oyyyyo............",
    "...............oyyo.............",
    "..............o.................",
    ".............o..................",
    ".............o..................",
    "............oo..................",
    "............o...................",
    "..........ooooooooooo...........",
    "........oolllbbbbbbbboo.........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "....obbbbbbbbbddbbbbbbbbbddo....",
    ".....obbbbbbbbddbbbbbbbbddo.....",
    "......obbbbbbbddbbbbbbbddo......",
    "....obbbboooooooooooobbbbddo....",
    "....obbdo............obbddo.....",
    "....ooooo............oooooo....."
  ]
});

// ===== m047.js =====
// No.047 ペンペコ — よちよちペンギンのヒナ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 47,
  id: "penpeko",
  name: "ペンペコ",
  category: "よちよちモンスター",
  desc: "こおりの うえを はらで すべって いどうする。ころんでも へいきで すぐに おきあがって わらう。",
  stage: 1,
  types: ["water"],
  stats: { hp: 52, atk: 44, def: 50, spd: 50 },
  catchRate: 210,
  evolvesTo: { id: "namipenta", level: 16 },
  moves: [
    { name: "つめたいしぶき",   type: "water",  power: 45, acc: 100, effect: "none" },
    { name: "よちよちアタック", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ペコペコおじぎ",   type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "はらすべり",       type: "normal", power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#38a0c8",
  palette: {
    "o": "#0f2e40",  // アウトライン（暗青）
    "b": "#38a0c8",  // メインの青（テーマ色）
    "d": "#237096",  // 影
    "l": "#7fd0e8",  // ハイライト
    "c": "#f2fbff",  // かおとおなかの白
    "y": "#ffc04a",  // くちばし・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "................................",
    "............oooooooo............",
    "..........oolbbbbbbboo..........",
    ".........olbbbbbbbbbbdo.........",
    "........olbccccccccccbdo........",
    ".......olbccccccccccccbddo......",
    ".......olbcowcccccowccbdo.......",
    ".......olbcowcccccowccbdo.......",
    ".......olbpcccyyyccccpbdo.......",
    ".....obobbbccccccccccbddobo.....",
    ".....obobbbccccccccccbddobo.....",
    ".....obobbbccccccccccbddobo.....",
    ".....ooobbbccccccccccbddooo.....",
    ".......obbbccccccccccbddo.......",
    ".......obbbccccccccccbddo.......",
    "........obbccccccccbbddo........",
    ".........oooooooooooooo.........",
    "..........oyyo...oyyo...........",
    "..........oooo...oooo...........",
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
    "................................",
    "............oooooooo............",
    "..........oolbbbbbbboo..........",
    ".........olbbbbbbbbbbdo.........",
    "........olbbbbbbbbbbbbdo........",
    ".......olbbbbbbbbbbbbbbddo......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....ooobbbbbbbbbbbbbbddooo.....",
    ".......obbbbbbbbbbbbbbddo.......",
    ".......obbbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbddo........",
    ".........oooooooooooooo.........",
    "..........oyyo...oyyo...........",
    "..........oooo...oooo...........",
    "................................",
    "................................"
  ]
});

// ===== m048.js =====
// No.048 ナミペンタ — 波乗りペンギン。流線型でクール（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 48,
  id: "namipenta",
  name: "ナミペンタ",
  category: "なみのりモンスター",
  desc: "なみの うえを すべるように はしる。おおなみの ひに あつまって なみのりの うでを きそいあう。",
  stage: 2,
  types: ["water"],
  stats: { hp: 60, atk: 70, def: 56, spd: 100 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "なみのりキック",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "ジェットダイブ",   type: "water",  power: 70, acc: 90,  effect: "none" },
    { name: "つるつるステップ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "フィンカッター",   type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#2898c8",
  palette: {
    "o": "#0c2838",  // アウトライン（暗青）
    "b": "#2898c8",  // メインの青（テーマ色）
    "d": "#1a6a96",  // 影
    "l": "#7fd4ee",  // ハイライト
    "c": "#ecfaff",  // おなかの白
    "y": "#ffb83a",  // くちばし
    "a": "#9ae8ff",  // なみしぶき
    "w": "#ffffff"   // 白目・あわ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "...........oolbbbbboo...........",
    "..........olbbbbbbbbdo..........",
    "..........olbowbbwobdo..........",
    "..........olbowbbwobdo..........",
    "..........olbbyyyybbdo..........",
    "..........olbbbbbbbbdo..........",
    ".........olbbbbbbbbbbdo.........",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......oobolbccccccccddoboo......",
    ".........olbccccccccddo.........",
    ".........olbccccccccddo.........",
    ".........obbccccccccddo.........",
    ".........obbccccccccddo.........",
    ".........obbbccccccbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........oooooooooooooo.........",
    ".....awwaaaaaaaaaaaaaawwa.......",
    "....awaaaaaaaaaaaaaaaaaawa......",
    "...oaawaaaawaaaaawaaaawaaaaao...",
    "...oaaaaaaaaaaaaaaaaaaaaaaaao...",
    "....oooooooooooooooooooooooo....",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "...........oolbbbbboo...........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    ".........olbbbbbbbbbbdo.........",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......oobolbbbbbbbbbddoboo......",
    ".........olbbbbbbbbbddo.........",
    ".........olbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........oooooooooooooo.........",
    ".....awwaaaaaaaaaaaaaawwa.......",
    "....awaaaaaaaaaaaaaaaaaawa......",
    "...oaawaaaawaaaaawaaaawaaaaao...",
    "...oaaaaaaaaaaaaaaaaaaaaaaaao...",
    "....oooooooooooooooooooooooo....",
    "................................"
  ]
});

// ===== m049.js =====
// No.049 マンボラ — のんびりマンボウ。でかくて平たい、ゆるい顔（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 49,
  id: "manbora",
  name: "マンボラ",
  category: "のんびりモンスター",
  desc: "ひるまは うみに ぷかりと よこたわって ひなたぼっこを する。なにが あっても あわてない。",
  stage: 0,
  types: ["water"],
  stats: { hp: 118, atk: 48, def: 64, spd: 40 },
  catchRate: 130,
  evolvesTo: null,
  moves: [
    { name: "のんびりウェーブ", type: "water",  power: 50, acc: 100, effect: "none" },
    { name: "ひるねかいふく",   type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "マンボプレス",     type: "normal", power: 65, acc: 90,  effect: "none" },
    { name: "しおざぶーん",     type: "water",  power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#4a90d8",
  palette: {
    "o": "#14304a",  // アウトライン（暗青）
    "b": "#4a90d8",  // メインの青（テーマ色）
    "d": "#2f63a8",  // 影
    "l": "#94c8f0",  // ハイライト
    "c": "#e6f2fc",  // おなかの白
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "...............oo...............",
    "..............obbo..............",
    "..............obbo..............",
    "..............obbo..............",
    ".............obbbdo.............",
    ".............obbbdo.............",
    "..........ooobbbdooo............",
    "........oolllbbbbbbboo..........",
    ".......olbbbbbbbbbbbbdo.........",
    "......olbbbbbbbbbbbbbbdo........",
    ".....olbbbbbbbbbbbbbbddobo......",
    ".....olbbbbbbbbbbbbbbddoobo.....",
    ".....obbowwbbbbbbbbbbddobo......",
    ".....obbowwbbbbbbbbbbddoobo.....",
    ".....obpbbbbbbbbbbbbbddobo......",
    ".....oboobbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    "......obccccccccccccbddo........",
    ".......ooooooooooooooo..........",
    ".............obbo...............",
    ".............obbo...............",
    "..............oo................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "...............oo...............",
    "..............obbo..............",
    "..............obbo..............",
    "..............obbo..............",
    ".............obbbdo.............",
    ".............obbbdo.............",
    "..........ooobbbdooo............",
    "........oolllbbbbbbboo..........",
    ".......olbbbbbbbbbbbbdo.........",
    "......olbbbbbbbbbbbbbbdo........",
    ".....olbbbbbbbbbbbbbbddobo......",
    ".....olbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    "......obbbbbbddbbbbbbddo........",
    ".......ooooooooooooooo..........",
    ".............obbo...............",
    ".............obbo...............",
    "..............oo................",
    "................................"
  ]
});

// ===== m050.js =====
// No.050 ビリヒナ — 静電気でモコモコのヒナ鳥（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 50,
  id: "birihina",
  name: "ビリヒナ",
  category: "せいでんきモンスター",
  desc: "からだの わたげに せいでんきを ためる。なでようと すると パチッと はじけて おどろかされる。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 42, atk: 48, def: 35, spd: 70 },
  catchRate: 220,
  evolvesTo: { id: "gorodori", level: 16 },
  moves: [
    { name: "ビリビリつつき", type: "electric", power: 40, acc: 100, effect: "none" },
    { name: "わたげタックル", type: "normal",   power: 35, acc: 100, effect: "none" },
    { name: "せいでんき",     type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "ちょこずつき",   type: "normal",   power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#f5d042",
  palette: {
    "o": "#3a2808",  // アウトライン（暗茶）
    "y": "#f5d042",  // メインの黄（テーマ色）
    "d": "#d8a018",  // 影の黄
    "l": "#fcf3a8",  // ハイライト
    "b": "#f08828",  // くちばし・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff",  // 白目
    "e": "#9adfff"   // 静電気スパーク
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
    "....e......o..o..o......e.......",
    "...ee.....oyo.oyo.oyo....ee.....",
    "....e..ooyyyyyyyyyyyyoo..e......",
    ".......oyyyyyyyyyyyyyyo.........",
    "......oyyyyyyyyyyyyyyyyo........",
    "......olyyyyyyyyyyyyyydo........",
    "......olyowyyyyyyowyyydo........",
    "......olyowyyyyyyowyyydo........",
    "......oyyowyyyyyyowyyydo........",
    "......oypyyyobboyyyypydo........",
    "......oyyyyyobboyyyyyddo........",
    ".....ooyyyyyyyyyyyyyyyyoo.......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    ".....ooyyyyyyyyyyyyyyddoo.......",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".......oyyyyyyyyyyyyddo.........",
    "........oooooooooooooo..........",
    "..........obo...obo.............",
    ".........obbo...obbo............",
    ".........oooo...oooo............",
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
    "....e......o..o..o......e.......",
    "...ee.....oyo.oyo.oyo....ee.....",
    "....e..ooyyyyyyyyyyyyoo..e......",
    ".......oyyyyyyyyyyyyyyo.........",
    "......olyyyyyyyyyyyyyyyo........",
    "......olyyyyyyyyyyyyyydo........",
    "......olyyyyyyyyyyyyyydo........",
    "......oyyyyyyyyyyyyyyydo........",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".....ooyyyyyyyyyyyyyyyyoo.......",
    "....oyoyyyyyyyooyyyyyyyodo......",
    "....oyoyyyyyyoddoyyyyyyodo......",
    "....oyoyyyyyyoddoyyyyyyodo......",
    ".....ooyyyyyyyooyyyyyddoo.......",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".......oyyyyyyyyyyyyddo.........",
    "........oooooooooooooo..........",
    "..........obo...obo.............",
    ".........obbo...obbo............",
    ".........oooo...oooo............",
    "................................"
  ]
});

// ===== m051.js =====
// No.051 ゴロドリ — 雷雲をまとう鳥。翼から稲妻（でんき・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 51,
  id: "gorodori",
  name: "ゴロドリ",
  category: "らいうんモンスター",
  desc: "くびと あしもとに ちいさな らいうんを まとう。つばさを はばたくたびに いなずまが ちる。",
  stage: 2,
  types: ["electric"],
  stats: { hp: 60, atk: 70, def: 50, spd: 85 },
  catchRate: 110,
  evolvesTo: { id: "raijinchou", level: 34 },
  moves: [
    { name: "らいげきウィング", type: "electric", power: 55, acc: 95,  effect: "none" },
    { name: "かぜおこし",       type: "normal",   power: 40, acc: 100, effect: "none" },
    { name: "ゴロゴロボイス",   type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "きゅうこうか",     type: "normal",   power: 60, acc: 90,  effect: "none" }
  ],
  themeColor: "#f0c41e",
  palette: {
    "o": "#2a2008",  // アウトライン
    "y": "#f0c41e",  // メインの黄金
    "d": "#b8880e",  // 影
    "l": "#fbe87a",  // ハイライト
    "c": "#dde2ee",  // 雷雲
    "s": "#8e96ae",  // 雲の影
    "w": "#ffffff",  // 白目
    "b": "#e87820",  // くちばし・あし
    "z": "#fff79a"   // 稲妻
  },
  front: [
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "...........oyooyyooyo...........",
    "..........oyyyyyyyyyyo..........",
    ".........oyyyyyyyyyyyyo.........",
    ".........olyowyyyyowyyo.........",
    ".........olyowyyyyowyyo.........",
    ".........oyyyobbboyyydo.........",
    ".........oyyyyobboyyddo.........",
    ".......occcccccccccccccco.......",
    "......occcccccccccccccccso......",
    "......oscccccccccccccccsso......",
    ".....oo..oyyyyyyyyyyyyo..oo.....",
    "...ooyo..oyyyyyyyyyyyyo..oyoo...",
    "..oyzyo..oyyyyyyyyyyyyo..oyzyo..",
    "..ozyzo..oyyyyyyyyyyyyo..ozyzo..",
    "...ozo...olyyyyyyyyyydo...ozo...",
    "....o....oyyyyyyyyyyddo....o....",
    ".....occcccccccccccccccco.......",
    ".....occccccccccccccccsso.......",
    "......osccccccccccccccso........",
    ".......ossccccccccsssso.........",
    "........ossssssssssso...........",
    "..........oyo...oyo.............",
    "..........oyo...oyo.............",
    ".........obbo...obbo............",
    "........obbbo...obbbo...........",
    "........ooooo...ooooo...........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "...........oyooyyooyo...........",
    "..........oyyyyyyyyyyo..........",
    ".........oyyyyyyyyyyyyo.........",
    ".........olyyyyyyyyyydo.........",
    ".........olyyyyyyyyyydo.........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyyyyyyyyyddo.........",
    ".......occcccccccccccccco.......",
    "......occcccccccccccccccso......",
    "......oscccccccccccccccsso......",
    ".....oo..oyyyyyyyyyyyyo..oo.....",
    "...ooyo..oyyyyoddoyyyyo..oyoo...",
    "..oyzyo..oyyyyoddoyyyyo..oyzyo..",
    "..ozyzo..oyyyyoddoyyyyo..ozyzo..",
    "...ozo...olyyyoddoyyydo...ozo...",
    "....o....oyyyyyooyyyddo....o....",
    ".....occcccccccccccccccco.......",
    ".....occccccccccccccccsso.......",
    "......osccccccccccccccso........",
    ".......ossccccccccsssso.........",
    "........ossssssssssso...........",
    "..........oyo...oyo.............",
    "..........oyo...oyo.............",
    ".........obbo...obbo............",
    "........obbbo...obbbo...........",
    "........ooooo...ooooo...........",
    "................................",
    "................................"
  ]
});

// ===== m052.js =====
// No.052 ライジンチョウ — 雷神の大鳥。太鼓のような雷雲の輪を背負う（でんき・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 52,
  id: "raijinchou",
  name: "ライジンチョウ",
  category: "らいじんモンスター",
  desc: "せなかの くもの たいこを ならして かみなりを よぶ。ひとつ うてば そらが ゴロゴロと こたえる。",
  stage: 3,
  types: ["electric"],
  stats: { hp: 80, atk: 100, def: 65, spd: 105 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "らいじんのつづみ", type: "electric", power: 80, acc: 85,  effect: "paralyze" },
    { name: "プラズマばくふう", type: "electric", power: 90, acc: 80,  effect: "none" },
    { name: "いなずまのまい",   type: "electric", power: 0,  acc: 100, effect: "spd_up" },
    { name: "つばさおとし",     type: "normal",   power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#f0c01e",
  palette: {
    "o": "#2a2008",  // アウトライン
    "y": "#f0c01e",  // メインの黄金
    "d": "#b8860e",  // 影
    "l": "#fbe87a",  // ハイライト
    "c": "#e8ecf4",  // 雷雲のたいこ
    "s": "#98a0b8",  // 雲の影
    "r": "#d04028",  // たいこの面
    "w": "#ffffff",  // 白目
    "b": "#e87820",  // くちばし・あし
    "z": "#fff79a"   // 稲妻
  },
  front: [
    "..............ooo...............",
    ".............occco..............",
    "......ooo....ocrco....ooo.......",
    ".....occco...occco...occco......",
    ".....ocrco....ooo....ocrco......",
    ".....occco.o........ooccco......",
    "......ooo.oyo......oyoooo.......",
    "..ooo.....oyyyyyyyyyyo.....ooo..",
    ".occco....olyyyyyyyydo....occco.",
    ".ocrco....olowyyyyowyo....ocrco.",
    ".occco....olowyyyyowyo....occco.",
    "..ooo.....oyyobbbboyyo.....ooo..",
    "..........oyyyobboyyyo..........",
    "........ooyyyyyyyyyyyyoo........",
    ".oo...oyyyyyyyyyyyyyyyyyyo...oo.",
    "olyyyyyyylyyyyyyyyyyyylyyyyyyydo",
    "ozyyyyyyyyyyyyllyyyyyyyyyyyyyyzo",
    ".oyyyyyodyyyyyyyyyyyyyydoyyyyyo.",
    "..oyyyo.oyyyyyyyyyyyyyyo.oyyyo..",
    "...oyo..oyyyyyyyyyyyyyyo..oyo...",
    "....o...olyyyyyyyyyyyydo...o....",
    "...z....oyyyyyyyyyyyyddo....z...",
    "..zz....oyydyyyyyyydyddo....zz..",
    "........oyydyyyyyyydyddo........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyoyyyyoyydo..........",
    "..........oyooyyooyo............",
    "..........oyyo..oyyo............",
    ".........obbbo..obbbo...........",
    "........obbbbo..obbbbo..........",
    "........oooooo..oooooo..........",
    "................................"
  ],
  back: [
    "..............ooo...............",
    ".............occco..............",
    "......ooo....ocrco....ooo.......",
    ".....occco...occco...occco......",
    ".....ocrco....ooo....ocrco......",
    ".....occco.o........ooccco......",
    "......ooo.oyo......oyoooo.......",
    "..ooo.....oyyyyyyyyyyo.....ooo..",
    ".occco....olyyyyyyyydo....occco.",
    ".ocrco....olyyyyyyyydo....ocrco.",
    ".occco....olyyyyyyyydo....occco.",
    "..ooo.....oyyyyyyyyddo.....ooo..",
    "..........oyyyyyyyyddo..........",
    "........ooyyyyyyyyyyyyoo........",
    ".oo...oyyyyyyyyyyyyyyyyyyo...oo.",
    "olyyyyyyylyyyyyyyyyyyylyyyyyyydo",
    "ozyyyyyyyyyyyyooyyyyyyyyyyyyyyzo",
    ".oyyyyyodyyyyyoddoyyyyydoyyyyyo.",
    "..oyyyo.oyyyyyoddoyyyyyo.oyyyo..",
    "...oyo..oyyyyyoddoyyyyyo..oyo...",
    "....o...olyyyyoddoyyyydo...o....",
    "...z....oyyyyyoddoyyyddo....z...",
    "..zz....oyydyyoddoydyddo....zz..",
    "........oyydyyooooydyddo........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyoyyyyoyydo..........",
    "..........oyooyyooyo............",
    "..........oyyo..oyyo............",
    ".........obbbo..obbbo...........",
    "........obbbbo..obbbbo..........",
    "........oooooo..oooooo..........",
    "................................"
  ]
});

// ===== m053.js =====
// No.053 ビリウナ — ちいさな電気ウナギ。ニョロニョロ（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 53,
  id: "biriuna",
  name: "ビリウナ",
  category: "でんきうおモンスター",
  desc: "ぬまの あさせを ニョロニョロ およぐ。しっぽの さきから よわい でんきを だして なかまを よぶ。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 40, atk: 52, def: 30, spd: 75 },
  catchRate: 230,
  evolvesTo: { id: "den_unagin", level: 16 },
  moves: [
    { name: "ビリビリしっぽ", type: "electric", power: 40, acc: 100, effect: "none" },
    { name: "かみつき",       type: "normal",   power: 40, acc: 100, effect: "none" },
    { name: "ぬめぬめ",       type: "normal",   power: 0,  acc: 100, effect: "spd_up" },
    { name: "ほうでん",       type: "electric", power: 55, acc: 90,  effect: "paralyze" }
  ],
  themeColor: "#d8e028",
  palette: {
    "o": "#262a06",  // アウトライン
    "g": "#d8e028",  // メインの黄緑
    "d": "#a0aa10",  // 影
    "l": "#f0f878",  // ハイライト
    "c": "#f8f4c8",  // おなか
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "......e..............e..........",
    ".....ee....oooooo......ee.......",
    "..........oggggggo..............",
    ".........olggggggggo............",
    "........olgowgggowggdo..........",
    "........olgowgggowggdo..........",
    "........ogggggggggggdo..........",
    "........oggoccccoggddo..........",
    ".........oggccccggddo...........",
    "..........oggccccggdo...........",
    "...........ogccccgdo............",
    "............ogccccgdo...........",
    ".............ogccccgdo..........",
    ".............ogccccgdo.....e....",
    "............ogccccgdo...oo.e....",
    "...........ogccccgdo...ogdo.....",
    "..........ogccccgdo...ogdo......",
    "..........ogccccgdo..ogdo.......",
    ".........ogccccgdo...ogdo.......",
    "........ooggggggggggggggoo......",
    ".......oggggggggggggggggggdo....",
    ".......ogdgggggggggggggggddo....",
    "........ogggggggggggggggddo.....",
    ".........ooooooooooooooo........",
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
    "......e..............e..........",
    ".....ee....oooooo......ee.......",
    "..........oggggggo..............",
    ".........olggggggggo............",
    "........olggggggggggdo..........",
    "........olggggggggggdo..........",
    "........oggggggggggddo..........",
    "........oggggggggggddo..........",
    ".........oggggggggddo...........",
    "..........oggggggggdo...........",
    "...........ogggggddo............",
    "............ogggggddo...........",
    ".............ogggggddo..........",
    ".............ogggggddo.....e....",
    "............ogggggddo...oo.e....",
    "...........ogggggddo...ogdo.....",
    "..........ogggggddo...ogdo......",
    "..........ogggggddo..ogdo.......",
    ".........ogggggddo...ogdo.......",
    "........ooggggggggggggggoo......",
    ".......oggggggggggggggggggdo....",
    ".......ogdgggggggggggggggddo....",
    "........ogggggggggggggggddo.....",
    ".........ooooooooooooooo........",
    "................................"
  ]
});

// ===== m054.js =====
// No.054 デンウナギン — 高圧電流の大ウナギ。体に電圧メーター模様（でんき/みず・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 54,
  id: "den_unagin",
  name: "デンウナギン",
  category: "こうあつモンスター",
  desc: "おこると むなもとの メーターが ふりきれて ものすごい いなずまが ほとばしる。ぬまの ぬしと よばれる。",
  stage: 2,
  types: ["electric", "water"],
  stats: { hp: 60, atk: 75, def: 45, spd: 95 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ハイボルテール", type: "electric", power: 60, acc: 100, effect: "none" },
    { name: "うずしおまき",   type: "water",    power: 55, acc: 95,  effect: "spd_down" },
    { name: "じゅうでん",     type: "electric", power: 0,  acc: 100, effect: "atk_up" },
    { name: "メガボルト",     type: "electric", power: 80, acc: 80,  effect: "paralyze" }
  ],
  themeColor: "#d4dc24",
  palette: {
    "o": "#2a2e06",  // アウトライン
    "g": "#d4dc24",  // メインの黄緑
    "d": "#9aa410",  // 影
    "l": "#f4fc7c",  // ハイライト
    "c": "#f8f4c8",  // おなか
    "w": "#ffffff",  // 白目・キバ
    "b": "#48a0e0",  // みずのヒレ
    "e": "#7ae8ff",  // スパーク
    "r": "#e84040"   // メーターのはり
  },
  front: [
    "................................",
    "......e.................e.......",
    ".....ee................ee.......",
    "..........ooooooo...............",
    "........olggggggggo.............",
    ".......olggggggggggo............",
    "......olgoogggooggggo...........",
    "......oggowgggowgggdo...........",
    "......oggowgggowgggdo...........",
    "......oggggggggggggdo...........",
    "......ogoooooooooggdo...........",
    "........ocwccccwcdo.............",
    ".........ogccccccgdo............",
    ".........ogccccccgdo............",
    ".........ogcoooccgdo....e.......",
    ".........ogoccrocgdo...obbo.....",
    ".........ogocrcocgdo..obbbbo....",
    ".........ogcoooccgdo..obbgo.....",
    ".........ogccccccgdo...oggo.....",
    "........ogccccccgdo....oggdo....",
    ".......ogccccccgdo.....oggdo....",
    "......ogccccgddo......oggdo.....",
    ".....oggccggddo.......oggdo.....",
    "....oggggggddo.......oggddo.....",
    "....oggggggggoooooooooggggoo....",
    "...olggggggggggggggggggggggddo..",
    "...olggggggggggggggggggggggddo..",
    "...ogggggggggggggggggggggggddo..",
    "...ogdddddddddddddddddddddddo...",
    "....oooooooooooooooooooooooo....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "......e.................e.......",
    ".....ee................ee.......",
    "..........ooooooo...............",
    "........olggggggggo.............",
    ".......olggggggggggo............",
    "......olggggggggggddo...........",
    "......olggggggggggddo...........",
    "......olggggggggggddo...........",
    "......ogggggggggggddo...........",
    "......ogggggggggggddo...........",
    "........ogggggggddo.............",
    ".........ogggbbggddo............",
    ".........ogggbbggddo............",
    ".........ogggbbggddo....e.......",
    ".........ogggbbggddo...obbo.....",
    ".........ogggbbggddo..obbbbo....",
    ".........ogggbbggddo..obbgo.....",
    ".........ogggbbggddo...oggo.....",
    "........ogggbbggddo....oggdo....",
    ".......ogggbbggddo.....oggdo....",
    "......oggbbggddo......oggdo.....",
    ".....oggbbggddo.......oggdo.....",
    "....oggggggddo.......oggddo.....",
    "....oggggggggoooooooooggggoo....",
    "...olggggggggggggggggggggggddo..",
    "...olggggggggggggggggggggggddo..",
    "...ogggggggggggggggggggggggddo..",
    "...ogdddddddddddddddddddddddo...",
    "....oooooooooooooooooooooooo....",
    "................................",
    "................................"
  ]
});

// ===== m055.js =====
// No.055 モコビリ — 静電気をためたモコモコひつじ（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 55,
  id: "mokobiri",
  name: "モコビリ",
  category: "せいでんきモンスター",
  desc: "ウールに せいでんきが たっぷり たまっている。なでようと すると パチッと はぜるので きを つけよう。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 60, atk: 40, def: 55, spd: 35 },
  catchRate: 220,
  evolvesTo: { id: "goromokon", level: 17 },
  moves: [
    { name: "せいでんき",       type: "electric", power: 40, acc: 100, effect: "paralyze" },
    { name: "もこもこタックル", type: "normal",   power: 45, acc: 95,  effect: "none" },
    { name: "もこガード",       type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "パチパチウール",   type: "electric", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#f0cc40",
  palette: {
    "o": "#3a2c08",  // アウトライン
    "y": "#f0cc40",  // ウールの黄
    "d": "#c89c20",  // ウールの影
    "h": "#fcf0a8",  // ハイライト
    "c": "#f8e8c8",  // かお
    "k": "#8a5a28",  // みみ・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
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
    "....e......................e....",
    "............oooo................",
    ".........oooyhhyooo.............",
    ".......ohhyyyyyyyyydo...e.......",
    "......ohyyyyyyyyyyyydo..........",
    ".....ohyyyyyyyyyyyyyydo.........",
    "...ooohyyooooooooooyydooo.......",
    "..okkohyyoccccccccoyydokko......",
    "...ooohyyocowccowcoyydooo.......",
    ".....ohyyocowccowcoyydo.........",
    "..e..ohyyoppcoocppoyydo.........",
    ".....ohyyooooooooooyydo.........",
    ".....ohyyyyyyyyyyyyyydo.oo......",
    ".....ohyyyyyyyyyyyydddooyo......",
    "......oyyyyyyyyyyyyddo..oo......",
    ".......oyyyyyyyyyyddo...........",
    "........oooooooooooo............",
    "..........okko..okko............",
    "..........okko..okko............",
    "..........oooo..oooo............",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "....e......................e....",
    "............oooo................",
    ".........oooyhhyooo.............",
    ".......ohhyyyyyyyyydo...e.......",
    "......ohyyyyyyyyyyyydo..........",
    ".....ohyyyyyyyyyyyyyydo.........",
    "...ooohyyyyyyyyyyyyyydooo.......",
    "..okkohyyyyyyyyyyyyyydokko......",
    "...ooohyyyyyyyyyyyyyydooo.......",
    ".....ohyyyyyyyyyyyyyydo.........",
    "..e..ohyyyyyyyyyyyyyydo.........",
    ".....ohyyyyyyooooyyyydo.........",
    ".....ohyyyyyohhyoyyyydo.........",
    ".....ohyyyyyyoooyyydddo.........",
    "......oyyyyyyyyyyyyddo..........",
    ".......oyyyyyyyyyyddo...........",
    "........oooooooooooo............",
    "..........okko..okko............",
    "..........okko..okko............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m056.js =====
// No.056 ゴロモコン — 雷雲のような巨大ウールのひつじ。角が避雷針（でんき・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 56,
  id: "goromokon",
  name: "ゴロモコン",
  category: "らいうんモンスター",
  desc: "ライウンの ような ウールが まいばん ふくらむ。ツノは ひらいしんに なっていて かみなりを ぜんぶ すいこむ。",
  stage: 2,
  types: ["electric"],
  stats: { hp: 90, atk: 65, def: 85, spd: 40 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "らいうんウール",   type: "electric", power: 65, acc: 95,  effect: "none" },
    { name: "ひらいしんツノ",   type: "electric", power: 70, acc: 90,  effect: "paralyze" },
    { name: "もこもこかべ",     type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "のしのしアタック", type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#e8be32",
  palette: {
    "o": "#322606",  // アウトライン
    "y": "#e8be32",  // ウールの黄
    "d": "#b88e14",  // ウールの影
    "h": "#f8e88c",  // ハイライト
    "c": "#f0e0bc",  // かお
    "k": "#7a5022",  // みみ・あし
    "s": "#c8ccd4",  // ひらいしんのツノ
    "m": "#8e939c",  // ツノの影
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "........e...............e.......",
    ".........oo..........oo.........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "......ooossoooooooooossooo......",
    ".....ohyyooyyyyyyyyyyooyydo.....",
    "....ohhyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyooooooooooyyyyddo....",
    "..ooohyyyyyocooccoocoyyyyddooo..",
    ".okkohyyyyyocowccowcoyyyyddokko.",
    "..ooohyyyyyocowccowcoyyyyddooo..",
    "....ohyyyyyocccoocccoyyyyddo....",
    "....ohyyyyyoccoccoccoyyyyddo....",
    "....ohyyyyyooooooooooyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyddddo....",
    ".....oyyyyyyyyyyyyyyyyddddo.....",
    "......oyyyyyyyyyyyyyyddddo......",
    ".......oyyyyyyyyyyyyddddo.......",
    "........oooooooooooooooo........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........oooo......oooo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "........e...............e.......",
    ".........oo..........oo.........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "........osmo........osmo........",
    "......ooossoooooooooossooo......",
    ".....ohyyooyyyyyyyyyyooyydo.....",
    "....ohhyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "..ooohyyyyyyyyyyyyyyyyyyyddooo..",
    ".okkohyyyyyyyyyyyyyyyyyyyddokko.",
    "..ooohyyyyyyyyyyyyyyyyyyyddooo..",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyyyyyyyyyyyddo....",
    "....ohyyyyyyyyyoooyyyyyyyddo....",
    "....ohyyyyyyyyohhyoyyyyyyddo....",
    "....ohyyyyyyyyohyyoyyyddddo.....",
    ".....oyyyyyyyyyoooyyyyddddo.....",
    "......oyyyyyyyyyyyyyyddddo......",
    ".......oyyyyyyyyyyyyddddo.......",
    "........oooooooooooooooo........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........okko......okko.........",
    ".........oooo......oooo.........",
    "................................",
    "................................"
  ]
});

// ===== m057.js =====
// No.057 カラクリコ — ゼンマイ仕掛けの小さなからくり人形（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 57,
  id: "karakuriko",
  name: "カラクリコ",
  category: "ゼンマイモンスター",
  desc: "むかしの しょくにんが つくった からくり にんぎょう。せなかの ゼンマイを まくと うれしそうに おどりだす。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 45, atk: 50, def: 60, spd: 40 },
  catchRate: 200,
  evolvesTo: { id: "karakuroido", level: 18 },
  moves: [
    { name: "ゼンマイパンチ", type: "normal",   power: 45, acc: 100, effect: "none" },
    { name: "スパークねじ",   type: "electric", power: 40, acc: 100, effect: "paralyze" },
    { name: "ねじまき",       type: "normal",   power: 0,  acc: 100, effect: "atk_up" },
    { name: "ほうでんギア",   type: "electric", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#cc8028",
  palette: {
    "o": "#2e1c08",  // アウトライン
    "b": "#cc8028",  // どうの からだ
    "d": "#95551c",  // からだの影
    "h": "#ecb060",  // ハイライト
    "f": "#f8dcb0",  // かお
    "k": "#54381a",  // かみ
    "s": "#c8ccd4",  // ゼンマイのぎん
    "m": "#8e939c",  // ぎんの影
    "p": "#f08090",  // ほっぺ・おび
    "w": "#ffffff",  // 白目
    "e": "#66e0ff"   // スパーク
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...................e............",
    "................................",
    "............oo..oo..............",
    "............osssso..............",
    ".............osso...............",
    ".............ommo...............",
    "..........oooooooooo............",
    ".........okkkkkkkkkko...........",
    "........okkkkkkkkkkkko..........",
    "........okkfkffkffkfko..........",
    "....e...okffowffowffko..........",
    "........okffowffowffko..........",
    "........okppffooffppko..........",
    "........okffffffffffko..........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........ohbbbbbbbbdo...........",
    "......obohbbboooobbbdobo........",
    "......obohbbosoomobbdobo....e...",
    "......ooohbbosoomobbdooo........",
    "........ohbbboooobbbdo..........",
    "........oppppppppppppo..........",
    ".......ohbbbbbbbbbbbbdo.........",
    ".......oooooooooooooooo.........",
    "..........oddo..oddo............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...................e............",
    "................................",
    "............oo..oo..............",
    "............osssso..............",
    ".............osso...............",
    ".............ommo...............",
    "..........oooooooooo............",
    ".........okkkkkkkkkko...........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "....e...okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    "........okkkkkkkkkkkko..........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........ohbbbbbbbbdo...........",
    "......obohbboooooobbdobo........",
    "......obohbbomssmobbdobo....e...",
    "......ooohbbomssmobbdooo........",
    "........ohbboooooobbdo..........",
    "........oppppoppoppppo..........",
    ".......ohbbbbbbbbbbbbdo.........",
    ".......oooooooooooooooo.........",
    "..........oddo..oddo............",
    "..........oooo..oooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m058.js =====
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

// ===== m059.js =====
// No.059 プラズマル — プラズマの球体生命。常にバチバチはぜている（でんき・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 59,
  id: "purazumaru",
  name: "プラズマル",
  category: "プラズマモンスター",
  desc: "プラズマの かたまりに こころが やどった すがた。きげんが いいと バチバチ はぜて よぞらを てらす。",
  stage: 0,
  types: ["electric"],
  stats: { hp: 55, atk: 90, def: 40, spd: 105 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "プラズマボール", type: "electric", power: 70, acc: 90,  effect: "paralyze" },
    { name: "ひばなはじき",   type: "electric", power: 45, acc: 100, effect: "none" },
    { name: "かそく",         type: "normal",   power: 0,  acc: 100, effect: "spd_up" },
    { name: "ピカフラッシュ", type: "normal",   power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#b04ce8",
  palette: {
    "o": "#251040",  // アウトライン
    "m": "#b04ce8",  // メインの紫
    "d": "#7a2cb0",  // 影の紫
    "l": "#d89aff",  // あかるい紫
    "c": "#f3e3ff",  // コアのひかり
    "y": "#ffe854",  // いなずま
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......y...............y........",
    "........y......y........y.......",
    ".......y........y...............",
    "............oooooooo............",
    "..........ollmmmmmmmdo..........",
    ".........ollmmmmmmmmmdo.........",
    ".........olmmmmmmmmmmdo.........",
    "........olmmmmmmmmmmmddo........",
    "........olmowmmmmowmmddo..y.....",
    ".....y..olmowmmmmowmmddo.y......",
    "......y.olmmmmmmmmmmmddo..y.....",
    ".....y..olmmoooooooomddo........",
    "........olmmomomomommddo........",
    "........olmmmmmmmmmmmddo........",
    "........olmmmmmmmmmmmddo........",
    "........ommmmmmmmmmddddo........",
    ".........ommmmmmmmmdddo.........",
    ".........ommmmmmmmddddo.........",
    "..........ommmmmmddddo..........",
    "........y...oooooooo............",
    ".........y............y.........",
    "........y..............y........",
    ".........y............y.........",
    "........y..............y........",
    ".........y.....yy.....y.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......y...............y........",
    "........y......y........y.......",
    ".......y........y...............",
    "............oooooooo............",
    "..........ollmmmmmmmdo..........",
    ".........ollmmmmmmmmmdo.........",
    ".........olmmmmmmmmmmdo.........",
    "........olmmmmmmmmmmmddo........",
    "........olmmmmmmmmmmmddo..y.....",
    ".....y..olmmmcccmmmmmddo.y......",
    "......y.olmmcmmmcmmmmddo..y.....",
    ".....y..olmmmcccmmmmmddo........",
    "........olmmmmmmmmmmmddo........",
    "........olmmmmmmmmmmmddo........",
    "........olmmmmmmmmmmmddo........",
    "........ommmmmmmmmmddddo........",
    ".........ommmmmmmmmdddo.........",
    ".........ommmmmmmmddddo.........",
    "..........ommmmmmddddo..........",
    "........y...oooooooo............",
    ".........y............y.........",
    "........y..............y........",
    ".........y............y.........",
    "........y..............y........",
    ".........y.....yy.....y.........",
    "................................",
    "................................"
  ]
});

// ===== m060.js =====
// No.060 イシガメコ — 岩の甲羅の子ガメ（いわ・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 60,
  id: "ishigameko",
  name: "イシガメコ",
  category: "いしがめモンスター",
  desc: "いわの こうらは うまれたときから せおっている。おもくて あるくのは ゆっくりだが ちからもち。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 58, atk: 42, def: 78, spd: 27 },
  catchRate: 210,
  evolvesTo: { id: "gansekigame", level: 16 },
  moves: [
    { name: "いわゴロン",   type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "こうらこもり", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "ずしんずつき", type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "ガンセキプレス", type: "rock", power: 65, acc: 85,  effect: "none" }
  ],
  themeColor: "#b4763c",
  palette: {
    "o": "#3a2414",  // アウトライン（暗い土色）
    "r": "#b4763c",  // 岩甲羅メイン
    "s": "#7d4e22",  // 岩の影・ひび
    "l": "#d9a866",  // 岩ハイライト
    "k": "#e6c887",  // 肌（たん色）
    "d": "#b29050",  // 肌の影
    "w": "#ffffff"   // 白目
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
    ".............oooooo.............",
    "............okkkkkko............",
    "...........olkkkkkkko...........",
    "...........okwwkkwwko...........",
    "...........okowkkowko...........",
    "...........okkkookkdo...........",
    "............okkkkddo............",
    ".........oooooooooooooo.........",
    ".......ollllrrrrrrrrrrsso.......",
    "......olllrrrrrsrrrrrrssso......",
    "......ollrrrrrsrrrrsrrssso......",
    ".....olrrrrsrrrrrrsrrrrssso.....",
    ".....orrrsrrrrrsrrrrrsrssso.....",
    ".....orrrrrsrrrrrrsrrrsssso.....",
    ".....osssssssssssssssssssso.....",
    "......oooooooooooooooooooo......",
    "........okdo........okdo........",
    "........okdo........okdo........",
    "........okdo........okdo........",
    "........okdo........okdo........",
    "........oooo........oooo........",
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
    ".............oooooo.............",
    "............okkkkkko............",
    "...........olkkkkkkdo...........",
    "...........okkkkkkkdo...........",
    "...........okkkkkkkdo...........",
    "...........okkkkkkkdo...........",
    "............okkkkddo............",
    ".........oooooooooooooo.........",
    ".......ollllrrrrrrrrrrsso.......",
    "......olllrrrrsrrrrrrsssso......",
    "......ollrrrrrsrrrsrrsssso......",
    ".....olrrrsrrrrrrsrrrrsssso.....",
    ".....orrrrsrrrrrsrrrsrrssso.....",
    ".....orrsrrrrrrsrrrrrssssso.....",
    ".....osssssssssssssssssssso.....",
    "......oooooooooooooooooooo......",
    "........okdo..okko..okdo........",
    "........okdo..okko..okdo........",
    "........okdo...oo...okdo........",
    "........okdo........okdo........",
    "........oooo........oooo........",
    "................................",
    "................................"
  ]
});

// ===== m061.js =====
// No.061 ガンセキガメ — ゴツゴツの岩甲羅ガメ、苔が生え始める（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 61,
  id: "gansekigame",
  name: "ガンセキガメ",
  category: "がんせきモンスター",
  desc: "こうらが ごつごつの いわに そだち コケも はえはじめた。やまみちで じっとしていると いわと みわけが つかない。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 74, atk: 56, def: 96, spd: 32 },
  catchRate: 120,
  evolvesTo: { id: "daiganzan", level: 34 },
  moves: [
    { name: "いわゴロン",     type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "こうらかため",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "ずしんふみ",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "ガンセキアタック", type: "rock", power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#b4763c",
  palette: {
    "o": "#3a2414",  // アウトライン（暗い土色）
    "r": "#b4763c",  // 岩甲羅メイン
    "s": "#7d4e22",  // 岩の影・ひび
    "l": "#d9a866",  // 岩ハイライト
    "k": "#e6c887",  // 肌（たん色）
    "d": "#b29050",  // 肌の影
    "g": "#6f9c3d",  // 苔のみどり
    "w": "#ffffff"   // 白目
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
    "..............oo...oo...........",
    "............ooooooooooooooo.....",
    "...........olgllgrrllrrrrsso....",
    "..........olgggrrrrrsrrrrrsso...",
    "..........ollgrrrrsrrrrrrssso...",
    "....oooooooolrrrrrsrrrrrsrssso..",
    "...okkkkkkoorrrsrrrrrrsrrrrsso..",
    "..okkwwkkkoorrrrsrrrrsrrrrssso..",
    "..okkowkkkoorrsrrrrrrrsrrrssso..",
    "..okkkkkddoorrrrrsrrrsrrrsssso..",
    "...okkkkddoorsrrrrsrrrrrsrssso..",
    "......okdoorrsrrrrsrrrrssrsso...",
    ".......okdosssssssssssssssssso..",
    ".......okdooooooooooooooooooo...",
    ".......okkkdo........okkkdooko..",
    ".......okkkdo........okkkdooko..",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......okkkdo........okkkdo.....",
    ".......oooooo........oooooo.....",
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
    ".............oooooo.............",
    "............okkkkkko............",
    "............okkkkddo............",
    ".........oo.okkkkddo.oo.........",
    ".........oooooooooooooo.........",
    ".......ollggllrrrrrrrrsso.......",
    "......ollgggrrrrrsrrrrssso......",
    "......olggrrrrsrrrrrrsssso......",
    ".....olrrrrrsrrrrrrsrrsssso.....",
    ".....orrrsrrrrrsrrrrrssrsso.....",
    ".....orrrrsrrrrrrsrrrrsssso.....",
    ".....orrsrrrrsrrrrrsrrsssso.....",
    ".....orrrrrsrrrsrrrrrssssso.....",
    ".....orsrrrrrsrrrsrrrssrsso.....",
    ".....ossssssssssssssssssssso....",
    "......oooooooooooooooooooo......",
    ".......okkkdo.okko.okkkdo.......",
    ".......okkkdo.okko.okkkdo.......",
    ".......okkkdo..oo..okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......okkkdo......okkkdo.......",
    ".......oooooo......oooooo.......",
    "................................",
    "................................"
  ]
});

// ===== m062.js =====
// No.062 ダイガンザン — 背中が山になった超巨大ガメ、頂に木（いわ・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 62,
  id: "daiganzan",
  name: "ダイガンザン",
  category: "やまがめモンスター",
  desc: "せなかの やまには きが はえ いきものが すんでいる。あるきだすと じめんが ゆれて とおくまで ひびく。",
  stage: 3,
  types: ["rock"],
  stats: { hp: 100, atk: 70, def: 125, spd: 35 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "やまおろし",     type: "rock",   power: 75, acc: 90,  effect: "none" },
    { name: "がんばんガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "じひびき",       type: "normal", power: 60, acc: 100, effect: "spd_down" },
    { name: "やまなだれ",     type: "rock",   power: 90, acc: 75,  effect: "none" }
  ],
  themeColor: "#b4763c",
  palette: {
    "o": "#3a2414",  // アウトライン（暗い土色）
    "r": "#b4763c",  // 岩山メイン
    "s": "#7d4e22",  // 岩の影・ひび
    "l": "#d9a866",  // 岩ハイライト
    "k": "#e6c887",  // 肌（たん色）
    "d": "#b29050",  // 肌の影
    "g": "#6f9c3d",  // 木と苔のみどり
    "e": "#436b22",  // 木の影みどり
    "w": "#ffffff"   // 白目
  },
  front: [
    "..................oooo..........",
    ".................oggggeo........",
    "................oglggggeo.......",
    "................ogggggeeo.......",
    ".................ogeegeo........",
    "..................oooo..........",
    "...................oso..........",
    "...................oso..........",
    ".................olrro..........",
    "................olrrsro.........",
    "...............olrrsrrso........",
    "..............olrrsrrrsso.......",
    "..oooooo.....olgrrsrrrrsso......",
    ".okookkko...olgrrrsrrrrssso.....",
    "okkwwkkkdo.orrrsrrrsrrrrssso....",
    "okkowkkkdoorrsrrrrsrrrsrrssso...",
    "okkkkkkkdoorrrsrrrsrrrrsrsssso..",
    "okoookkddoorsrrrrsrrrrsrrssssso.",
    ".okkkkdddoorrrsrrsrrrsrrsssssso.",
    "...okkdoolrrsrrrsrrrrsrrsssrsso.",
    "....okdoosssssssssssssssssssso..",
    "....okdooooooooooooooooooooooo..",
    ".....okkkkdo.........okkkkdooko.",
    ".....okkkkdo.........okkkkdooko.",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....okkkkdo.........okkkkdo....",
    ".....oksksdo.........oksksdo....",
    ".....ooooooo.........ooooooo....",
    "................................",
    "................................"
  ],
  back: [
    "..............oooo..............",
    ".............oggggeo............",
    "............oglggggeo...........",
    "............ogggggeeo...........",
    ".............ogeegeo............",
    "..............oooo..............",
    "...............oso..............",
    "...............oso..............",
    ".............olrrso.............",
    "............olrrsrso............",
    "...........olrrsrrsso...........",
    "..........olrrrsrrrsso..........",
    ".........olgrrsrrrsrsso.........",
    "........olgrrrsrrrsrrsso........",
    ".......olrrsrrrsrrrrssrso.......",
    "......orrrsrrsrrrsrrrsssso......",
    ".....orrsrrrrsrrrsrrsrsssso.....",
    "....orrrsrrsrrrrsrrrsrrsssso....",
    "...orsrrrrsrrrsrrrrsrrssssrso...",
    "..olrrsrrrsrrrrsrrrsrrsssrssso..",
    "..osssssssssssssssssssssssssso..",
    "..oooooooooooooooooooooooooooo..",
    "....okkkkdo...okko...okkkkdo....",
    "....okkkkdo...okko...okkkkdo....",
    "....okkkkdo....oo....okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....okkkkdo..........okkkkdo....",
    "....ooooooo..........ooooooo....",
    "................................",
    "................................"
  ]
});

// ===== m063.js =====
// No.063 コロイシ — 転がる丸い小石に目と手足（いわ・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 63,
  id: "koroishi",
  name: "コロイシ",
  category: "こいしモンスター",
  desc: "まるい こいしに めと てあしが はえた すがた。さかみちを みつけると うれしそうに ころがって あそぶ。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 45, atk: 38, def: 70, spd: 47 },
  catchRate: 220,
  evolvesTo: { id: "gorogoremu", level: 16 },
  moves: [
    { name: "ころころアタック", type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "こいしなげ",       type: "rock",   power: 35, acc: 100, effect: "none" },
    { name: "まんまるガード",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "フルスピン",       type: "rock",   power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#a09288",
  palette: {
    "o": "#2e2326",  // アウトライン（暗灰）
    "r": "#a09288",  // 小石メイン（灰）
    "s": "#6e6058",  // 影の灰
    "l": "#c8bcb2",  // ハイライト
    "p": "#e8a0a0",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollllrrrrrso..........",
    ".........olllrrrrrrrsso.........",
    "........ollrrrrrrrrrrsso........",
    "........olrwwrrrrwwrrsso........",
    "........olrowrrrrowrrsso........",
    "........olrrrrrrrrrrrsso........",
    "....orroorprrrrrrrrprssoorro....",
    "....ooooorrrrrooorrrrssooooo....",
    "........orrrrrrrrrrrssso........",
    ".........osrrrsrrrrssso.........",
    "..........osssssssssso..........",
    "...........oooooooooo...........",
    "............oro..oro............",
    "............oso..oso............",
    "............ooo..ooo............",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollllrrrrrso..........",
    ".........olllrrrrrrrsso.........",
    "........ollrrrrrrrrrrsso........",
    "........olrrrsrrrrrrrsso........",
    "........olrrrrsrrrrrrsso........",
    "........olrrrrrsrrrrrsso........",
    "....orroorrrrrsrrrrrrssoorro....",
    "....ooooorrrrrrsrrrrsssooooo....",
    "........orrrrrrrsrrrrsso........",
    ".........osrrrrrrsrrsso.........",
    "..........osssssssssso..........",
    "...........oooooooooo...........",
    "............oso..oso............",
    "............oso..oso............",
    "............ooo..ooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m064.js =====
// No.064 ゴロゴレム — 岩が組み合わさった人型ゴーレム（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 64,
  id: "gorogoremu",
  name: "ゴロゴレム",
  category: "ゴーレムモンスター",
  desc: "いくつもの いわが くみあわさって うごく。たたかいで くずれても じぶんで くみなおして ふっかつする。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 70, atk: 78, def: 90, spd: 32 },
  catchRate: 110,
  evolvesTo: { id: "kyosekioo", level: 33 },
  moves: [
    { name: "がんせきパンチ",   type: "rock",   power: 60, acc: 95,  effect: "none" },
    { name: "ストーンころがし", type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "くみなおし",       type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "じならし",         type: "normal", power: 45, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#a09288",
  palette: {
    "o": "#2e2326",  // アウトライン（暗灰）
    "r": "#a09288",  // 岩メイン（灰）
    "s": "#6e6058",  // 影の灰
    "l": "#c8bcb2",  // ハイライト
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    "...........ollrrrrrso...........",
    "...........olwwrrwwso...........",
    "...........olowrrowso...........",
    "...........olrrrrrrso...........",
    "...........olroooorso...........",
    "...........oooooooooo...........",
    "....ooooo.oooooooooooo.ooooo....",
    "...olllrroollrrrrrrssoolrrsso...",
    "..ollrrso.olrrrsrrrrso.olrrsso..",
    "..olrrrso.olrrrrrsrrso.orrrsso..",
    "..olrrsso.orrsrrrrsrso.orrssso..",
    "..ooooooo.orrrrsrrrrso.ooooooo..",
    ".olrrrso..olrsrrrrrrso..olrrsso.",
    ".olrrsso..orrrrrsrrsso..orrrsso.",
    ".orsrsso..osrrrrrrssso..orsrsso.",
    ".ooooooo..osssssssssso..ooooooo.",
    "..........oooooooooooo..........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    "...........ollrrrrrso...........",
    "...........olrrsrrrso...........",
    "...........olrrrsrrso...........",
    "...........olrsrrrrso...........",
    "...........olrrrrsrso...........",
    "...........oooooooooo...........",
    "....ooooo.oooooooooooo.ooooo....",
    "...olllrroollrrsrrrssoolrrsso...",
    "..ollrrso.olrrrsrrrrso.olrrsso..",
    "..olrrrso.olrrsrrrsrso.orrrsso..",
    "..olrrsso.orrrrsrrsrso.orrssso..",
    "..ooooooo.orrsrrrrsrso.ooooooo..",
    ".olrrrso..olrrrrsrrrso..olrrsso.",
    ".olrrsso..orrsrrrrssso..orrrsso.",
    ".orsrsso..osrrrrsrssso..orsrsso.",
    ".ooooooo..osssssssssso..ooooooo.",
    "..........oooooooooooo..........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    ".........orrrso..orrsso.........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ]
});

// ===== m065.js =====
// No.065 キョセキオー — 古代遺跡の巨石王、体に光る紋様（いわ・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 65,
  id: "kyosekioo",
  name: "キョセキオー",
  category: "きょせきモンスター",
  desc: "こだいいせきの おくで ねむっていた いわの おう。からだの もんしょうが ひかると おもい いわも うかぶという。",
  stage: 3,
  types: ["rock"],
  stats: { hp: 88, atk: 75, def: 130, spd: 32 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "キョセキプレス",   type: "rock",   power: 80, acc: 85,  effect: "none" },
    { name: "ルーンばくは",     type: "rock",   power: 60, acc: 100, effect: "none" },
    { name: "ひかるもんしょう", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ずしんずしん",     type: "normal", power: 55, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#a09288",
  palette: {
    "o": "#2e2326",  // アウトライン（暗灰）
    "r": "#a09288",  // 巨石メイン（灰）
    "s": "#6e6058",  // 影の灰
    "l": "#c8bcb2",  // ハイライト
    "y": "#ffa64d",  // 光る紋様（アンバー）
    "w": "#ffffff"   // 白目
  },
  front: [
    ".........oo....oo....oo.........",
    "........olro..olro..orso........",
    "........olrroolrroorrsso........",
    "........oooooooooooooooo........",
    ".......ollrrrrrrrrrrrrsso.......",
    ".......olrooorrrrrrooorso.......",
    ".......olrwwwrrrrrrwwwrso.......",
    ".......olrowwrrrrrrowwrso.......",
    ".......olrrrrrrrrrrrrrsso.......",
    ".......olrrsrrrrrrrrsrrso.......",
    ".......olrroooooooooorrso.......",
    ".......olsrrrrrrrrrrsssso.......",
    ".......oooooooooooooooooo.......",
    ".oooooo.ollrrrrrrrrrrsso.oooooo.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olyrso.olryrrryyrrryrso.orysso.",
    ".olrrso.olryrryyyyrryrso.olrsso.",
    ".olrrso.olryrryyyyrryrso.olrsso.",
    ".olrrso.olryrrryyrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".osrsso.olsyrrrrrrrrysso.osrsso.",
    ".oooooo.olssrrrrrrrrssso.oooooo.",
    "........osssssssssssssso........",
    "........oooooooooooooooo........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ],
  back: [
    ".........oo....oo....oo.........",
    "........olro..olro..orso........",
    "........olrroolrroorrsso........",
    "........oooooooooooooooo........",
    ".......ollrrrrrrrrrrrrsso.......",
    ".......olrrsrrrrrrrrsrrso.......",
    ".......olrrrsrrrrrrsrrsso.......",
    ".......olrsrrrrrrrrrrrsso.......",
    ".......olrrrrrrrrrrrrrsso.......",
    ".......olrrsrrrrrrrrsrrso.......",
    ".......olrrrrrsrrrrrrrsso.......",
    ".......olsrrrrrrrrrrsssso.......",
    ".......oooooooooooooooooo.......",
    ".oooooo.ollrrrrrrrrrrsso.oooooo.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olyrso.olryrrrrrrrryrso.orysso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryyyyyyyyyyrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".olrrso.olryrrrrrrrryrso.olrsso.",
    ".osrsso.olsyrrrrrrrrysso.osrsso.",
    ".oooooo.olssrrrrrrrrssso.oooooo.",
    "........osssssssssssssso........",
    "........oooooooooooooooo........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........olrrrso..orrrsso........",
    "........ooooooo..ooooooo........",
    "................................",
    "................................"
  ]
});

// ===== m066.js =====
// No.066 モグポ — 土まみれの子モグラ、大きな爪（いわ・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 66,
  id: "mogupo",
  name: "モグポ",
  category: "もぐらモンスター",
  desc: "つちまみれの こもぐら。おおきな つめで トンネルを ほって ミミズを さがす。ひるは まぶしくて めが あけられない。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 42, atk: 62, def: 40, spd: 48 },
  catchRate: 230,
  evolvesTo: { id: "dorimoguran", level: 15 },
  moves: [
    { name: "つめでほる",   type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "ガリガリづめ", type: "rock",   power: 50, acc: 95,  effect: "none" },
    { name: "どろとばし",   type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "とびかかり",   type: "normal", power: 35, acc: 100, effect: "none" }
  ],
  themeColor: "#9c6434",
  palette: {
    "o": "#33200e",  // アウトライン（暗茶）
    "b": "#9c6434",  // 毛皮メイン（茶）
    "s": "#6b3f1c",  // 毛皮の影・つちよごれ
    "l": "#c08c54",  // 毛皮ハイライト
    "c": "#e8d5a8",  // つめのクリーム
    "d": "#b5a070",  // つめの影
    "p": "#e87a90",  // ピンクのはな
    "w": "#ffffff"   // 白目・は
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
    "................................",
    "............oooooooo............",
    "..........olbbbbbbbbso..........",
    ".........olbbbbbbbbbsso.........",
    "........olbbbsbbbbbbssso........",
    "........olbwwbbbbwwbbsso........",
    "........olbowbppbowbbsso........",
    "........olbbbbppbbbbbsso........",
    "........olbbbbwwbbbbbsso........",
    "....occoobbbbbbbbbbbbssoocco....",
    "...occcoobbbbbbbbbbbsssooccco...",
    "...ococoobbbbbbbbbbbsssoococo...",
    "...occdoobbsbbbbbbsbsssoocddo...",
    "...oooooosbbbbbbbbbbsssoooooo...",
    ".........osbbbbbbbbssso.........",
    "..........osssssssssso..........",
    "...........oooooooooo...........",
    "............obo..obo............",
    "............ooo..ooo............",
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
    "................................",
    "............oooooooo............",
    "..........olbbbbbbbbso..........",
    ".........olbbbbbbbbbsso.........",
    "........olbbbbsbbbbbssso........",
    "........olbbbbbbbsbbbsso........",
    "........olbsbbbbbbbbbsso........",
    "........olbbbbbsbbbbssso........",
    "........olbbbbbbbbsbbsso........",
    "....occoobbbbbbsbbbbbssoocco....",
    "...occcoobbbsbbbbbbbsssooccco...",
    "...ococoobbbbbbbbsbbsssoococo...",
    "...occdoobbsbbbbbbbbsssoocddo...",
    "...oooooosbbbbbbbbbbsssoooooo...",
    ".........osbbbbbbbbssso.........",
    "..........osssssssssso..........",
    "...........oooooooooo...........",
    "............obo..obo............",
    "............ooo..ooo............",
    "................................",
    "................................"
  ]
});

// ===== m067.js =====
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

// ===== m068.js =====
// No.068 スナカゲ — 砂にもぐる小トカゲ、背に砂丘模様（いわ・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 68,
  id: "sunakage",
  name: "スナカゲ",
  category: "すなもぐりモンスター",
  desc: "さばくの すなに もぐって くらす。せなかの もようが すなの なみに みえて てきに みつからない。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 40, atk: 50, def: 38, spd: 70 },
  catchRate: 215,
  evolvesTo: { id: "sabakutokage", level: 17 },
  moves: [
    { name: "すなしぶき",     type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "すなまきあげ",   type: "rock",   power: 0,  acc: 100, effect: "spd_down" },
    { name: "しっぽスイング", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "かみつきラッシュ", type: "normal", power: 50, acc: 95, effect: "none" }
  ],
  themeColor: "#d4b35a",
  palette: {
    "o": "#3d2c10",  // アウトライン（暗い砂色）
    "a": "#d4b35a",  // 砂色メイン
    "s": "#a07f36",  // 影・すなきゅうもよう
    "l": "#ecd68a",  // ハイライト
    "c": "#f2e7c0",  // おなかのクリーム
    "w": "#ffffff"   // 白目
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
    "................................",
    ".....oooooo.....................",
    "....olaaaaso....................",
    "...olawwaaso....................",
    "...olaowaaso...............ooo..",
    "...oaaaaaaso..............olaso.",
    "...oaooaaasooooooooooooo.oaasso.",
    "....olaaaaaaaaaaaaaaaasooaasso..",
    "...olaasaaasaaasaaasaaasso......",
    "...olaaasaaasaaasaaasaasso......",
    "...oaaaaaaaaaaaaaaaaaaasso......",
    "...oaccccccccccccccccccso.......",
    "....occcccccccccccccccso........",
    ".....oooooooooooooooooo.........",
    ".......oao........oao...........",
    ".......oao........oao...........",
    "......olaao......olaao..........",
    "......ooooo......ooooo..........",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".....................oooooo.....",
    "....................olaaaaso....",
    "....................olaaaaaso...",
    "..ooo...............olaaaaaso...",
    ".oaaso..............oaaaaaaso...",
    "oaasso..oooooooooooooaaaaaaso...",
    "..olaasoolaaaaaaaaaaaaaaaaso....",
    "......olaasaaasaaasaaasaaasso...",
    "......olaaasaaasaaasaaasaasso...",
    "......oaaaaaaaaaaaaaaaaaaasso...",
    "......oaaaaaaaaaaaaaaaaaaaso....",
    ".......osaaaaaaaaaaaaaaasso.....",
    "........oooooooooooooooooo......",
    "..........oao........oao........",
    "..........oao........oao........",
    ".........olaao......oaaso.......",
    ".........ooooo......ooooo.......",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m069.js =====
// No.069 サバクトカゲ — 砂嵐を起こす大トカゲ、エリマキが扇（いわ・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 69,
  id: "sabakutokage",
  name: "サバクトカゲ",
  category: "さばくモンスター",
  desc: "おこると エリマキを おうぎのように ひろげて すなあらしを よぶ。あらしの なかでも めを あけて はしれる。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 62, atk: 80, def: 55, spd: 90 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "サバクのキバ",   type: "rock",   power: 65, acc: 95,  effect: "none" },
    { name: "すなのたつまき", type: "rock",   power: 70, acc: 85,  effect: "none" },
    { name: "おうぎのまい",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "しっぽたたき",   type: "normal", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#d4b35a",
  palette: {
    "o": "#3d2c10",  // アウトライン（暗い砂色）
    "a": "#d4b35a",  // 砂色メイン
    "s": "#a07f36",  // 影・すなもよう
    "l": "#ecd68a",  // ハイライト
    "c": "#f2e7c0",  // おなかのクリーム
    "f": "#c8862e",  // エリマキのおうぎ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............ooooooooo...........",
    ".........offfsffsffsfffo........",
    "........offfsffsffsfffffo.......",
    ".......offfsffsffsffsffffo......",
    ".......offsoooooooosffsffo......",
    ".......ofsolaaaaaasosffsfo......",
    ".......offolaooaaasoffsffo......",
    ".......ofsolawwaaasofsfffo......",
    ".......offolaowaaasoffffso......",
    ".......ofsoaaaaaaasofffsfo......",
    ".......offoaooaaaasoffffso......",
    ".......osfoaaaaaassofsffso......",
    ".......ooooaaaaaaasooooooo......",
    ".........olaaaaaaaaasso.........",
    "........olaaaaaaaaaasssoooooo...",
    ".......olaasaaasaaasassaaaasso..",
    "......olaaasaaasaaasaasaaaaasso.",
    "......oaccccccccccccassoossso...",
    ".......oaccccccccccccso.........",
    "........oooooooooooooo..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    "........olaaso...oaasso.........",
    "........oooooo...oooooo.........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............ooooooooo...........",
    ".........offfsffsffsfffo........",
    "........offfsffsffsfffffo.......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......offfsffsffsffsffffo......",
    ".......offsffsffsffsffsffo......",
    ".......osffsffsffsffsffsso......",
    ".......ooooaaaaaaasooooooo......",
    ".........olaaaaaaaaasso.........",
    "........olaaaaaaaaaasssoooooo...",
    ".......olaasaaasaaasassaaaasso..",
    "......olaaasaaasaaasaasaaaaasso.",
    "......oaaaaaaaaaaaaaassoossso...",
    ".......osaaaaaaaaaaasso.........",
    "........oooooooooooooo..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    ".........oaso.....oaso..........",
    "........olaaso...oaasso.........",
    "........oooooo...oooooo.........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m070.js =====
// No.070 カセキコ — 化石から蘇った小さな恐竜。おなかに渦巻き化石模様（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 70,
  id: "kasekiko",
  name: "カセキコ",
  category: "かせきモンスター",
  desc: "かせきから よみがえった ちいさな きょうりゅう。おなかの うずまき もようは かせきの なごり。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 52, atk: 50, def: 65, spd: 33 },
  catchRate: 200,
  evolvesTo: { id: "ganzauru", level: 16 },
  moves: [
    { name: "こいしなげ",   type: "rock",   power: 40, acc: 100, effect: "none" },
    { name: "ちびタックル", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "いわごもり",   type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "うずまきずつき", type: "rock", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#d8a048",
  palette: {
    "o": "#2c1c0c",  // アウトライン（暗茶）
    "a": "#d8a048",  // メインの琥珀色（テーマ色）
    "s": "#a07028",  // 影
    "l": "#f0d088",  // ハイライト
    "c": "#f0e0b8",  // おなかのクリーム
    "k": "#6c4418",  // 渦巻き化石模様
    "w": "#ffffff"   // 白目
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
    "..............o.o.o.............",
    ".............oooooo.............",
    "............ollllaao............",
    "...........olaaaaaaao...........",
    "...........oawwaawwao...........",
    "...........oaowaaowao...........",
    "..........oaaaaaaaaso...........",
    "..........oaaooaaaaso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    "...........oaaccccaso...........",
    "...........oacckkccso...........",
    "...........oackccccsooo.........",
    "...........oackckccsoao.........",
    "...........oacckkccsoao.........",
    "...........oaaccccasoso.........",
    "...........oaaaaaassoo..........",
    "...........oooooooooo...........",
    "............oao..oso............",
    "...........oaao..osso...........",
    "...........oooo..oooo...........",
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
    "..............o.o.o.............",
    ".............oooooo.............",
    "............ollllaao............",
    "...........olaaaaaaao...........",
    "...........olaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaasso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    "...........oaaaaaaaso...........",
    "...........oaaakkaaso...........",
    "...........oaakaaaasooo.........",
    "...........oaakakaasoao.........",
    "...........oaaakkaasoao.........",
    "...........oaaaaaaasoso.........",
    "...........oaaaaaassoo..........",
    "...........oooooooooo...........",
    "............oso..oso............",
    "...........osso..osso...........",
    "...........oooo..oooo...........",
    "................................"
  ]
});

// ===== m071.js =====
// No.071 ガンザウル — 岩の鎧をまとった恐竜。背中に骨板（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 71,
  id: "ganzauru",
  name: "ガンザウル",
  category: "いわよろいモンスター",
  desc: "いわの よろいを まとい てきの こうげきを はねかえす。せなかの ほねいたは つきの ひかりで そだつ。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 70, atk: 65, def: 85, spd: 40 },
  catchRate: 120,
  evolvesTo: { id: "kyoryuuga", level: 34 },
  moves: [
    { name: "がんせきパンチ", type: "rock",   power: 55, acc: 95,  effect: "none" },
    { name: "あばれずつき",   type: "normal", power: 60, acc: 90,  effect: "none" },
    { name: "ほねいたガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いわなだれ",     type: "rock",   power: 65, acc: 85,  effect: "none" }
  ],
  themeColor: "#d8a048",
  palette: {
    "o": "#2c1c0c",  // アウトライン（暗茶）
    "a": "#d8a048",  // メインの琥珀色（テーマ色）
    "s": "#a07028",  // 影
    "l": "#f0d088",  // ハイライト
    "b": "#ece0c0",  // 骨板・きば
    "g": "#9a8f78",  // 岩の鎧
    "d": "#6b6253",  // 岩の影
    "k": "#6c4418",  // ひび模様
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oo.oo..............",
    "............obboobbo............",
    "............oooooooo............",
    "...........ollllaaaao...........",
    "...........olaaaaaaao...........",
    "...........oaooaaooao...........",
    "...........oawwaawwao...........",
    "...........oaowaaowao...........",
    "..........oaaaaaaaaso...........",
    "..........oaoboobaaso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    ".......o.olaaaaaaaaaaso.o.......",
    "......obooaaggggggggasoobo......",
    "......obooagglggggggasoobo......",
    "......obooagggggggggasoobo......",
    "......oaooaggkgggkggasooso......",
    "......oaooaggggdgggdasooso......",
    "......ooooaagggggddaasoooo......",
    ".........oaaaaaaaaaaasooo.......",
    ".........oaaaaaaaaasssoaso......",
    ".........oooooooooooooooo.......",
    "..........oaaso..oaaso..........",
    "..........oaaso..oaaso..........",
    ".........obaaso..obaaso.........",
    ".........oooooo..oooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oo.oo..............",
    "............obboobbo............",
    "............oooooooo............",
    "...........olaaaaaaao...........",
    "...........olaaaaaaao...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaaaso...........",
    "...........oaaaaaasso...........",
    "...........oaaaaaasso...........",
    "...........oaaaaaasso...........",
    "............oooooooo............",
    ".......o.olaaaaaaaaaaso.o.......",
    "......obooaaaaabbaaaasoobo......",
    "......obooaaaabbbbaaasoobo......",
    "......obooaaaaabbaaaasoobo......",
    "......oaooaaaaabbaaaasooso......",
    "......oaooaaaabbbbaaasooso......",
    "......ooooaaaaabbaaaasoooo......",
    ".........oaaaaaaaaaaasooo.......",
    ".........oaaaaaaaaasssoaso......",
    ".........oooooooooooooooo.......",
    "..........oasso..oasso..........",
    "..........oasso..oasso..........",
    ".........oaasso..oaasso.........",
    ".........oooooo..oooooo.........",
    "................................"
  ]
});

// ===== m072.js =====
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

// ===== m073.js =====
// No.073 ゴロザル — 岩山の子ザル。こぶしが岩（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 73,
  id: "gorozaru",
  name: "ゴロザル",
  category: "こざるモンスター",
  desc: "いわやまで そだつ こざる。いわの こぶしで きのみを わって たべる。げんこつは おやより かたい。",
  stage: 1,
  types: ["rock"],
  stats: { hp: 48, atk: 60, def: 50, spd: 42 },
  catchRate: 210,
  evolvesTo: { id: "gankozaru", level: 17 },
  moves: [
    { name: "いわゲンコツ", type: "rock",   power: 45, acc: 95,  effect: "none" },
    { name: "ガリガリづめ", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ウキキのまい", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "とびかかり",   type: "normal", power: 50, acc: 90,  effect: "none" }
  ],
  themeColor: "#c87038",
  palette: {
    "o": "#2c140c",  // アウトライン（暗赤茶）
    "m": "#c87038",  // メインの赤茶（テーマ色）
    "s": "#94501c",  // 影
    "l": "#e8a060",  // ハイライト
    "c": "#f0d8b0",  // 顔とおなかのクリーム
    "g": "#9c948c",  // 岩のこぶし
    "d": "#6b6259",  // 岩の影
    "w": "#ffffff"   // 白目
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
    "................................",
    "........ooo..........ooo........",
    "........ocooooooooooooco........",
    ".........ommlmmmmmmmmso.........",
    ".........omccccccccmmso.........",
    ".........omcwwccwwcmmso.........",
    ".........omcowccowcmmso.........",
    ".........omcccoocccmmso.........",
    ".........omccooooccmmso.........",
    ".........ommccccccmmmso.ooo.....",
    "............oooooooo...omo......",
    "..........ommccccccmso.omo......",
    "..........ommccccccmso.oo.......",
    "......oggoommccccccmsooggo......",
    ".....olggoommccccccmsoogddo.....",
    ".....ogggoommmccccmmsoogddo.....",
    ".....oggdoooooooooooooogddo.....",
    ".....oggdo..omo..oso..ogddo.....",
    ".....ooooo.ommo..osso.ooooo.....",
    "...........oooo..oooo...........",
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
    "................................",
    "........ooo..........ooo........",
    "........omooooooooooooso........",
    ".........omlmmmmmmmmsso.........",
    ".........ommmmmmmmmmsso.........",
    ".........ommmmmmmmmmsso.........",
    ".........ommmmmmmmmmsso.........",
    ".........ommmmmmmmmssso.........",
    ".........ommmmmmmmmssso.........",
    ".........ommmmmmmmmssso.ooo.....",
    "............oooooooo...omo......",
    "..........ommmmmmmmsso.omo......",
    "..........ommmmmmmmsso.oo.......",
    "......oggoommmmmmmmssooggo......",
    ".....olggoommmmmmmmssoogddo.....",
    ".....ogggoommmmmmmmssoogddo.....",
    ".....oggdoooooooooooooogddo.....",
    ".....oggdo..oso..oso..ogddo.....",
    ".....ooooo.osso..osso.ooooo.....",
    "...........oooo..oooo...........",
    "................................"
  ]
});

// ===== m074.js =====
// No.074 ガンコザル — 岩の鎧の大ザル。腕組みして仁王立ち（いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 74,
  id: "gankozaru",
  name: "ガンコザル",
  category: "がんこモンスター",
  desc: "うでぐみを したまま うごかない がんこもの。やまが くずれても におうだちで むらを まもった という。",
  stage: 2,
  types: ["rock"],
  stats: { hp: 75, atk: 80, def: 88, spd: 35 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "がんこパンチ", type: "rock",   power: 65, acc: 90,  effect: "none" },
    { name: "におうだち",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いかりこぶし", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "いわおとし",   type: "rock",   power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#c87038",
  palette: {
    "o": "#2c140c",  // アウトライン（暗赤茶）
    "m": "#c87038",  // メインの赤茶（テーマ色）
    "s": "#94501c",  // 影
    "l": "#e8a060",  // ハイライト
    "c": "#f0d8b0",  // 顔とおなかのクリーム
    "g": "#9c948c",  // 岩の鎧
    "d": "#6b6259",  // 岩の影
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "...........ollmmmmmso...........",
    "...........olmmmmmmso...........",
    "........ooommmmmmmmmsooo........",
    "........ocomoommmmoosoco........",
    "........ooomwwccccwwsooo........",
    "..........omowccccowso..........",
    "..........omccooccccso..........",
    "..........omcoooooocso..........",
    "..........ommccccccmso..........",
    "...........oooooooooo...........",
    ".......ogggoommmmmmoogggo.......",
    ".......olggommmmmmmmoggdo.......",
    ".......oggggggggggggggddo.......",
    ".......ogoggoggoggoggogdo.......",
    ".......ogggggggggggggdddo.......",
    ".......oooooooooooooooooo.......",
    ".......ommccccccccccmmsso.......",
    ".......ommccccccccccmmsso.......",
    ".......ommccccccccccmmsso.......",
    ".......ommmccccccccmmmsso.......",
    ".......ommmmmmmmmmmmmssso.......",
    ".......oooooooooooooooooo.......",
    "........ommsso....ommsso........",
    "........ommsso....ommsso........",
    ".......ommmsso....ommssso.......",
    ".......ooooooo....ooooooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "...........ollmmmmmso...........",
    "...........olmmmmmmso...........",
    "........ooommmmmmmmmsooo........",
    "........ooommmmmmmmmsooo........",
    "........ooommmmmmmmssooo........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmmsso..........",
    "..........ommmmmmmssso..........",
    "...........oooooooooo...........",
    ".......ogggoommmmmmoogggo.......",
    ".......olggommmmmmmmoggdo.......",
    ".......ommoggggggggggomso.......",
    ".......ommogglgggggggomso.......",
    ".......ommoggggggggdgomso.......",
    ".......ommogggggggddgomso.......",
    ".......ommoggggggggdgomso.......",
    ".......ommmoggggggdommsso.......",
    ".......ommmmooooooommmsso.......",
    ".......ommmmmmmmmmmmmmsso.......",
    ".......ommmmmmmmmmmmmssso.......",
    ".......oooooooooooooooooo.......",
    "........omssso....omssso........",
    "........omssso....omssso........",
    ".......ommssso....ommssso.......",
    ".......ooooooo....ooooooo.......",
    "................................"
  ]
});

// ===== m075.js =====
// No.075 パタコウ — 洞窟の子コウモリ。岩からさかさまにぶら下がる（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 75,
  id: "patakou",
  name: "パタコウ",
  category: "さかさまモンスター",
  desc: "どうくつの てんじょうに さかさまに ぶらさがる。ねている ときも みみだけは ぴくぴく うごく。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 40, atk: 45, def: 35, spd: 70 },
  catchRate: 220,
  evolvesTo: { id: "yorubatto", level: 15 },
  moves: [
    { name: "ちょいかみ",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "キキーなき",   type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "つばさうち",   type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "さかさダイブ", type: "normal", power: 55, acc: 85,  effect: "none" }
  ],
  themeColor: "#8858c0",
  palette: {
    "o": "#241038",  // アウトライン（暗紫）
    "p": "#8858c0",  // メインの紫（テーマ色）
    "s": "#5c3890",  // 影
    "l": "#b48ae0",  // ハイライト
    "m": "#d8c4ee",  // みみのうち
    "r": "#7a7282",  // 岩のてんじょう
    "n": "#f088a8",  // はな
    "w": "#ffffff"   // 白目・きば
  },
  front: [
    "................................",
    ".........oooooooooooooo.........",
    ".........orrrrrrrrrrrso.........",
    ".........oooooooooooooo.........",
    ".............oo..oo.............",
    ".............oppppo.............",
    "............olppppso............",
    "............olppppso............",
    "...........olppppppso...........",
    "...........opopppposo...........",
    "..........olpoppppopso..........",
    "..........olpoppppopso..........",
    "..........olpoppppopso..........",
    "..........oooooooooooo..........",
    ".........olppppppppppso.........",
    "........olppppppppppppso........",
    "........olpppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppwwwppppwwwpso........",
    "........oppwowppppwowpso........",
    "........oppwwwppppwwwpso........",
    "........oppppppnnpppppso........",
    "........opppowoppowoppso........",
    "........oppppppppppppsso........",
    ".......oooppppppppppssooo.......",
    ".......omoopppppppppsoomo.......",
    ".......omo.oooooooooo.omo.......",
    ".......omo............omo.......",
    ".......oo..............oo.......",
    ".......o................o.......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".........oooooooooooooo.........",
    ".........orrrrrrrrrrrso.........",
    ".........oooooooooooooo.........",
    ".............oo..oo.............",
    ".............oppppo.............",
    "............olppppso............",
    "............olppppso............",
    "...........opppooppso...........",
    "...........opppooppso...........",
    "..........olppooppppso..........",
    "..........olppooppppso..........",
    "..........olppooppppso..........",
    "..........oooooooooooo..........",
    ".........olppppppppppso.........",
    "........olppppppppppppso........",
    "........olpppppppppppsso........",
    "........oppppppppppppsso........",
    "........opsppppppppsppso........",
    "........oppsppppppsppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    "........oppppppppppppsso........",
    ".......oooppppppppppssooo.......",
    ".......osoopppppppppsooso.......",
    ".......oso.oooooooooo.oso.......",
    ".......oso............oso.......",
    ".......oo..............oo.......",
    ".......o................o.......",
    "................................",
    "................................"
  ]
});

// ===== m076.js =====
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

// ===== m077.js =====
// No.077 チクリン — まるまったハリネズミ。針はまだ柔らかい（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 77,
  id: "chikurin",
  name: "チクリン",
  category: "はりだまモンスター",
  desc: "うまれたばかりの はりは やわらかくて ふわふわ。こわがりで すぐに まるまって しまう。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 50, atk: 40, def: 70, spd: 30 },
  catchRate: 230,
  evolvesTo: { id: "haribarii", level: 16 },
  moves: [
    { name: "ちくちくずつき", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "ころりんこ",     type: "normal", power: 50, acc: 90,  effect: "none" },
    { name: "もこもこまるめ", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "こいしころがし", type: "rock",   power: 45, acc: 90,  effect: "none" }
  ],
  themeColor: "#c08840",
  palette: {
    "o": "#2c1c10",  // アウトライン（暗茶）
    "h": "#c08840",  // やわらかい針の茶色（テーマ色）
    "s": "#8c5c24",  // 影
    "l": "#e8b870",  // ハイライト
    "c": "#f8e8c8",  // 顔のクリーム
    "n": "#503018",  // はな
    "p": "#f4a8a8",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "............oo.oo.oo............",
    "..........oooooooooooo..........",
    ".........ollhhhhhhhhhso.........",
    "........olhhhshhhhshhhso........",
    "........olhhhhhhhhhhhsso........",
    ".......olhshhhshhhshhssso.......",
    ".......ohhhhhhhhhhhhhssso.......",
    ".......ohhhccccccccchhsso.......",
    ".......ohhhcwwccwwcchhsso.......",
    ".......ohhhcowccowcchhsso.......",
    ".......ohhhcccnncccchhsso.......",
    ".......ohhhpccooccpchhsso.......",
    ".......ohhhccccccccchhsso.......",
    ".......ohhhhccccccchhssso.......",
    "........ohhhhhhhhhhhssso........",
    ".........ohhhhhhhhhssso.........",
    "..........oooooooooooo..........",
    "...........oco....oco...........",
    "...........ooo....ooo...........",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "............oo.oo.oo............",
    "..........oooooooooooo..........",
    ".........ollhhhhhhhhhso.........",
    "........olhhhshhhhshhhso........",
    "........olhhhhhhhhhhhsso........",
    ".......olhshhhshhhshhssso.......",
    ".......ohhhhhhhhhhhhhssso.......",
    ".......ohhshhhshhhshhssso.......",
    ".......ohhhhhhhhhhhhhssso.......",
    ".......ohhhshhhshhhshssso.......",
    ".......ohhhhhhhhhhhhhssso.......",
    ".......ohhshhhshhhshhssso.......",
    ".......ohhhhhhhhhhhhhssso.......",
    ".......ohhhhhhhhhhhhsssso.......",
    "........ohhhhhhhhhhhssso........",
    ".........ohhhhhhhhhssso.........",
    "..........oooooooooooo..........",
    "...........oso....oso...........",
    "...........ooo....ooo...........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m078.js =====
// No.078 ハリバリー — 鋼のような針が逆立つ大ハリネズミ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 78,
  id: "haribarii",
  name: "ハリバリー",
  category: "はりやまモンスター",
  desc: "おこると ぜんしんの はりが はがねのように かたく さかだつ。タックルされた いわは こなごなに くだける。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 70, atk: 82, def: 85, spd: 38 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "ハリミサイル",   type: "normal", power: 65, acc: 90,  effect: "none" },
    { name: "とげとげタックル", type: "normal", power: 60, acc: 95, effect: "none" },
    { name: "はりをとがらす", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "いわくずし",     type: "rock",   power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#b87c34",
  palette: {
    "o": "#2c1c10",  // アウトライン（暗茶）
    "h": "#b87c34",  // メインの茶色（テーマ色）
    "s": "#855822",  // 影
    "l": "#e0a860",  // ハイライト
    "c": "#f8e8c8",  // 顔のクリーム
    "g": "#c8ccd4",  // はがねの針
    "n": "#503018",  // はな
    "w": "#ffffff"   // 白目・つめ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o...o....o...o.........",
    "........ogo.ogo..ogo.ogo........",
    ".......ogggogggoogggogggo.......",
    "......olhhhhhhhhhhhhhhhhso......",
    "....ooolhhhhhhhhhhhhhhhssoo.....",
    "...ogoohshhhshhhshhhshhssoogo...",
    "...ogoohhhhhhhhhhhhhhhhssoogo...",
    "....ooohhshhhshhhshhhshssooo....",
    "......ohhhhhhhhhhhhhhhhsso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhcccccccccccchsso......",
    "......ohhhcoocccccoocchsso......",
    "......ohhhcwwcccccwwcchsso......",
    "......ohhhcwocccccwocchsso......",
    "......ohhhccccnncccccchsso......",
    "......ohhhcccoooowoccchsso......",
    "......ohhhcccccccccccchsso......",
    "......ohhhhcccccccccchhsso......",
    ".......ohhhhhhhhhhhhhssso.......",
    "........oooooooooooooooo........",
    ".........ohhso....ohsso.........",
    ".........owhwo....owswo.........",
    ".........ooooo....ooooo.........",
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
    ".........o...o....o...o.........",
    "........ogo.ogo..ogo.ogo........",
    ".......ogggogggoogggogggo.......",
    "......olhhhhhhhhhhhhhhhhso......",
    "....ooolhhhhhhhhhhhhhhhssoo.....",
    "...ogoohshhhshhhshhhshhssoogo...",
    "...ogoohhhhhhhhhhhhhhhhssoogo...",
    "....ooohhshhhshhhshhhshssooo....",
    "......ohhhhhhhhhhhhhhhhsso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhshhhshhhshhhshsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohshhhshhhshhhshhsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhshhhshhhshhhshsso......",
    "......ohhhhhhhhhhhhhhhssso......",
    "......ohhhhhhhhhhhhhhsssso......",
    ".......ohhhhhhhhhhhhsssso.......",
    "........oooooooooooooooo........",
    ".........ohsso....ohsso.........",
    ".........ohsso....ohsso.........",
    ".........ooooo....ooooo.........",
    "................................",
    "................................"
  ]
});

// ===== m079.js =====
// No.079 イシマイマイ — 宝石の殻のカタツムリ。殻が虹色に光る（いわ/みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 79,
  id: "ishimaimai",
  name: "イシマイマイ",
  category: "ほうせきモンスター",
  desc: "からの ほうせきは ながい としつきを かけて そだつ。あめあがりに にじいろの ひかりを はなつ。",
  stage: 0,
  types: ["rock", "water"],
  stats: { hp: 80, atk: 55, def: 105, spd: 30 },
  catchRate: 80,
  evolvesTo: null,
  moves: [
    { name: "ほうせきビーム",   type: "rock",   power: 65, acc: 90,  effect: "none" },
    { name: "キラキラしぶき",   type: "water",  power: 55, acc: 100, effect: "none" },
    { name: "ぬめぬめガード",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "いえごとタックル", type: "normal", power: 70, acc: 80,  effect: "none" }
  ],
  themeColor: "#6890c0",
  palette: {
    "o": "#1c1828",  // アウトライン（暗藍）
    "n": "#6890c0",  // 体の青（テーマ色）
    "s": "#44608c",  // 体の影
    "l": "#a8c8e8",  // 体のハイライト
    "m": "#b0a8c0",  // 殻のベース
    "k": "#4a4458",  // 殻の渦巻き
    "r": "#f06868",  // 宝石・あか
    "y": "#f8d858",  // 宝石・きいろ
    "g": "#58d088",  // 宝石・みどり
    "b": "#58a8e8",  // 宝石・あお
    "v": "#b878e0",  // 宝石・むらさき
    "w": "#ffffff"   // きらめき・目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".................oooooooo.......",
    "...ooo..ooo....oommmmmwmmoo.....",
    "...owo..owo....ommmkkkkkkmmmo...",
    "...ooo..ooo....omkkwmmmmmkkmo...",
    "...ono..ono..omkmmrrmmyymmkmo...",
    "...ono..ono..omkmmrrmmyymmkmo...",
    "...onnnnnno..omkmmmmkkmmmmkmo...",
    "..olnnnnnno..omkmmmkvvkmmmkmo...",
    "..olnnnnnno..omkmmmkvvkmmmkmo...",
    "..onnonnnno..omkmmmmkkmmmmkmo...",
    "..onnnnnnso..omkmmbbmmggmwkmo...",
    "...onnnnnso...omkmbbmmggmkmo....",
    "...onnnnnso...ommkkmmmmkkmmo....",
    "....onnnnso....ommmkkkkmmmo.....",
    "....onnnnso.....ommmmmmmmo......",
    "....onnnnnso.....oooooooo.......",
    "...olnnnnnnnnnnnnnnnnnnnnnnso...",
    "..olnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnsso..",
    "..osnnnnnnnnnnnnnnnnnnnnnnssso..",
    "..oooooooooooooooooooooooooooo..",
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
    "................................",
    "............oooooooo............",
    "....ooo...oommmmmwmmoo..........",
    "....oso..ommmkkkkkkmmmo.........",
    "....ooo..omkkwmmmmmkkmo.........",
    ".....onoomkmmrrmmyymmkmo........",
    ".....onoomkmmrrmmyymmkmo........",
    "........omkmmmmkkmmmmkmo........",
    "........omkmmmkvvkmmmkmo........",
    "........omkmmmkvvkmmmkmo........",
    "........omkmmmmkkmmmmkmo........",
    "........omkmmbbmmggmwkmo........",
    ".........omkmbbmmggmkmo.........",
    ".........ommkkmmmmkkmmo.........",
    "..........ommmkkkkmmmo..........",
    "...........ommmmmmmmo...........",
    "............oooooooo............",
    "...olnnnnnnnnnnnnnnnnnnnnnnso...",
    "..olnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnnso..",
    "..onnnnnnnnnnnnnnnnnnnnnnnnsso..",
    "..osnnnnnnnnnnnnnnnnnnnnnnssso..",
    "..oooooooooooooooooooooooooooo..",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m080.js =====
// No.080 コイヌマル — 額に渦巻き模様のある元気な子犬（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 80,
  id: "koinumaru",
  name: "コイヌマル",
  category: "こいぬモンスター",
  desc: "ひたいの うずまきは げんきの しるし。うれしいと しっぽを ちぎれそうなほど ふりまわす。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 50, atk: 55, def: 40, spd: 50 },
  catchRate: 220,
  evolvesTo: { id: "yamainuga", level: 16 },
  moves: [
    { name: "コロタックル",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "キャンキャン",   type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "つちけり",       type: "rock",   power: 35, acc: 95,  effect: "none" },
    { name: "うずまきチャージ", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#c98a4b",
  palette: {
    "o": "#2c1b10",  // アウトライン（暗茶）
    "b": "#c98a4b",  // メインの茶（テーマ色）
    "d": "#9a6230",  // 影の茶
    "l": "#e9b97e",  // ハイライト
    "c": "#f6e6c4",  // マズル・おなかのクリーム
    "k": "#5a3a1c",  // 渦巻き模様・鼻
    "p": "#f2a0a8",  // 舌
    "w": "#ffffff"   // 白目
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
    "..........oooooooooooo..........",
    ".........obllbbbbbbbbbo.........",
    "........obbbbbkkkbbbbbbo........",
    ".......oobbbbkbbkbbbbbboo.......",
    "......obdobbbbkkbbbbbbobdo......",
    "......obdobbbbbbbbbbddobdo......",
    "......obdobowbbbbbowbbobdo......",
    "......obdobowcccccowbbobdo......",
    ".......obbbccckkkcccbbbo........",
    ".......obbcccoppoccccbbo........",
    "........obbccccccccbbo..........",
    ".........oooooooooooo...........",
    "..........obbccccbbo............",
    ".........obbbccccbbdo....oo.....",
    ".........obbbccccbbdo...obo.....",
    ".........obbbccccbbdo..obdo.....",
    ".........obbbccccbbdoooobdo.....",
    ".........obbbbccbbbdo...........",
    ".........obbobbbbobdo...........",
    ".........obbobddbobdo...........",
    ".........oooooooooooo...........",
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
    "..........oooooooooooo..........",
    ".........obllbbbbbbbbbo.........",
    "........obbbbbbbbbbbbbbo........",
    ".......oobbbbbbbbbbbbbboo.......",
    "......obdobbbbbbbbbbbbobdo......",
    "......obdobbbbbbbbbbbbobdo......",
    "......obdobbbbbbbbbbddobdo......",
    "......obdobbbbbbbbbbddobdo......",
    ".......oobbbbbbbbbbbbddoo.......",
    ".......obbbbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbddo.........",
    ".........oooooooooooo...........",
    "..........obbbbbbbbo............",
    ".........obbbbbbbbbdo....oo.....",
    ".........obbbbbbbbbdo...obo.....",
    ".........obbbbbbbbbdo..obdo.....",
    ".........obbbbbbbbbdoooobdo.....",
    ".........obbbbbbbbbdo...........",
    ".........obbobbbbobdo...........",
    ".........obdobddbobdo...........",
    ".........oooooooooooo...........",
    "................................",
    "................................"
  ]
});

// ===== m081.js =====
// No.081 ヤマイヌガ — りりしく牙を見せる山犬（ノーマル・コイヌマルの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 81,
  id: "yamainuga",
  name: "ヤマイヌガ",
  category: "やまいぬモンスター",
  desc: "やまみちで まよった ひとを ふもとまで おくりとどける。きばを みせるのは なかまを まもる ときだけ。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 70, atk: 78, def: 55, spd: 72 },
  catchRate: 120,
  evolvesTo: { id: "ginrouoo", level: 33 },
  moves: [
    { name: "キバスラッシュ", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "がけとっしん",   type: "normal", power: 70, acc: 85,  effect: "none" },
    { name: "がんせきけり",   type: "rock",   power: 45, acc: 100, effect: "none" },
    { name: "やまびこボイス", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#b5763a",
  palette: {
    "o": "#241409",  // アウトライン（焦茶）
    "b": "#b5763a",  // メインの茶（テーマ色）
    "d": "#8a5526",  // 影の茶
    "l": "#dca468",  // ハイライト
    "c": "#e8d8b8",  // 胸・マズルのクリーム
    "k": "#3d2410",  // 渦巻き模様・鼻・口内
    "w": "#ffffff"   // 目・牙
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......odo...........",
    ".........obbo....obdo...........",
    "........oobbboooobbdoo..........",
    "........obbbbbbbbbbbbdo.........",
    ".......obbbbbbkkkbbbbbdo........",
    ".......obbbbbkbbkbbbbbdo........",
    ".......obboobbbbbboobbdo........",
    ".......obbwobbbbbbowbbdo........",
    ".......obbbbccccccbbbbdo........",
    ".......obbbccckkcccbbbdo........",
    ".......obbbcwooooowcbbdo........",
    "........obbcccccccbbdo..........",
    "........obbcccccccbbo...........",
    ".......obbcccccccccbbo..........",
    ".......obbcclcccccbbdo...oo.....",
    ".......obbcccccccccbdo..obbo....",
    ".......obbbcccccccbbdo..obbdo...",
    "........obbbcccccbbdo...obbdo...",
    "........obbbbcccbbbdoooobdo.....",
    "........obbbobbbbbobbbo.........",
    "........obbdobbbbbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........ooooooooooooooo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......odo...........",
    ".........obbo....obdo...........",
    "........oobbboooobbdoo..........",
    "........obbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbbdo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......olbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbddo.........",
    "........obbbbbbbbbbddo..........",
    ".......obbbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbdo...oo....",
    ".......obbbbbbbbbbbbbdo..obbo...",
    ".......obbbbbbbbbbbddo..obbdo...",
    "........obbbbbbbbbddo...obbdo...",
    "........obbbbbbbbbddoooobdo.....",
    "........obbbobbbbbobbbo.........",
    "........obbdobbbbbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........obbdobdddbobbdo.........",
    "........ooooooooooooooo.........",
    "................................",
    "................................"
  ]
});

// ===== m082.js =====
// No.082 ギンロウオー — たてがみが風になびく銀色の狼王（ノーマル・ヤマイヌガの最終進化）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 82,
  id: "ginrouoo",
  name: "ギンロウオー",
  category: "ぎんろうモンスター",
  desc: "ぎんいろの たてがみは つきひかりを あびて かがやく。むれを まもるとき だけ きばを みせる やさしい おう。",
  stage: 3,
  types: ["normal"],
  stats: { hp: 90, atk: 100, def: 70, spd: 95 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "ギンガファング",   type: "normal", power: 80, acc: 90,  effect: "none" },
    { name: "かぜきりダッシュ", type: "normal", power: 55, acc: 100, effect: "spd_up" },
    { name: "がんせきなげ",     type: "rock",   power: 60, acc: 90,  effect: "none" },
    { name: "つきよのほうこう", type: "normal", power: 0,  acc: 100, effect: "atk_up" }
  ],
  themeColor: "#c2bab0",
  palette: {
    "o": "#1e1a18",  // アウトライン（暗灰茶）
    "s": "#c2bab0",  // メインの銀（テーマ色）
    "d": "#8a8278",  // 影の銀
    "l": "#ece8e0",  // ハイライト
    "c": "#e8d8b8",  // 胸のクリーム（ファミリー共通）
    "k": "#463c34",  // 渦巻き模様・鼻・口内
    "y": "#e8a040",  // 金色の目（茶系アクセント）
    "w": "#ffffff"   // 牙・目の光
  },
  front: [
    "................................",
    ".....oo............oo...........",
    "....olso..........osdo..........",
    "....olsso........ossdo..........",
    "....oklsso......osskdo..........",
    "....okssssoooooossskdo..........",
    "...osssssssskkkssssssdo.........",
    "...osssssssksskssssssdo.........",
    "...ossooossssssooosssdo.........",
    "...ossoywsssssoywssssdo.........",
    "...osssssccccccccssssdo.........",
    "...osssssccckkcccssssdo.........",
    "...ossssscowooowossssdo.........",
    "...osssssccwcccwcssssdo.........",
    "..olsssssssssssssssssddo........",
    ".ollsssssssssssssssssdddo.oddo..",
    ".olsssssssssssssssssssdddo.osdo.",
    "..osssssssssssssssssdddddo.odo..",
    ".....ossoccccccccossdo..........",
    "olso.ossoccccccccossdo..........",
    "olssoossoccccccccossdo..........",
    "osssoossoccccccccossdo..........",
    "ossdoossoccccccccosddo..........",
    "ossdoossoccccccccosddo..........",
    ".oddoosssccccccccssddo..........",
    "..oo.ossdocccccccosddo..........",
    ".....ossdocccccccosddo..........",
    ".....ossdocccccccosddo..........",
    ".....ossdockcccckcosdo..........",
    ".....ooooooooooooooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".....oo............oo...........",
    "....olso..........osdo..........",
    "....olsso........ossdo..........",
    "....olssso......osssdo..........",
    "....olssssoooooossssdo..........",
    "...olssssssssssssssssdo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "...osssssssssssssssdddo.........",
    "..olsssssssssssssssssddo........",
    ".ollsssssssssssssssssdddo.oddo..",
    ".olsssssssssssssssssssdddo.osdo.",
    "..osssssssssssssssssdddddo.odo..",
    ".....ossssssssssssddddo.........",
    "olso.osssssssssssssdddo.........",
    "olssoosssssssssssssdddo.........",
    "osssoosssssssssssssdddo.........",
    "ossdoosssssssssssssdddo.........",
    "ossdoosssssssssssssdddo.........",
    ".oddoosssssssssssssdddo.........",
    "..oo.ossdosssssssosdddo.........",
    ".....ossdosssssssosdddo.........",
    ".....ossdosssssssosdddo.........",
    ".....ossdosdddddsosddo..........",
    ".....ooooooooooooooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m083.js =====
// No.083 ピョコン — 耳が体より長い子ウサギ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 83,
  id: "pyokon",
  name: "ピョコン",
  category: "こうさぎモンスター",
  desc: "みみは からだの にばい いじょうも ながい。とおくの おとを きいて あぶないと ぴょんと はねて にげる。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 42, atk: 40, def: 35, spd: 75 },
  catchRate: 230,
  evolvesTo: { id: "haneusagin", level: 16 },
  moves: [
    { name: "ぴょんタックル",   type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "みみピシャリ",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "はやあしステップ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "うるうるめ",       type: "normal", power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#ee85a3",
  palette: {
    "o": "#38182a",  // アウトライン（暗えんじ）
    "p": "#ee85a3",  // メインのピンク（テーマ色）
    "d": "#c25a7c",  // 影のピンク
    "l": "#ffb8c9",  // ハイライト・ほっぺ
    "c": "#fdeef0",  // みみのうち・おなかのクリーム
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........oo......oo.............",
    "........olpo....opdo............",
    "........opco....ocdo............",
    "........opco....ocdo............",
    "........opco....ocdo............",
    "........opco....ocdo............",
    "........opco....ocdo............",
    "........opco....ocdo............",
    ".......oopcoooooocdoo...........",
    "......olpppppppppppdo...........",
    "......opowpppppowppdo...........",
    "......opowpppppowppdo...........",
    "......olppcccdcccpldo...........",
    "......opppcccocccppdo...........",
    "......opppcccccccppdo...........",
    "......oppppppppppppdo...........",
    ".......oppcccccccpdo............",
    ".......oppcccccccpdo............",
    ".......oppcccccccpdo............",
    ".......oppcccccccpdo............",
    ".......oppcccccccpdo............",
    ".......oppcccccccpdo............",
    ".......oppocccccopdo............",
    ".......ooooooooooooo............",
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
    ".........oo......oo.............",
    "........olpo....opdo............",
    "........opdo....opdo............",
    "........opdo....opdo............",
    "........opdo....opdo............",
    "........opdo....opdo............",
    "........opdo....opdo............",
    "........opdo....opdo............",
    ".......oopdoooooopdoo...........",
    "......olpppppppppppdo...........",
    "......oppppppppppppdo...........",
    "......oppppppppppppdo...........",
    "......oppppppppppppdo...........",
    "......oppppppppppppdo...........",
    "......oppppppppppppdo...........",
    "......oppppppppppppdo...........",
    ".......oppppppppppdo............",
    ".......oppppppppppdo............",
    ".......oppppooopppdo............",
    ".......opppocccoppdo............",
    ".......opppocwcoppdo............",
    ".......oppppooopppdo............",
    ".......oppppppppppdo............",
    ".......ooooooooooooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m084.js =====
// No.084 ハネウサギン — バネのような後ろ足を持つ跳躍王ウサギ（ノーマル・ピョコンの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 84,
  id: "haneusagin",
  name: "ハネウサギン",
  category: "ちょうやくモンスター",
  desc: "あしの きんにくは バネの よう。ひとっとびで やまを こえ ちゃくちの おとは ほとんど きこえない。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 60, atk: 70, def: 50, spd: 110 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "バネキック",     type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "ムーンサルト",   type: "normal", power: 80, acc: 80,  effect: "none" },
    { name: "いわわりキック", type: "rock",   power: 50, acc: 95,  effect: "none" },
    { name: "ぴょんステップ", type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#e06a90",
  palette: {
    "o": "#38182a",  // アウトライン（暗えんじ・ファミリー共通）
    "p": "#e06a90",  // メインの濃ピンク（テーマ色）
    "d": "#b04a72",  // 影のピンク
    "l": "#ff9eba",  // ハイライト
    "c": "#fdeef0",  // みみのうち・おなかのクリーム
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    ".............oo....oo...........",
    "............olpo..opdo..........",
    "............opco..ocdo..........",
    "...........opco..ocdo..........."
,
    "...........opco..ocdo...........",
    "..........opco..ocdo............",
    "..........opco..ocdo............",
    ".........opco..ocdo.............",
    "........oopcoooocdoo............",
    ".......olpppppppppdo............",
    ".......opoopppoopppdo..........."
,
    ".......opowpppowpppdo...........",
    ".......oppccdcccppdo............",
    ".......oppccocccppdo............",
    ".......oppccccccppdo............",
    ".......oppppppppppdo............",
    "........oppccccppdo.............",
    "........oppccccppdo.............",
    "........oppccccppdo.............",
    "......oppppccccpppdo............",
    ".....opppppccccppppdo...........",
    ".....opppppccccppppdo...........",
    ".....oppppoccccopppdo...........",
    ".....oppppoccccopppdo...........",
    ".....opppdoooooopppdo...........",
    ".....oppdo.....oppdo............",
    ".....oppdo.....oppdo............",
    "..olppppdo..olppppdo............",
    "..oooooooo..oooooooo............",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".............oo....oo...........",
    "............olpo..opdo..........",
    "............opdo..opdo..........",
    "...........opdo..opdo...........",
    "...........opdo..opdo...........",
    "..........opdo..opdo............",
    "..........opdo..opdo............",
    ".........opdo..opdo.............",
    "........oopdooooopdoo...........",
    ".......olpppppppppdo............",
    ".......opppppppppppdo...........",
    ".......opppppppppppdo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    ".......opppppppppdddo...........",
    "........oppppppppddo............",
    "........oppppppppddo............",
    "........oppppppppddo............",
    "......opppppppppppddo...........",
    ".....opppppppppppppdo...........",
    ".....opppppooooppppdo...........",
    ".....oppppocccoppppdo...........",
    ".....oppppocwcoppppdo...........",
    ".....opppdoooooopppdo...........",
    ".....oppdo.....oppdo............",
    ".....oppdo.....oppdo............",
    "....opppdo....opppdo............",
    "....oooooo....oooooo............",
    "................................",
    "................................"
  ]
});

// ===== m085.js =====
// No.085 ポンタヌ — 葉っぱを頭に乗せた子ダヌキ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 85,
  id: "pontanu",
  name: "ポンタヌ",
  category: "こだぬきモンスター",
  desc: "あたまの はっぱは おきにいりの いちまい。かぜで とんでいくと なきながら おいかける。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 55, atk: 45, def: 52, spd: 38 },
  catchRate: 225,
  evolvesTo: { id: "bakedanuki", level: 15 },
  moves: [
    { name: "ぽんぽこアタック", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "はっぱがくれ",     type: "grass",  power: 35, acc: 100, effect: "none" },
    { name: "たぬきねいり",     type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "まるくなる",       type: "normal", power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#b07a42",
  palette: {
    "o": "#2a190d",  // アウトライン（暗茶）
    "b": "#b07a42",  // メインの茶（テーマ色）
    "d": "#835627",  // 影の茶
    "l": "#d8a96c",  // ハイライト
    "c": "#ecd9b0",  // おなか・くちもとのクリーム
    "k": "#4a3018",  // めのまわり・みみ・しっぽのしま
    "g": "#5aa838",  // はっぱ
    "e": "#3a7424",  // はっぱのすじ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    ".........oggggeeggo.............",
    ".......oo.ooggggoo.oo...........",
    "......okkoooooooooookko.........",
    "......olbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbbdo.........",
    "......obkkkkkbbkkkkkddo.........",
    "......obkowwkbbkowwkddo.........",
    "......obkowwkbbkowwkddo.........",
    "......obkkccckkccckkddo.........",
    "......obbbcccocccccbdo.........."
,
    "......obbbccccccccbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    ".......obbbccccccbbdo...........",
    ".......obbbccccccbbdo...........",
    ".......obbbccccccbbdo.oo........",
    ".......obbbccccccbbdoobbo.......",
    ".......obbkcccccckbdookko.......",
    ".......obbbccccccbbdoobdo.......",
    ".......obbbccccccbbdookko.......",
    ".......obbbccccccbbdoobdo.......",
    ".......obboccccccobdo.oo........",
    ".......obdoccccccobdo...........",
    ".......oooooooooooooo...........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    ".........oggggeeggo.............",
    ".......oo.ooggggoo.oo...........",
    "......okkoooooooooookko.........",
    "......olbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    "......obbbbbbbbbbbbbddo.........",
    ".......obbbbbbbbbbbdo...........",
    ".......obbbbbbbbbbbdo...........",
    ".......obbboooooobbdo...........",
    ".......obbbobbbbobbdo...........",
    ".......obbbokkkkobbdo...........",
    ".......obbbobbbbobbdo...........",
    ".......obbbokkkkobbdo...........",
    ".......obbbobbdbobbdo...........",
    ".......obbboooooobbdo...........",
    ".......obdbbbbbbbbbdo...........",
    ".......oooooooooooooo...........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m086.js =====
// No.086 バケダヌキ — 化け学を極めた大ダヌキ。妖しい笑顔と青い火の玉（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 86,
  id: "bakedanuki",
  name: "バケダヌキ",
  category: "へんげモンスター",
  desc: "ばけかたを きわめた おおダヌキ。あおい ひのたまを うかべて よるの やまみちで ひとを からかう。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 85, atk: 62, def: 72, spd: 56 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ばけだま",       type: "ghost",  power: 60, acc: 90,  effect: "burn" },
    { name: "ぽんぽこドラム", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "へんげのじゅつ", type: "ghost",  power: 0,  acc: 100, effect: "def_up" },
    { name: "このはがくれ",   type: "grass",  power: 40, acc: 100, effect: "none" }
  ],
  themeColor: "#a06b32",
  palette: {
    "o": "#241208",  // アウトライン（暗茶）
    "b": "#a06b32",  // メインの茶（テーマ色）
    "d": "#75481c",  // 影の茶
    "l": "#cfa05e",  // ハイライト
    "c": "#ecd9b0",  // おなかのクリーム
    "k": "#43290f",  // めのまわり・みみ・しっぽのしま
    "g": "#5aa838",  // はっぱ
    "e": "#3a7424",  // はっぱのすじ
    "f": "#7ed8f0",  // ひのたま（あわい青）
    "u": "#3a9ac8",  // ひのたまのしん
    "w": "#ffffff"   // 目・は
  },
  front: [
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    "........ogggggeegggo............",
    "......oo..ooggggoo...oo.........",
    ".....okkoooooooooooookko........",
    ".....olbbbbbbbbbbbbbbbdo...oo...",
    ".....obbbbbbbbbbbbbbbbdo..ofo...",
    ".....obbkkkkkbbkkkkkbbdo.offuo..",
    ".....obbkoookbbkoookbbdo.ofwuo..",
    ".....obbkwwwkbbkwwwkbbdo..ouo...",
    ".....obbkkkkkbbkkkkkbbdo........",
    ".....obbbcccckkcccccbbdo........",
    ".....obbbcowwwwwwoccbbdo........",
    ".....obbbccoooooocccbbdo........",
    ".....obbbccccccccccbbbdo........",
    ".oo..obbbbccccccccccbbbddo......",
    "obbo.obbbccccccccccccbbddo......",
    "okko.obbkcccccccccccckbddo......",
    "obdo.obbbccccccccccccbbddo......",
    "okko.obbbccccccccccccbbddo......",
    "obdo.obbbccccccccccccbbddo......",
    ".oo..obbbccccccccccccbbddo......",
    ".....obbbccccccccccccbbddo......",
    ".....obbbccccccccccbbddo........",
    ".....obboccccccccccobbdo........",
    ".....obdoccccccccccobddo........",
    ".....ooooooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "..............oo................",
    "..........oogggoo...............",
    "........ogggggeegggo............",
    "......oo..ooggggoo...oo.........",
    ".....okkoooooooooooookko........",
    ".....olbbbbbbbbbbbbbbbdo...oo...",
    ".....obbbbbbbbbbbbbbbddo..ofo...",
    ".....obbbbbbbbbbbbbbbddo.offuo..",
    ".....obbbbbbbbbbbbbbbddo.ofwuo..",
    ".....obbbbbbbbbbbbbbbddo..ouo...",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbddo........",
    ".....obbbbbbbbbbbbbbbbdo........",
    ".....obbbbbbbbbbbbbbbbdddo......",
    ".....obbbbbbbbbbbbbbbbdddo......",
    "....obbbbboooooooobbbdddo.......",
    "....obbbbbobbbbbbobbbdddo.......",
    "....obbbbbokkkkkkobbbdddo.......",
    "....obbbbbobbbbbbobbbdddo.......",
    "....obbbbbokkkkkkobbbdddo.......",
    "....obbbbboooooooobbbdddo.......",
    ".....obbbbbbbbbbbbbbdddo........",
    ".....obbobbbbbbbbbbobbdo........",
    ".....obdobbbbbbbbbbobddo........",
    ".....ooooooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m087.js =====
// No.087 ニャポ — つり目でしっぽが鍵型の子ネコ（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 87,
  id: "nyapo",
  name: "ニャポ",
  category: "こねこモンスター",
  desc: "かぎがたの しっぽで きになる ものを ひっかけて あつめる。つりめだが ほんとうは あまえんぼう。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 40, atk: 48, def: 34, spd: 66 },
  catchRate: 235,
  evolvesTo: { id: "nyangaru", level: 17 },
  moves: [
    { name: "かぎしっぽパンチ", type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "ひっかき",         type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "つりめにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "しのびあし",       type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#e8c878",
  palette: {
    "o": "#2e2010",  // アウトライン（暗茶）
    "m": "#e8c878",  // メインのクリーム（テーマ色）
    "d": "#bd984a",  // 影のクリーム
    "l": "#f8e8b0",  // ハイライト
    "c": "#faf0d8",  // くちもと・おなか
    "p": "#f0a0a8",  // みみのうち
    "k": "#6e501e",  // はな・しまもよう
    "w": "#ffffff"   // 白目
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
    ".......oo.........oo............",
    "......ompo.......opdo...........",
    "......ompo.......opdo...........",
    "......ompooooooooopdoo..........",
    "......olmmmmmmmmmmmdo...........",
    "......omommmmmmmmomdo...........",
    "......ommowmmmmwommdo...........",
    "......ommmccckcccmmdo...........",
    "......ommmccocooccmmdo.........."
,
    "......ommmcccccccmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "........ommcccccmmdooooooo......",
    "........ommcccccmmdoommmmo......",
    "........ommcccccmmdoomdomo......",
    "........ommcccccmmdoomdoo.......",
    "........ommcccccmmdoomdo........",
    "........ommcccccmmdoomdo........",
    "........ommcccccmmdooooo........",
    "........ommocccommdo............",
    "........omdocccomddo............",
    "........oooooooooooo............",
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
    "................................",
    "................................",
    "................................",
    ".......oo.........oo............",
    "......omdo.......omdo...........",
    "......omdo.......omdo...........",
    "......omdooooooooomdoo..........",
    "......olmmmmmmmmmmmdo...........",
    "......ommmkmmkmmkmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmkmmkmmkmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "......ommmmmmmmmmmmdo...........",
    "........ommmmmmmmmdooooooo......",
    "........ommmmmmmmmdoommmmo......",
    "........ommmmmmmmmdoomdomo......",
    "........ommmkkmmmmdoomdoo.......",
    "........ommmmmmmmmdoomdo........",
    "........ommmmmmmmmdoomdo........",
    "........ommmmmmmmmdooooo........",
    "........ommommmommdo............",
    "........omdommmomddo............",
    "........oooooooooooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m088.js =====
// No.088 ニャンガル — 傷のある顔と首の鈴。夜の街のボスネコ（ノーマル・ニャポの進化形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 88,
  id: "nyangaru",
  name: "ニャンガル",
  category: "ボスネコモンスター",
  desc: "よるの まちを しきる ボスネコ。かおの きずは なかまを かばった あかし。すずの ねは けいかいの あいず。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 65, atk: 85, def: 55, spd: 85 },
  catchRate: 105,
  evolvesTo: null,
  moves: [
    { name: "よるのつめ",       type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "すずのねビート",   type: "normal", power: 55, acc: 100, effect: "paralyze" },
    { name: "うらみちダッシュ", type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "ボスのにらみ",     type: "normal", power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#c8a048",
  palette: {
    "o": "#261c08",  // アウトライン（暗茶）
    "m": "#c8a048",  // メインのこがね色（テーマ色）
    "d": "#97742c",  // 影
    "l": "#e8cc80",  // ハイライト
    "c": "#f0e0b8",  // くちもと・むねのクリーム
    "p": "#f0a0a8",  // みみのうち（ファミリー共通）
    "k": "#5a4416",  // きず・はな・しまもよう",
    "r": "#c83838",  // くびわ
    "y": "#f8d048",  // すず
    "w": "#ffffff"   // 目・きば
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......oo.........oo............",
    "......ompo......opdo............",
    "......ompo......opdo............",
    "......ompoooooooopdo............",
    "......olmmmmmmmmmmdo............",
    "......ommmmmmmmmmmdo............",
    "......omoommmmkmmmdo............",
    "......ommowmmooommdo............",
    "......ommmmmmmmkmmdooooooo......",
    "......ommccckcccmmdoommmmo......",
    "......ommccocowcmmdoomdomo......",
    "......ommcccccccmmdoomdoo.......",
    "......ommmmmmmmmmmdoomdo........",
    "......ommmmmmmmmmmdoomdo........",
    ".......orrrrrrrrrrooomdo........",
    ".......ommoyyommmdo.omdo........",
    ".......ommoykommmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omcccccccmdo.omdo........",
    ".......omocccccomdo.oooo........",
    ".......odocccccomdo.............",
    ".......oooooooooooo.............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.........oo............",
    "......omdo......omdo............",
    "......omdo......omdo............",
    "......omdooooooooomdo..........."
,
    "......olmmmmmmmmmmdo............",
    "......ommmmmmmmmmmdo............",
    "......ommkmmkmmkmmdo............",
    "......ommmmmmmmmmmdo............",
    "......ommmmmmmmmmmdooooooo......",
    "......ommkmmkmmkmmdoommmmo......",
    "......ommmmmmmmmmmdoomdomo......",
    "......ommmmmmmmmmmdoomdoo.......",
    "......ommmmmmmmmdddoomdo........",
    "......ommmmmmmmmdddoomdo........",
    ".......orrrrrrrrrrooomdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommmmmmmmddo.omdo........",
    ".......ommommmmomdo.oooo........",
    ".......odommmmmomdo.............",
    ".......oooooooooooo.............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m089.js =====
// No.089 チュンポ — まんまるスズメ。ぴょこぴょこ跳ねる（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 89,
  id: "chunpo",
  name: "チュンポ",
  category: "こすずめモンスター",
  desc: "まんまるの からだで ぴょこぴょこ はねる。でんせんに むれで ならんで とまるのが だいすき。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 45, atk: 48, def: 38, spd: 64 },
  catchRate: 230,
  evolvesTo: { id: "hayatedori", level: 16 },
  moves: [
    { name: "チュンつつき", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "とびこみ",     type: "normal", power: 55, acc: 90,  effect: "none" },
    { name: "すなかけ",     type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "はねやすめ",   type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#c9803c",
  palette: {
    "o": "#3a2014",  // アウトライン（暗茶）
    "b": "#c9803c",  // メインの茶（テーマ色）
    "d": "#96572a",  // 影の茶
    "l": "#e8ab64",  // ハイライト
    "c": "#f7e9c6",  // ほほ・おなかのクリーム
    "y": "#f2a531",  // くちばし・あし
    "w": "#ffffff"   // 白目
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
    "................................",
    "................................",
    "............oooooooo............",
    "..........oobbbbbbbboo..........",
    ".........oblbbbbbbbbbbo.........",
    "........oblbbbbbbbbbbbbo........",
    "........obccowccccowccbo........",
    "........obccowccccowccbo........",
    "........obccccoyyoccccbo........",
    "........obbccccyyccccdbo........",
    "........obbbbboooobbbbdo........",
    "........odbccccccccccbdo........",
    "........odbccccccccccbdo........",
    "........odbccccccccccbdo........",
    ".........odbccccccccbdo.........",
    ".........odbbccccccbbdo.........",
    "..........odbbbbbbbbdo..........",
    "...........oooooooooo...........",
    ".............oyo..oyo...........",
    "............oyyo..oyyo..........",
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
    "................................",
    "................................",
    "............oooooooo............",
    "..........oobbbbbbbboo..........",
    ".........oblbbbbbbbbbbo.........",
    "........oblbbbbbbbbbbbdo........",
    "........oblbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    "........odddbbbbbbbbdddo........",
    "........odddbbbbbbbbdddo........",
    "........odddbbbbbbbbdddo........",
    ".........oddbbbbbbbbddo.........",
    ".........odbbboddobbbdo.........",
    "..........odbboddobbdo..........",
    "...........ooooddoooo...........",
    ".............oyo..oyo...........",
    "............oyyo..oyyo..........",
    "................................"
  ]
});

// ===== m090.js =====
// No.090 ハヤテドリ — 疾風の鳥。鎌のような翼（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 90,
  id: "hayatedori",
  name: "ハヤテドリ",
  category: "しっぷうモンスター",
  desc: "かまの ような つばさで かぜを きりさいて とぶ。きゅうこうかは おとよりも はやいと いう。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 60, atk: 70, def: 50, spd: 95 },
  catchRate: 120,
  evolvesTo: { id: "arashitaka", level: 34 },
  moves: [
    { name: "ツバサカッター", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "ハヤテアタック", type: "normal", power: 70, acc: 90,  effect: "none" },
    { name: "かまいたち",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "かそくひこう",   type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c9803c",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c9803c",  // メインの茶（テーマ色）
    "d": "#96572a",  // 影の茶
    "l": "#ecb06a",  // ハイライト（翼の刃先）
    "c": "#f5e8c8",  // むねのクリーム
    "y": "#f0a32a",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "....oo....................oo....",
    "....obo..................obo....",
    "....oblo................olbo....",
    ".....oblo....oooooo....olbo.....",
    "......oblo..obbbbbbo..olbo......",
    ".......obloobbbbbbbboolbo.......",
    "........oboobowbbowbboobo.......",
    ".........obobowbbowbobo.........",
    "..........obbboyyobbbo..........",
    ".........obbccoyyoccbbo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obbccccccbbbdo.........",
    "..........obbccccbbbdo..........",
    "..........obbbbbbbbbdo..........",
    "...........oobbbbbboo...........",
    ".............oyo.oyoobbo........",
    ".............oyo.oyo.obbo.......",
    ".............oyo.oyo..obbo......",
    ".............oyo.oyo...obo......",
    ".............oyo.oyo....oo......",
    "............oyyyoyyyo...........",
    "...........oyyoyooyoyyo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "....oo....................oo....",
    "....obo..................obo....",
    "....oblo................olbo....",
    ".....oblo....oooooo....olbo.....",
    "......oblo..obbbbbbo..olbo......",
    ".......obloobbbbbbbboolbo.......",
    "........oboobbbbbbbbboobo.......",
    ".........obobbbbbbbbobo.........",
    "..........obbbbbbbbbbo..........",
    ".........obbbbbddbbbbbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obbbddddbbbbdo.........",
    "..........obbddddbbbdo..........",
    "..........obbbbbbbbbdo..........",
    "...........oobbbbbboo...........",
    ".............oyo.oyoobbo........",
    ".............oyo.oyo.obbo.......",
    ".............oyo.oyo..obbo......",
    ".............oyo.oyo...obo......",
    ".............oyo.oyo....oo......",
    "............oyyyoyyyo...........",
    "...........oyyoyooyoyyo.........",
    "................................",
    "................................"
  ]
});

// ===== m091.js =====
// No.091 アラシタカ — 嵐を起こす大鷹。翼を広げると画面いっぱい（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 91,
  id: "arashitaka",
  name: "アラシタカ",
  category: "あらしモンスター",
  desc: "つばさを ひとふり すると あらしが まきおこる。やまの いただきで そらを にらみ つづける。",
  stage: 3,
  types: ["normal"],
  stats: { hp: 70, atk: 88, def: 60, spd: 112 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "タカのつめ",   type: "normal", power: 75, acc: 95,  effect: "none" },
    { name: "しっぷうづき", type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "おおあらし",   type: "normal", power: 85, acc: 80,  effect: "spd_down" },
    { name: "あらしおこし", type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c9803c",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c9803c",  // メインの茶（テーマ色・ファミリー共通）
    "d": "#96572a",  // 影の茶
    "l": "#ecb06a",  // ハイライト（翼の刃先）
    "c": "#f5e8c8",  // むねのクリーム
    "y": "#f0a32a",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "..oo........................oo..",
    ".obbo......................obbo.",
    ".obllbo..................obllbo.",
    "..obllbo.....oooooo.....obllbo..",
    "..oblllbo...obbbbbbo...oblllbo..",
    "...oblllbo.obbbbbbbbo.oblllbo...",
    "...obllbdo.obowbbwobo.odbllbo...",
    "....obllbdoobowbbwoboodbllbo....",
    ".....oblbdoobboyyobboodblbo.....",
    "......oblbdobbboyobbodblbo......",
    "..........obccccccbbdo..........",
    ".........obccccccccbddo.........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccccccccbbddo........",
    ".........obbccccccbbddo.........",
    "..........obbbbbbbbddo..........",
    "...........oobbbbbboo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "...........oyyyo.oyyyo..........",
    "..........oyyoyo.oyoyyo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "..oo........................oo..",
    ".obbo......................obbo.",
    ".obllbo..................obllbo.",
    "..obllbo.....oooooo.....obllbo..",
    "..oblllbo...obbbbbbo...oblllbo..",
    "...oblllbo.obbbbbbbbo.oblllbo...",
    "...obllbdo.obbbbbbddo.odbllbo...",
    "....obllbdoobbbbbbddoodbllbo....",
    ".....oblbdoobbbbbbddoodblbo.....",
    "......oblbdobbbbbbbbodblbo......",
    "..........obbbbbbbbddo..........",
    ".........obbbbbbbbbbddo.........",
    "........obbbbbdbbdbbbddo........",
    "........obbbbbdbbdbbbddo........",
    "........obbbbdbbbbdbbddo........",
    "........obbbbdbbbbdbbddo........",
    "........obbbdbbbbbbdbddo........",
    "........obbbdbbbbbbdbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    ".........obbbbbbbbbbddo.........",
    "..........obbbbbbbbddo..........",
    "...........oobbbbbboo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "...........oyyyo.oyyyo..........",
    "..........oyyoyo.oyoyyo.........",
    "................................",
    "................................"
  ]
});

// ===== m092.js =====
// No.092 フクロポ — まんまる子フクロウ。眠そうな目（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 92,
  id: "fukuropo",
  name: "フクロポ",
  category: "こふくろうモンスター",
  desc: "ひるまは ずっと うとうと ねむっている。よるに なると めを まんまるに ひらいて おきだす。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 58, atk: 42, def: 55, spd: 35 },
  catchRate: 220,
  evolvesTo: { id: "yorufukuroo", level: 18 },
  moves: [
    { name: "つつきおとし",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "はばたきプレス", type: "normal", power: 55, acc: 90,  effect: "none" },
    { name: "よなきホー",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "うとうと",       type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#c08a4a",
  palette: {
    "o": "#332112",  // アウトライン（暗茶）
    "b": "#c08a4a",  // メインの茶（テーマ色）
    "d": "#8f5f2c",  // 影の茶
    "l": "#e3b878",  // ハイライト
    "c": "#f3e3bd",  // かおとおなかのクリーム
    "y": "#f0a32a",  // くちばし・あし
    "w": "#ffffff"   // 白目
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
    "..........oo........oo..........",
    ".........obbo......obbo.........",
    ".........obbbboooobbbbo.........",
    "........obbbbbbbbbbbbddo........",
    "........obccccccccccbddo........",
    "........obcoooccccooocdo........",
    "........obcwowccccwowcdo........",
    "........obcccccyycccccdo........",
    "........obbbccccccccbbdo........",
    "........olbccccccccccddo........",
    "........olbcdccddccdcddo........",
    "........olbccccccccccddo........",
    "........olbcdccddccdcddo........",
    "........olbccccccccccddo........",
    ".........obbccccccccddo.........",
    ".........obbbbbbbbbbddo.........",
    "..........oobbbbbbbboo..........",
    "............oyyo..oyyo..........",
    "...........oyyyo..oyyyo.........",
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
    "..........oo........oo..........",
    ".........obbo......obbo.........",
    ".........obbbboooobbbbo.........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    "........olbbbbbbbbbbbddo........",
    "........olbbbbbbbbbbbddo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbdbbbbbbbbdbdo........",
    "........olbbbbbbbbbbbddo........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbddbbbbddo.........",
    "..........oobbbbbbbboo..........",
    "............oyyo..oyyo..........",
    "...........oyyyo..oyyyo.........",
    "................................",
    "................................"
  ]
});

// ===== m093.js =====
// No.093 ヨルフクロー — 夜のフクロウ賢者。月の模様の胸羽（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 93,
  id: "yorufukuroo",
  name: "ヨルフクロー",
  category: "よふくろうモンスター",
  desc: "つきのよるに もりの おくで しずかに ほんを よむように ほしを かぞえる。むねの もようは みかづき。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 70, atk: 55, def: 72, spd: 58 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "よるのつばさ", type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "ムーンビーム", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "めいそう",     type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "つきよのうた", type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#8a55d6",
  palette: {
    "o": "#1c1230",  // アウトライン（暗紫）
    "b": "#8a55d6",  // メインの紫（テーマ色）
    "d": "#5c3a96",  // 影の紫・むねのよぞら
    "l": "#b48ae8",  // ハイライト
    "m": "#f5d76a",  // みかづきの金
    "y": "#e8b23c",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo..........oo..........",
    ".......obbo........obbo.........",
    ".......obbboooooooobbbo.........",
    "......obbbbbbbbbbbbbbbbo........",
    "......oboooobbbbbboooodo........",
    "......obwwwwbbbbbbwwwwdo........",
    "......obwoowbbyybbwoowdo........",
    "......obwwwwboyyobwwwwdo........",
    "......obbbbbboyobbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbddo.........",
    ".......olbboddddddobbdo.........",
    ".......olbboddmmddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbboddmmddobbdo.........",
    ".......olbboddddddobbdo.........",
    ".......olbbbbbbbbbbbddo.........",
    "........obbbbbbbbbbddo..........",
    "........oobbbbbbbbbboo..........",
    "..........oyo....oyo............",
    "..........oyo....oyo............",
    ".........oyyyo..oyyyo...........",
    "........oyyoyo..oyoyyo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo..........oo..........",
    ".......obbo........obbo.........",
    ".......obbboooooooobbbo.........",
    "......obbbbbbbbbbbbbbbbo........",
    "......obbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbddo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbbbbbbbbbbbddo.........",
    "........obbbbddbbbbddo..........",
    "........oobbbbbbbbbboo..........",
    "..........oyo....oyo............",
    "..........oyo....oyo............",
    ".........oyyyo..oyyyo...........",
    "........oyyoyo..oyoyyo..........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m094.js =====
// No.094 ハチプチ — ちいさなハチ。おしりの針は飾り（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 94,
  id: "hachipuchi",
  name: "ハチプチ",
  category: "こばちモンスター",
  desc: "おしりの はりは やわらかくて ささらない。おはなの みつを あつめて ほっぺに ためこむ。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 40, atk: 45, def: 38, spd: 62 },
  catchRate: 235,
  evolvesTo: { id: "hachikuin", level: 16 },
  moves: [
    { name: "プチばり",     type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "ずつき",       type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "とびまわる",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "みつあつめ",   type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#f2c530",
  palette: {
    "o": "#332408",  // アウトライン（暗茶）
    "y": "#f2c530",  // メインの黄（テーマ色）
    "d": "#c79410",  // 影の黄
    "k": "#4a3618",  // しまもよう
    "a": "#cfe4f0",  // はね
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・はりのかざり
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
    "..........oo........oo..........",
    "...........oo......oo...........",
    "............oo....oo............",
    "............oooooooo............",
    "......oaaooyyyyyyyyyyooaao......",
    ".....oaaaooywwyyyywwyooaaao.....",
    ".....oaaaooywoyyyyowyooaaao.....",
    "......oaaooypyyooyypyooaao......",
    "..........okkkkkkkkkko..........",
    "..........oyyyyyyyyydo..........",
    "..........okkkkkkkkkko..........",
    "..........oyyyyyyyyydo..........",
    "..........okkkkkkkkkko..........",
    "...........oyyyyyyyydo..........",
    "............oyyyyyydo...........",
    ".............ooooooo............",
    "...............owo..............",
    "...............owo..............",
    "................oo..............",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    "...........oo......oo...........",
    "............oo....oo............",
    "............oooooooo............",
    "......oaaooyyyyyyyyydooaao......",
    ".....oaaaooyyyyyyyyydooaaao.....",
    ".....oaaaooyyyyyyyyydooaaao.....",
    "......oaaooyyyyyyyyydooaao......",
    "..........okkkkkkkkkko..........",
    "..........oyyyyyyyyydo..........",
    "..........okkkkkkkkkko..........",
    "..........oyyyyyyyyydo..........",
    "..........okkkkkkkkkko..........",
    "...........oyyyyyyyydo..........",
    "............oyyyyyydo...........",
    ".............ooooooo............",
    "...............owo..............",
    "...............owo..............",
    "................oo..............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m095.js =====
// No.095 ハチクイン — 女王バチ。ドレスのような羽と王冠（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 95,
  id: "hachikuin",
  name: "ハチクイン",
  category: "じょおうモンスター",
  desc: "はちみつの しろの じょおう。ドレスのような はねを ひろげて まう すがたは とても ゆうが。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 75, atk: 62, def: 60, spd: 68 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "クインばり",     type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "はちのいちげき", type: "normal", power: 80, acc: 80,  effect: "none" },
    { name: "じょおうのめい", type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ロイヤルみつ",   type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#f2c530",
  palette: {
    "o": "#332408",  // アウトライン（暗茶）
    "y": "#f2c530",  // メインの黄（テーマ色）
    "d": "#c79410",  // 影の黄
    "k": "#4a3618",  // しまもよう
    "a": "#cfe4f0",  // ドレスのはね
    "l": "#fae27a",  // ハイライト
    "r": "#e85a5a",  // おうかんのほうせき
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "............oyryryo.............",
    "..........oooooooooooo..........",
    "..........oyyyyyyyyydo..........",
    "..........oyoooyyoooyo..........",
    "..........oywwwyywwwyo..........",
    "..........oywowyywowyo..........",
    "..........oypyyooyypyo..........",
    "..........oyyyyyyyyydo..........",
    "...........oooooooooo...........",
    "........oao..oyyydo..oao........",
    ".......oaao.oyyyyydo.oaao.......",
    "......oaaaookkkkkkkkooaaao......",
    ".....oaaaaooyyyyyyydooaaaao.....",
    ".....oaaaaookkkkkkkkooaaaao.....",
    ".....oaaaaooyyyyyyydooaaaao.....",
    "......oaaaookkkkkkkkooaaao......",
    "......oaaooyyyyyyyyydooaao......",
    ".......oookkkkkkkkkkkkooo.......",
    ".........oyyyyyyyyyyddo.........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........oooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "............oyyyyyo.............",
    "..........oooooooooooo..........",
    "..........oyyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........olyyyyyyyydo..........",
    "..........oyyyyyyyyydo..........",
    "..........oyyyyyyyyydo..........",
    "...........oooooooooo...........",
    "........oao..oyyydo..oao........",
    ".......oaao.oyyyyydo.oaao.......",
    "......oaaaookkkkkkkkooaaao......",
    ".....oaaaaooyyyyyyydooaaaao.....",
    ".....oaaaaookkkkkkkkooaaaao.....",
    ".....oaaaaooyyyyyyydooaaaao.....",
    "......oaaaookkkkkkkkooaaao......",
    "......oaaooyyyyyyyyydooaao......",
    ".......oookkkkkkkkkkkkooo.......",
    ".........oyyyyyyyyyyddo.........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........okkkkkkkkkkkkkko........",
    "........oyyyyyyyyyyyyddo........",
    "........oooooooooooooooo........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m096.js =====
// No.096 コリスン — ドングリを抱えた子リス（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 96,
  id: "korisun",
  name: "コリスン",
  category: "こりすモンスター",
  desc: "おきにいりの どんぐりを むねに だいて はなさない。ふゆに そなえて あなに かくして いる。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 44, atk: 50, def: 40, spd: 58 },
  catchRate: 225,
  evolvesTo: { id: "dongurisuta", level: 17 },
  moves: [
    { name: "しっぽたたき", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "かじりつき",   type: "normal", power: 55, acc: 90,  effect: "none" },
    { name: "どんぐりなげ", type: "grass",  power: 45, acc: 100, effect: "none" },
    { name: "ほおばる",     type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#c87838",
  palette: {
    "o": "#38200e",  // アウトライン（暗茶）
    "r": "#c87838",  // メインのオレンジ茶（テーマ色）
    "d": "#96521e",  // 影
    "l": "#e8a96a",  // ハイライト・まえあし
    "c": "#f6e6c4",  // おなかのクリーム
    "n": "#d9a05c",  // どんぐりのみ
    "k": "#6b4018",  // どんぐりのかさ
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "..........oo......oo............",
    ".........orro....orro..ooo......",
    ".........orrroooorrro.ollro.....",
    "........orrrrrrrrrrddoollro.....",
    "........orworrrrrrowdoolrro.....",
    "........orworrrrrrowdoolrro.....",
    "........orprrccccrprdoolrdo.....",
    "........orrrccccccrrdoolrdo.....",
    ".........orrokkkkordo.olrdo.....",
    ".........orrokkkkordo.orrdo.....",
    ".........orlonnnnoldo.orrdo.....",
    ".........orronnndordo.orddo.....",
    ".........orrronnorrdo.orddo.....",
    ".........orcccccccrdo.orddo.....",
    ".........orcccccccrdoorddo......",
    ".........orrcccccrrdooddo.......",
    ".........oorrrrrrrrooooo........",
    "..........orro..orro............",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo......oo............",
    ".........orro....orro..ooo......",
    ".........orrroooorrro.ollro.....",
    "........orrrrrrrrrrddoollro.....",
    "........olrrrrrrrrrddoolrro.....",
    "........olrrrrrrrrrddoolrro.....",
    "........olrrrrrrrrrddoolrdo.....",
    "........orrrrrrrrrrddoolrdo.....",
    ".........orrrrrrrrrdo.olrdo.....",
    ".........orrrrrrrrrdo.orrdo.....",
    ".........orrdrrrrrddo.orrdo.....",
    ".........orrdrrrrrddo.orddo.....",
    ".........orrdrrrrrddo.orddo.....",
    ".........orrrrrrrrrdo.orddo.....",
    ".........orrrrrrrrrdoorddo......",
    ".........orrrrrrrrrdooddo.......",
    ".........oorrrrrrrrooooo........",
    "..........orro..orro............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m097.js =====
// No.097 ドングリスタ — ドングリ帽子の大リス。しっぽが大木の葉（ノーマル・くさ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 97,
  id: "dongurisuta",
  name: "ドングリスタ",
  category: "おおりすモンスター",
  desc: "どんぐりの かさを ぼうしに している。おおきな はっぱの しっぽで そらを とぶように かっくうする。",
  stage: 2,
  types: ["normal", "grass"],
  stats: { hp: 68, atk: 72, def: 55, spd: 75 },
  catchRate: 105,
  evolvesTo: null,
  moves: [
    { name: "リーフテール",     type: "grass",  power: 65, acc: 90,  effect: "none" },
    { name: "どんぐりばくだん", type: "grass",  power: 70, acc: 85,  effect: "none" },
    { name: "とっしん",         type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "このはがくれ",     type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c87838",
  palette: {
    "o": "#38200e",  // アウトライン（暗茶）
    "r": "#c87838",  // メインのオレンジ茶（テーマ色・ファミリー共通）
    "d": "#96521e",  // 影
    "l": "#e8a96a",  // ハイライト
    "c": "#f6e6c4",  // おなかのクリーム
    "k": "#6b4018",  // どんぐりぼうし
    "g": "#4fae46",  // はっぱのしっぽ
    "e": "#2e7d2e",  // はっぱの影・じく
    "f": "#7fd06a",  // はっぱのハイライト
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・まえば
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............okko..............",
    "..........okkkkkkkkkko..........",
    ".........okkkkkkkkkkkdo...oo....",
    "........oooooooooooooooo.oego...",
    ".........orrrrrrrrrrddo.ogeggo..",
    ".........oroorrrrrroodooggeggo..",
    ".........orworrrrrrowdoofgegggo.",
    ".........orworrrrrrowdofggegggo.",
    ".........orprrccccrprdofggegggo.",
    ".........orrrccwwccrrdofggegggo.",
    ".........orrrccccccrrdofggegggo.",
    "........orrrrrrrrrrrrddoggegggo.",
    "........orrccccccccrrddoggegggo.",
    "........orrccccccccrrddoggeggeo.",
    "........orrccccccccrrddofgeggeo.",
    "........orrccdccccdcrddoggegeo..",
    "........orrccccccccrrddoogegeo..",
    "........orrccdccccdcrddoogeeo...",
    "........orrccccccccrrddo.oeeo...",
    "........orrccccccccrrddo.oeo....",
    ".........orrcccccccrddo.oeo.....",
    ".........orrrrrrrrrrddooeo......",
    ".........oorrrrrrrrrroo.........",
    ".........orrro...orrro..........",
    "........olrrrdo.olrrrdo.........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............okko..............",
    "..........okkkkkkkkkko..........",
    ".........okkkkkkkkkkkdo...oo....",
    "........oooooooooooooooo.oego...",
    ".........orrrrrrrrrrddo.ogeggo..",
    ".........orrrrrrrrrrddooggeggo..",
    ".........olrrrrrrrrrddoofgegggo.",
    ".........olrrrrrrrrrddofggegggo.",
    ".........olrrrrrrrrrddofggegggo.",
    ".........orrrrrrrrrrddofggegggo.",
    ".........orrrrrrrrrrddofggegggo.",
    "........orrrrrrrrrrrrddoggegggo.",
    "........orrdrrrrrrdrrddoggegggo.",
    "........orrdrrrrrrdrrddoggeggeo.",
    "........orrrrrrrrrrrrddofgeggeo.",
    "........orrdrrrrrrdrrddoggegeo..",
    "........orrrrrrrrrrrrddoogegeo..",
    "........orrdrrrrrrdrrddoogeeo...",
    "........orrrrrrrrrrrrddo.oeeo...",
    "........orrrrrrrrrrrrddo.oeo....",
    ".........orrrrrrrrrrddo.oeo.....",
    ".........orrrrrrrrrrddooeo......",
    ".........oorrrrrrrrrroo.........",
    ".........orrro...orrro..........",
    "........olrrrdo.olrrrdo.........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m098.js =====
// No.098 ポワン — ふわふわの火の玉おばけ。しっぽがくるん（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 98,
  id: "powan",
  name: "ポワン",
  category: "ひのたまモンスター",
  desc: "よなかの はかみちに ふわりと あらわれる。しっぽを くるんと まるめて たのしそうに おどる。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 40, atk: 45, def: 35, spd: 75 },
  catchRate: 210,
  evolvesTo: { id: "yurasupi", level: 16 },
  moves: [
    { name: "ポワだま",     type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "くるんテール", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "おどろかし",   type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "ヒトダマッシュ", type: "ghost", power: 55, acc: 90, effect: "none" }
  ],
  themeColor: "#a64ae8",
  palette: {
    "o": "#2a1648",  // アウトライン（暗紫）
    "p": "#a64ae8",  // メインの紫（テーマ色）
    "d": "#7c2cc0",  // 影の紫
    "l": "#d29aff",  // ハイライト
    "w": "#ffffff",  // 白目・きらめき
    "c": "#ff9ad6"   // ほっぺのピンク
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
    "...............oo...............",
    "..............oppo..............",
    ".............olpppo.............",
    "............olpppppo............",
    "...........olppppppdo...........",
    "..........olppppppppdo..........",
    ".........oppwwpppwwppdo.........",
    ".........oppowpppowppdo.........",
    ".........opcpppopppcpdo.ooo.....",
    ".........olppppppppppdoopppo....",
    ".........olppppppppppdoopopo....",
    ".........opppppppppppdoopppo....",
    "..........opppppppppdo..ooo.....",
    "..........opppppppppdo..........",
    "...........opppppppdo...........",
    "...........odpppppddo...........",
    "............odo.odo.............",
    ".............o...o..............",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oppo..............",
    ".............olpppo.............",
    "............olpppppo............",
    "...........olppppppdo...........",
    "..........olppppppppdo..........",
    ".........olppppppppppdo.........",
    ".........olppppppppppdo.........",
    ".........oppppdddppppdo.ooo.....",
    ".........olppdpppdpppdoopppo....",
    ".........olpppdddppppdoopopo....",
    ".........opppppppppppdoopppo....",
    "..........opppppppppdo..ooo.....",
    "..........opppppppppdo..........",
    "...........opppppppdo...........",
    "...........odpppppddo...........",
    "............odo.odo.............",
    ".............o...o..............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m099.js =====
// No.099 ユラスピ — ゆらめく人魂の群れを従えた霊（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 99,
  id: "yurasupi",
  name: "ユラスピ",
  category: "ひとだまモンスター",
  desc: "ゆらゆらと ただよう レイの まわりには いつも ちいさな ひとだまが よりそって とんでいる。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 60, atk: 65, def: 50, spd: 90 },
  catchRate: 120,
  evolvesTo: { id: "tamashiigari", level: 34 },
  moves: [
    { name: "ひだまれんだ",   type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "むれだまストーム", type: "ghost", power: 65, acc: 90,  effect: "none" },
    { name: "うらめしや",     type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "すりぬけタッチ", type: "normal", power: 45, acc: 100, effect: "none" }
  ],
  themeColor: "#9640dc",
  palette: {
    "o": "#241040",  // アウトライン（暗紫）
    "p": "#9640dc",  // メインの紫（テーマ色）
    "d": "#6c28b0",  // 影の紫
    "l": "#c896ff",  // ハイライト・ひとだま
    "w": "#ffffff"   // 白目・ひとだまのきらめき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "............oo.oo.oo............",
    "...........oppoppoppo...........",
    "..........olppppppppdo..........",
    ".........olppppppppppdo.........",
    ".........olppppppppppdo..ooo....",
    ".........oppwwpppwwppdo.olwlo...",
    ".........oppowpppowppdo.olllo...",
    ".........oppppoooppppdo..ooo....",
    "....ooo..olppppppppppdo.........",
    "...olwlo.olppppppppppdo.........",
    "...olllo.olppppppppppdo.........",
    "....ooo..opppppppppppdo.........",
    ".........opppdpppdpppdo.........",
    ".........opppdpppdpppdo.........",
    ".........opppdpppdpppdo.........",
    ".........opppppppppppdo.........",
    "..........opppppppppdo..........",
    "..........opppppppppdo..........",
    "...........opppppppdo...........",
    "...........odppdppddo...........",
    "............oo.oo.oo............",
    ".............o..o..o............",
    "................o...............",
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
    "................................",
    "............oo.oo.oo............",
    "...........oppoppoppo...........",
    "..........olppppppppdo..........",
    ".........olppppppppppdo.........",
    ".........olppppppppppdo..ooo....",
    ".........olppppppppppdo.olllo...",
    ".........olppppppppppdo.olllo...",
    ".........olppppppppppdo..ooo....",
    "....ooo..olppppppppppdo.........",
    "...olllo.olppppppppppdo.........",
    "...olllo.olppppppppppdo.........",
    "....ooo..oppppdddppppdo.........",
    ".........oppdpppdpppddo.........",
    ".........oppdpppdpppddo.........",
    ".........opppdddpppppdo.........",
    ".........opppppppppppdo.........",
    "..........opppppppppdo..........",
    "..........opppppppppdo..........",
    "...........opppppppdo...........",
    "...........odppdppddo...........",
    "............oo.oo.oo............",
    ".............o..o..o............",
    "................o...............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m100.js =====
// No.100 タマシイガリ — 魂を狩る死神。大鎌とボロボロのマント（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 100,
  id: "tamashiigari",
  name: "タマシイガリ",
  category: "しにがみモンスター",
  desc: "まよえる たましいを おおきな カマで かりとる。ボロボロの マントは よみの くにの においが する。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 70, atk: 115, def: 55, spd: 105 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "こくうのカマ",   type: "ghost",  power: 80, acc: 90,  effect: "none" },
    { name: "ソウルハント",   type: "ghost",  power: 65, acc: 100, effect: "none" },
    { name: "つじかぜぎり",   type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "ボロボロマント", type: "ghost",  power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#9438ec",
  palette: {
    "o": "#1c0c30",  // アウトライン（くらやみ）
    "p": "#9438ec",  // マントの紫（テーマ色）
    "d": "#5c1ca0",  // マントの影
    "l": "#c08aff",  // ハイライト
    "k": "#2e1452",  // フードのなかの闇
    "y": "#ffd84a",  // ひかる目
    "b": "#cfd2e8",  // 大ガマの刃
    "s": "#8e93b8",  // 刃の影
    "w": "#ffffff"   // 刃のきらめき
  },
  front: [
    "................................",
    ".......oooooooooo...............",
    ".....obwbbbbbbbbbbbbo...........",
    ".....osbbbbbbbbbssoooooo........",
    ".....odooooooooo................",
    ".....odo........................",
    ".....odo......ooo...............",
    ".....odo.....opppo..............",
    ".....odo....oppppdo.............",
    ".....odo...opkkkkpdo............",
    ".....odo..opkykkykpdo...........",
    ".....odo..opkykkykpdo...........",
    ".....odo..opkkkkkkpdo...........",
    ".....odo..oppkkkkppdo...........",
    ".....odo.opppppppppddo..........",
    ".....odoopppppppppppppdo........",
    ".....odoooppppppppppddo.........",
    ".....odooppppppppppppddo........",
    ".....odoolpppppppppppddo........",
    ".....odoopppppppppppppddo.......",
    ".....odoopppppppppppppddo.......",
    ".....odooppppppppppppppddo......",
    ".....odooppppppppppppppddo......",
    ".....odoodpppppppppppppddo......",
    ".....odoodppdpppdpppdppddo......",
    ".....odooddo.oddo.oddo.odo......",
    ".....odo.oo...oo...oo...o.......",
    ".....odo........................",
    ".....odo........................",
    ".....ooo........................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "...............oooooooooo.......",
    "...........obbbbbbbbbbbbwbo.....",
    "........oooooossbbbbbbbbbso.....",
    "................ooooooooodo.....",
    "........................odo.....",
    "...............ooo......odo.....",
    "..............opppo.....odo.....",
    ".............odppppo....odo.....",
    "............opppppddo...odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "..........opppppppppddo.odo.....",
    ".........odppppppppppppoodo.....",
    ".........oddppppppppppooodo.....",
    "........oddppppppppppppoodo.....",
    "........oddppppppppppploodo.....",
    ".......oddpppppppppppppoodo.....",
    ".......oddpppppppppppppoodo.....",
    "......oddppppppppppppppoodo.....",
    "......oddppppppppppppppoodo.....",
    "......oddpppppppppppppdoodo.....",
    "......oddppdpppdpppdppdoodo.....",
    "......odo.oddo.oddo.oddoodo.....",
    ".......o...oo...oo...oo.odo.....",
    "........................odo.....",
    "........................odo.....",
    "........................ooo.....",
    "................................",
    "................................"
  ]
});

// ===== m101.js =====
// No.101 コケシコ — 小さなこけしの霊。目が動く（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 101,
  id: "kokeshiko",
  name: "コケシコ",
  category: "こけしモンスター",
  desc: "ふるい こけしに ちいさな たましいが やどった。だれも みていない よるに めだまが きょろりと うごく。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 55, atk: 40, def: 60, spd: 35 },
  catchRate: 220,
  evolvesTo: { id: "ichimatsun", level: 16 },
  moves: [
    { name: "ギョロリ",     type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "こけしずつき", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "たたりタッチ", type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "まわりごま",   type: "normal", power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#e83a5c",
  palette: {
    "o": "#260e14",  // アウトライン（暗えんじ）
    "h": "#4a2430",  // かみの毛
    "g": "#6e3c4e",  // かみのつや
    "f": "#f8e4c8",  // かおのクリーム
    "s": "#e0c0a0",  // かおの影
    "r": "#e83a5c",  // どうたいの赤（テーマ色）
    "d": "#a82240",  // 赤の影
    "w": "#ffffff",  // 白目・はなびら
    "k": "#f49ab0",  // ほっぺ
    "y": "#ffd866"   // はなの中心
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "...........ohhhhhhhho...........",
    "..........ohhhhhhhhhho..........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhffffffffhho.........",
    ".........ohhffffffffhho.........",
    ".........ohhfwwffwwfhho.........",
    ".........ohhfowffowfhho.........",
    ".........ohhkffrfffkhho.........",
    ".........ohhffffffsshho.........",
    "..........oooooooooooo..........",
    "............orrrrrro............",
    "...........orrrrrrrdo...........",
    "...........orrrwwrrdo...........",
    "...........orrwyywrdo...........",
    "...........orrrwwrrdo...........",
    "...........orrrrrrrdo...........",
    "...........orrrrrrrdo...........",
    "...........orrrrrrrdo...........",
    "...........orrrrrrrdo...........",
    "...........odrrrrrddo...........",
    "...........oooooooooo...........",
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
    "................................",
    "................................",
    "............oooooooo............",
    "...........ohhhhhhhho...........",
    "..........ohgghhhhhhho..........",
    ".........ohgghhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    ".........ohhhhhhhhhhhho.........",
    "..........oooooooooooo..........",
    "............orrrrrro............",
    "...........orrrrrrrdo...........",
    "...........orrdrrdrdo...........",
    "...........orrdrrdrdo...........",
    "...........orrdrrdrdo...........",
    "...........orrdrrdrdo...........",
    "...........orrrrrrrdo...........",
    "...........orrrrrrrdo...........",
    "...........orrrrrrrdo...........",
    "...........odrrrrrddo...........",
    "...........oooooooooo...........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m102.js =====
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

// ===== m103.js =====
// No.103 ノロイドール — 呪いの大人形。糸で操る人形たちを従える（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 103,
  id: "noroidooru",
  name: "ノロイドール",
  category: "のろいモンスター",
  desc: "のろいを あつめて おおきく なった にんぎょう。みえない いとで ちいさな にんぎょうたちを あやつる。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 95, atk: 100, def: 85, spd: 60 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "のろいがえし",   type: "ghost",  power: 75, acc: 90,  effect: "none" },
    { name: "あやつりのいと", type: "ghost",  power: 0,  acc: 100, effect: "spd_down" },
    { name: "にんぎょうへい", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "うらみのかみ",   type: "ghost",  power: 65, acc: 100, effect: "atk_down" }
  ],
  themeColor: "#d82a50",
  palette: {
    "o": "#240c12",  // アウトライン（やみ）
    "h": "#2e141c",  // みだれがみ
    "g": "#503042",  // かみのつや
    "f": "#f2dcc0",  // かおのクリーム
    "s": "#d4b08c",  // かおの影
    "r": "#d82a50",  // きものの赤（テーマ色）
    "d": "#921c3c",  // 赤の影
    "w": "#ffffff",  // 白目
    "e": "#ff3860",  // あかく光るひとみ
    "k": "#eb98ac",  // ほっぺ
    "y": "#ffd866"   // おびの黄
  },
  front: [
    "................................",
    "...........oooooooooo...........",
    ".........ohhhhhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    ".......ohghhhhhhhhhhhhgho.......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhffffffffffffhhho......",
    "......ohhhfwwwffffwwwfhhho......",
    "......ohhhfwewffffwewfhhho......",
    "......ohhhfwwwffffwwwfhhho......",
    "......ohhhkffffffffffkhhho......",
    "......ohhhfffoooooofffhhho......",
    "......ohhhffffssssffffhhho......",
    "......ohhhorrrrddrrrrohhho......",
    "..ooooooo.orrrrddrrrrdo.ooooooo.",
    ".offrrrrr.orrrrrrrrrrdo.rrrrffo.",
    "..ooooooo.orwrrrrrrwrdo.ooooooo.",
    "...o.....oyyyyyyyyyyydo.....o...",
    "...o.....orrrrrrrrrrrdo.....o...",
    "...o.....orrrrrrrrrrrdo.....o...",
    "...o....orrrrrrrrrrrrrdo....o...",
    "..ooo...odrrrrrrrrrrrrdo...ooo..",
    ".offfo..odrrrrrrrrrrrrdo..offfo.",
    ".owfwo.odrrrrrrrrrrrrrrdo.owfwo.",
    ".orrro.odrrrrrrrrrrrrrrdo.orrro.",
    ".orrro.oddrrrrrrrrrrrrddo.orrro.",
    "..ooo..oooooooooooooooooo..ooo..",
    "..o.o......oo......oo......o.o..",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "...........oooooooooo...........",
    ".........ohhhhhhhhhhhho.........",
    "........ohhhhhhhhhhhhhho........",
    ".......ohgghhhhhhhhhhhhho.......",
    "......ohgghhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "......ohhhhhhhhhhhhhhhhhho......",
    "..ooooooo.ohhhhhhhhhhho.ooooooo.",
    ".offrrrrr.ohhhhhhhhhhho.rrrrffo.",
    "..ooooooo.ohhoyyoyyohho.ooooooo.",
    "...o.....ohhoyyyyyyohho.....o...",
    "...o.....ohhoyyooyyohho.....o...",
    "...o.....ohhhhhhhhhhhho.....o...",
    "...o....ohhhhhhhhhhhhhho....o...",
    "..ooo...orhhhhhhhhhhhhro...ooo..",
    ".ohhho..orhhhhhhhhhhhhro..ohhho.",
    ".ohhho.orrhhhhhhhhhhhhrro.ohhho.",
    ".orrro.orrhhhhhhhhhhhhrro.orrro.",
    ".orrro.oddhhhhhhhhhhhhddo.orrro.",
    "..ooo..oooooooooooooooooo..ooo..",
    "..o.o......oo......oo......o.o..",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m104.js =====
// No.104 カサボロ — 破れた小さなからかさおばけ。一本足と長い舌（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 104,
  id: "kasaboro",
  name: "カサボロ",
  category: "からかさモンスター",
  desc: "やぶれた かさに たましいが やどった ようかい。ながい したで つうこうにんの あしを ぺろりと なめる。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 45, atk: 50, def: 40, spd: 60 },
  catchRate: 230,
  evolvesTo: { id: "karakasaou", level: 17 },
  moves: [
    { name: "ベロベロン",     type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "ケンケンキック", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "あまやどり",     type: "ghost",  power: 0,  acc: 100, effect: "def_up" },
    { name: "かさぐるま",     type: "ghost",  power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#6a4ae0",
  palette: {
    "o": "#1c1440",  // アウトライン（暗紺）
    "u": "#6a4ae0",  // かさのすみれいろ（テーマ色）
    "d": "#4830a8",  // かさの影・ほね
    "l": "#9a82f0",  // ハイライト
    "t": "#f06080",  // ながい舌
    "w": "#ffffff",  // おおきなひとつ目
    "b": "#c89858"   // 木のあし・げた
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
    "...............oo...............",
    "..............oudo..............",
    "............oluuuudo............",
    "..........oluooooooudo..........",
    "........oluuuowwwwouuudo........",
    "......oluuuuuooowwouuuuudo......",
    ".....oluuuuuuoooooouuuuuddo.....",
    ".....oooooooottooooooooooo......",
    "......oo....ottoobo...oo........",
    ".............otoobo.............",
    "..............o.obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    ".............obbbbbbbo..........",
    "..............oo...oo...........",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............oudo..............",
    "............oluuuudo............",
    "..........oluuuduuuudo..........",
    "........oluudduuudduuudo........",
    "......oluuudduuuudduuuuudo......",
    ".....oluuuudduuuudduuuuuddo.....",
    ".....oooooooooooooooooooooo.....",
    "......oo........obo...oo........",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    "................obo.............",
    ".............obbbbbbbo..........",
    "..............oo...oo...........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m105.js =====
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

// ===== m106.js =====
// No.106 カガミラー — 古鏡の霊。鏡面に違う顔が映っている（ゴースト・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 106,
  id: "kagamiraa",
  name: "カガミラー",
  category: "ふるかがみモンスター",
  desc: "ふるい かがみに すむ レイ。かがみを のぞくと じぶんでは ない だれかの かおが うつると いう。",
  stage: 0,
  types: ["ghost"],
  stats: { hp: 75, atk: 60, def: 95, spd: 55 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "うつしかえし",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "かがみみがき",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "すいこみかがみ", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "ひかりはんしゃ", type: "normal", power: 50, acc: 100, effect: "paralyze" }
  ],
  themeColor: "#9aa2b4",
  palette: {
    "o": "#20242e",  // アウトライン（くろがね）
    "m": "#9aa2b4",  // ぎんのフレーム（テーマ色）
    "s": "#6a7284",  // フレームの影
    "l": "#c8d0dc",  // フレームのハイライト
    "g": "#b8d4e8",  // かがみめんの淡い青
    "b": "#7ea6c4",  // かがみめんの影
    "e": "#3c5064",  // うつりこむ謎の顔
    "w": "#ffffff"   // ひとみのきらめき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..............oooo..............",
    "............oooooooo............",
    "..........olmmmmmmmmso..........",
    ".........olmmoooooommso.........",
    "........olmoggggggggomso........",
    "........ommogggggggbomso........",
    ".......olmoggggggggbbomso.......",
    ".......ommoggggggggbbomso.......",
    ".......ommogeegggeegbboso.......",
    ".......ommogwegggwegbboso.......",
    ".......ommogggggggggbboso.......",
    ".......ommogggggggggbboso.......",
    ".......ommogeeeeeeeebboso.......",
    ".......ommogegegegegbboso.......",
    "........ommogggggbbbomso........",
    "........ommoogggbbboomso........",
    ".........ommoooooooosso.........",
    "..........ommmmsssssso..........",
    "............oooooooo............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    ".............ommsso.............",
    "..........ommmmmmsssso..........",
    "..........oooooooooooo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..............oooo..............",
    "............oooooooo............",
    "..........olmmmmmmmmso..........",
    ".........olmmmmmmmmmmso.........",
    "........olmmmmmmmmmmmmso........",
    "........olmmmssmmssmmmso........",
    ".......olmmsmmssmmsmmmmso.......",
    ".......olmmmsmmmmmmsmmmso.......",
    ".......ommmsmssssmsmmmmso.......",
    ".......ommmsmsmmsmsmmmmso.......",
    ".......ommmsmssssmsmmmmso.......",
    ".......ommmmsmmmmsmmmmmso.......",
    ".......ommmmmssssmmmmmmso.......",
    ".......ommmmmmmmmmmmmmmso.......",
    "........ommmmmmmmmmmmmso........",
    "........ommmmmmmmmmsssso........",
    ".........ommmmmmmmsssso.........",
    "..........ommmmsssssso..........",
    "............oooooooo............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    "..............omso..............",
    ".............ommsso.............",
    "..........ommmmmmsssso..........",
    "..........oooooooooooo..........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m107.js =====
// No.107 カゲコロ — 影から生まれた子犬（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 107,
  id: "kagekoro",
  name: "カゲコロ",
  category: "かげいぬモンスター",
  desc: "かげの なかから うまれた こいぬ。よるの さんぽが だいすきで あさひが のぼると すうっと きえる。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 40, atk: 50, def: 35, spd: 70 },
  catchRate: 200,
  evolvesTo: { id: "kagerouga", level: 18 },
  moves: [
    { name: "かげかみつき", type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "とびかかり",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "よるのとばり", type: "ghost",  power: 0,  acc: 100, effect: "spd_up" },
    { name: "ヤミガブリ",   type: "ghost",  power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a3a8a",
  palette: {
    "o": "#18102e",  // アウトライン（暗紫紺）
    "b": "#4a3a8a",  // 体のメイン（影むらさき）
    "d": "#34256a",  // 影
    "l": "#8a74d8",  // ハイライト（縁のゆらめき）
    "y": "#ffd84a",  // ひかる目
    "w": "#ffffff"   // 目のきらめき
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
    "........oo..........oo..........",
    "........obo........obo..........",
    "........obbo......obbo..........",
    "........obbboooooobbbo..........",
    ".......obbbbbbbbbbbbbbo.........",
    ".......olbbbbbbbbbbbbdo.........",
    ".......obbwybbbbbbwybdo.........",
    ".......obbyybbbbbbyybdo.........",
    ".......obbbbbboobbbbbdo.........",
    ".......odbbbobbbbobbbdo.........",
    ".......odbbbbbbbbbbbddo.........",
    "........oobbbbbbbbbboo..........",
    ".........obbbbbbbbbbo...oo......",
    ".........obllbbbbbddo..obbo.....",
    ".........obllbbbbbddo..obbo.....",
    ".........obllbbbbbddo.obbo......",
    ".........obbbbbbbbddoobbo.......",
    ".........obbbbbbbbddo...........",
    ".........obbobbbbobdo...........",
    ".........obbobbbbobdo...........",
    ".........oooooooooooo...........",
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
    "........oo..........oo..........",
    "........obo........obo..........",
    "........obbo......obbo..........",
    "........obbboooooobbbo..........",
    ".......obbbbbbbbbbbbbbo.........",
    ".......olbbbbbbbbbbbbdo.........",
    ".......olbbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbdo.........",
    ".......odbbbbbbbbbbbddo.........",
    ".......odbbbbbbbbbbbddo.........",
    "........oobbbbbbbbbboo..........",
    ".........obbbbbbbbbbo...oo......",
    ".........obbbbbbbbddo..obbo.....",
    ".........odbbbbbbbddo..obbo.....",
    ".........odbbbbbbbddo.obbo......",
    ".........obbbbbbbbddoobbo.......",
    ".........obbbbbbbbddo...........",
    ".........obbobbbbobdo...........",
    ".........obbobbbbobdo...........",
    ".........oooooooooooo...........",
    "................................",
    "................................"
  ]
});

// ===== m108.js =====
// No.108 カゲロウガ — 輪郭がゆらめく影の狼（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 108,
  id: "kagerouga",
  name: "カゲロウガ",
  category: "かげおおかみモンスター",
  desc: "りんかくが ゆらゆらと ゆらめく かげの おおかみ。つきあかりの したで むれを くんで かりを する。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 55, atk: 75, def: 50, spd: 90 },
  catchRate: 120,
  evolvesTo: { id: "mugenrou", level: 34 },
  moves: [
    { name: "かげのツメ",     type: "ghost",  power: 50, acc: 100, effect: "none" },
    { name: "かみくだき",     type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "シャドウハウル", type: "ghost",  power: 0,  acc: 100, effect: "atk_up" },
    { name: "つきかげダッシュ", type: "ghost", power: 65, acc: 90,  effect: "none" }
  ],
  themeColor: "#44347e",
  palette: {
    "o": "#150f2a",  // アウトライン（暗紫紺）
    "b": "#44347e",  // 体のメイン（影むらさき）
    "d": "#2d2058",  // 影
    "l": "#7c68cc",  // ハイライト（ゆらめく縁）
    "y": "#ffd84a",  // ひかる目
    "w": "#ffffff"   // キバ・目のきらめき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......obo...........",
    ".........obbo....obbo...........",
    ".........obbboooobbbo...........",
    "........obbbbbbbbbbbbo..........",
    "........olbbbbbbbbbbdo..........",
    "........obwybbbbbwybdo..........",
    "........obyybbbbbyybdo..........",
    "........obbbbboobbbbdo..........",
    "........odbbwbbbbwbbdo..........",
    "........odbbbbbbbbbddo...oo.....",
    ".........oobbbbbbbboo...obbo....",
    "........obbbbbbbbbbbbo..obbo....",
    "......ooobllbbbbbbbbdoooobo.....",
    ".......obbllbbbbbbbbbdoobo......",
    ".......obblbbbbbbbbbbdo.........",
    ".......obbbbbbbbbbbbbdo.........",
    ".......odbbbbbbbbbbbddo.........",
    "........obbboooooobbbo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........oooo......oooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".........o..........o...........",
    ".........oo........oo...........",
    ".........obo......obo...........",
    ".........obbo....obbo...........",
    ".........obbboooobbbo...........",
    "........obbbbbbbbbbbbo..........",
    "........olbbbbbbbbbbdo..........",
    "........olbbbbbbbbbbdo..........",
    "........obbbbbbbbbbbdo..........",
    "........obbbbbbbbbbbdo..........",
    "........odbbbbbbbbbbdo..........",
    "........odbbbbbbbbbddo...oo.....",
    ".........oobbbbbbbboo...obbo....",
    "........obbbbbbbbbbbbo..obbo....",
    "......ooobbbbbbbbbbbdoooobo.....",
    ".......obbbbbbbbbbbbbdoobo......",
    ".......odbbbbbbbbbbbbdo.........",
    ".......odbbbbbbbbbbbddo.........",
    ".......odbbbbbbbbbbbddo.........",
    "........obbboooooobbbo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........obbo......obdo..........",
    "........oooo......oooo..........",
    "................................",
    "................................"
  ]
});

// ===== m109.js =====
// No.109 ムゲンロウ — 無限の影を従える大狼。満月を背負う（ゴースト最終形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 109,
  id: "mugenrou",
  name: "ムゲンロウ",
  category: "むげんろうモンスター",
  desc: "むすうの かげを したがえて よるを かける おおかみ。とおぼえを すると よぞらに まんげつが うかぶ という。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 75, atk: 100, def: 65, spd: 110 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "むげんのキバ",   type: "ghost",  power: 80, acc: 85,  effect: "none" },
    { name: "シャドウダイブ", type: "ghost",  power: 65, acc: 95,  effect: "none" },
    { name: "とおぼえ",       type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ムーンスラッシュ", type: "normal", power: 70, acc: 95, effect: "none" }
  ],
  themeColor: "#3c2c78",
  palette: {
    "o": "#120c26",  // アウトライン（暗紫紺）
    "b": "#3c2c78",  // 体のメイン（深い影むらさき）
    "d": "#271b52",  // 影
    "l": "#7c68cc",  // ハイライト（ゆらめく縁）
    "y": "#ffd84a",  // ひかる目
    "w": "#ffffff",  // キバ
    "m": "#f2e6b4",  // 満月
    "n": "#cdb878"   // 月のかげり
  },
  front: [
    ".............mmmmmmm............",
    "...........mmmmmmmmmmn..........",
    "..........mmmmmmmmmmmmn.........",
    ".........mmmmmmmmmmmmmmn........",
    ".........mmmmmmmmmmmmmmn........",
    "........mmommmmmmmmmmommn.......",
    "........mobommmmmmmmobomn.......",
    "........mobommmmmmmmobomn.......",
    "........mobbommmmmmobbomn.......",
    "........obbbboooooobbbbon.......",
    "........obbbbbbbbbbbbbbon.......",
    "........olbbbbbbbbbbbbdon.......",
    "........obbwybbbbbbwybdo........",
    "......ooobbyybbbbbbyybdooo......",
    ".....oo.obbbbbbboobbbbdo.oo.....",
    "....oo..odbbwbbbbbbwbbdo..oo....",
    "........odbbbbbbbbbbbddo........",
    ".........oobbbbbbbbbboo.........",
    ".........obbbbbbbbbbbbo...oo....",
    "......obbllbbbbbbbbbbbdddo.oo...",
    ".....obbllbbbbbbbbbbbbbdddo.obo.",
    ".....obblbbbbbbbbbbbbbbdddoobo..",
    "......odbbbbbbbbbbbbbbbddo......",
    ".......odbbbbbbbbbbbbbddo.......",
    "........obbbboooooobbbbo........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........ooooo.....ooooo.........",
    "................................"
  ],
  back: [
    ".............mmmmmmm............",
    "...........mmmmmmmmmmn..........",
    "..........mmmmmmmmmmmmn.........",
    ".........mmmmmmmmmmmmmmn........",
    ".........mmmmmmmmmmmmmmn........",
    "........mmommmmmmmmmmommn.......",
    "........mobommmmmmmmobomn.......",
    "........mobommmmmmmmobomn.......",
    "........mobbommmmmmobbomn.......",
    "........obbbboooooobbbbon.......",
    "........obbbbbbbbbbbbbbon.......",
    "........olbbbbbbbbbbbbdon.......",
    "........olbbbbbbbbbbbbdo........",
    "......ooobbbbbbbbbbbbbdooo......",
    ".....oo.obbbbbbbbbbbbbdo.oo.....",
    "....oo..odbbbbbbbbbbbddo..oo....",
    "........odbbbbbbbbbbbddo........",
    ".........oobbbbbbbbbboo.........",
    ".........obbbbbbbbbbbbo...oo....",
    "......obbbbbbbbbbbbbbbdddo.oo...",
    ".....obbbbbbbbbbbbbbbbbdddo.obo.",
    ".....odbbbbbbbbbbbbbbbdddoobo...",
    "......odbbbbbbbbbbbbbbbddo......",
    ".......odbbbbbbbbbbbbbddo.......",
    "........obbbboooooobbbbo........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........obbbo.....obbdo.........",
    "........ooooo.....ooooo.........",
    "................................"
  ]
});

// ===== m110.js =====
// No.110 ハカポン — 小さな墓石に手足が生えた子。花を一輪持つ（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 110,
  id: "hakapon",
  name: "ハカポン",
  category: "はかもりモンスター",
  desc: "だれかが わすれた おはかから うまれた。まいにち じぶんに おはなを そなえて しずかに わらう。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 52, atk: 42, def: 68, spd: 33 },
  catchRate: 210,
  evolvesTo: { id: "bochibakera", level: 16 },
  moves: [
    { name: "おはかタッチ", type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "いしつぶて",   type: "rock",   power: 45, acc: 95,  effect: "none" },
    { name: "まもりがため", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "おはなそなえ", type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#8099b3",
  palette: {
    "o": "#16202e",  // アウトライン（暗青灰）
    "g": "#8099b3",  // 墓石の青灰（テーマ色）
    "d": "#4d6b89",  // 影
    "l": "#b8cdde",  // ハイライト
    "w": "#ffffff",  // 白目
    "p": "#f2a4b8",  // 花びら・ほっぺ
    "y": "#ffd866",  // 花のしん
    "v": "#4f9e57"   // くき・コケ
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
    "......opo.......................",
    ".....opypo......................",
    "......opo.......................",
    ".......v.....oooooo.............",
    "......ogo..olggggggdo...........",
    ".......oggolggggggggdo..........",
    "........ooolwogggwogdo..........",
    "..........ogwogggwogdo..........",
    "..........opggggggggpo..........",
    "..........oggggoogggdo..........",
    "..........olgggggggddoo.........",
    "..........olgggddgggdogo........",
    "..........olgddddddgdooo........",
    "..........olgggddgggdo..........",
    "..........olgggggggddo..........",
    "..........ovvggggggddo..........",
    "..........ovgggggggddo..........",
    "..........oggggggggddo..........",
    "..........oggggggggddo..........",
    "..........oooooooooooo..........",
    "............ogo..ogo............",
    "...........oggo..oggo...........",
    "...........oooo..oooo...........",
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
    ".......................opo......",
    "......................opypo.....",
    ".......................opo......",
    ".............oooooo.....v.......",
    "...........olggggggdo..ogo......",
    "..........olggggggggdoggo.......",
    "..........olggggggggdooo........",
    "..........olggdgggggdo..........",
    "..........olgggdggggdo..........",
    "..........olggggdgggdo..........",
    ".........oolgggggggddo..........",
    "........ogolgggggggddo..........",
    "........ooolgggggggddo..........",
    "..........olgggggggddo..........",
    "..........olgggggggddo..........",
    "..........olgggggvvddo..........",
    "..........olggggggvddo..........",
    "..........oggggggggddo..........",
    "..........oggggggggddo..........",
    "..........oooooooooooo..........",
    "............ogo..ogo............",
    "...........oggo..oggo...........",
    "...........oooo..oooo...........",
    "................................"
  ]
});

// ===== m111.js =====
// No.111 ボチバケラ — 墓地の主。石の体に無数のひび、青い炎（ゴースト・いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 111,
  id: "bochibakera",
  name: "ボチバケラ",
  category: "ぼちぬしモンスター",
  desc: "ふるい ぼちを まもる ぬし。からだの ひびから あおい ほのおが もれて よるの はかばを てらす。",
  stage: 2,
  types: ["ghost", "rock"],
  stats: { hp: 75, atk: 65, def: 100, spd: 45 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "あおびだま",   type: "ghost",  power: 50, acc: 95,  effect: "burn" },
    { name: "ぼせきプレス", type: "rock",   power: 70, acc: 90,  effect: "none" },
    { name: "いわがため",   type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "うらみのいし", type: "ghost",  power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#8099b3",
  palette: {
    "o": "#141e2c",  // アウトライン（暗青灰）
    "g": "#8099b3",  // 石の青灰（テーマ色）
    "d": "#4d6b89",  // 影
    "l": "#b8cdde",  // ハイライト
    "n": "#32485f",  // ひび・ほらあな
    "b": "#4ab8e8",  // あおい炎
    "c": "#aef0fa",  // 炎のしん・目のひかり
    "v": "#5a9e5c"   // コケ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollgggggggdo..........",
    ".........olggggggggggdo.........",
    ".........olggggggngggdo.........",
    ".....b...olgggggngggddo.........",
    "....bc...olggggggggggdo....b....",
    "...bcb...olnnnggggnnndo...bcb...",
    "...bcb...ogncnggggncndo...bcb...",
    "....bb...ognnnggggnnndo...bb....",
    ".........ogggggggggggdo.........",
    ".....ooooogngngnggngdooooo......",
    ".....olgoognnnnnnnnngdoogdo.....",
    ".....olgoogggngggggggdoogdo.....",
    ".....olgooggggngggggddoogdo.....",
    ".....olgoovgggngggggddoogdo.....",
    ".....olgoovvggggggngddoogdo.....",
    "....olggoogvggggggggddooggdo....",
    "....olggooggggggggggddooggdo....",
    "....ooooooggggggggggddoooooo....",
    ".........oooooooooooooo.........",
    ".......olggggggggggggggdo.......",
    ".......olggggggggggggggdo.......",
    ".......olggngggggggngggdo.......",
    ".......olggggggggggggggdo.......",
    ".......ogggggggggggggggdo.......",
    ".......ovgggggggggggggddo.......",
    ".......oooooooooooooooooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ollgggggggdo..........",
    ".........olggggggggggdo.........",
    ".........olgggnggggggdo.........",
    ".....b...olggggngggdddo.........",
    "....bc...olggggggggggdo....b....",
    "...bcb...olggggggggggdo...bcb...",
    "...bcb...olgggnggggggdo...bcb...",
    "....bb...olggggngggggdo...bb....",
    ".........ogggggnggggddo.........",
    ".....ooooogggggggngggdooooo.....",
    ".....olgoogggggggggnggdoogdo....",
    ".....olgoovggggggggggdoogdo.....",
    ".....olgoovvggggggggddoogdo.....",
    ".....olgoogvgggngggggddoogdo....",
    ".....olgooggggggggggddoogdo.....",
    "....olggooggggngggggddooggdo....",
    "....olggooggggggggggddooggdo....",
    "....ooooooggggggggggddoooooo....",
    ".........oooooooooooooo.........",
    ".......olggggggggggggggdo.......",
    ".......olggggggggggggggdo.......",
    ".......olgngggggggggnggdo.......",
    ".......olggggggggggggggdo.......",
    ".......ogggggggggggggggdo.......",
    ".......ovgggggggggggggddo.......",
    ".......oooooooooooooooooo.......",
    "................................"
  ]
});

// ===== m112.js =====
// No.112 スヤバク — いつも眠そうな子バク。夢を少し食べる（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 112,
  id: "suyabaku",
  name: "スヤバク",
  category: "ゆめみモンスター",
  desc: "いつも うとうと ねむっている。みみもとで いい ゆめを すこしだけ たべて おおきく なるという。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 68, atk: 42, def: 45, spd: 35 },
  catchRate: 220,
  evolvesTo: { id: "yumekurai", level: 17 },
  moves: [
    { name: "ゆめかじり",   type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "ずつき",       type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "すやすや",     type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "あくびのかぜ", type: "ghost",  power: 50, acc: 90,  effect: "spd_down" }
  ],
  themeColor: "#c878c4",
  palette: {
    "o": "#2c1633",  // アウトライン（暗紫）
    "m": "#c878c4",  // 体のもも紫（テーマ色）
    "d": "#8e4a8e",  // 影
    "l": "#ecaee4",  // ハイライト・しま
    "c": "#f6e3f0",  // はな先・おなか
    "y": "#ffe27a",  // ゆめのほし
    "w": "#ffffff"   // きらめき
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
    "........................y.......",
    ".......................yyy.w....",
    "........................y.......",
    ".........omo....odo.............",
    "........ommmoooodddo............",
    "........olmmmmmmmmdo............",
    "........olmmmmmmmmdo............",
    "........omoommmoomdo............",
    "....oooo.ommmmmmmmmdo...........",
    "...ocmmmmmmmmmmmmddo............",
    "....oooo.ommmmmmmmmmmddo........",
    "........omcccmmmmlmlddo.........",
    "........omccccmmmmlmddo.........",
    "........omccccmmmmmmddoo........",
    "........omccccmmmmmmddodo.......",
    "........ommccccmmmmdddoo........",
    ".........ommccmmmmmddo..........",
    ".........ooooooooooooo..........",
    "..........omo....odo............",
    "..........omo....odo............",
    "..........omo....odo............",
    "..........ooo....ooo............",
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
    ".......y........................",
    "....w.yyy.......................",
    ".......y........................",
    ".........omo....odo.............",
    "........ommmoooodddo............",
    "........olmmmmmmmmdo............",
    "........olmmmmmmmmdo............",
    "........ommmmmmmmmdo............",
    "........ommmmmmmmmdo............",
    "........ommmmmmmmmmmddo.........",
    "........omlmmlmmlmmmddo.........",
    "........ommlmmlmmlmmddo.........",
    "........omlmmlmmlmmmddo.........",
    "........ommmmmmmmmmmddo.........",
    "........ommmmmmdommmddo.........",
    "........ommmmmmmmmmdddo.........",
    ".........ommmmmmmmmddo..........",
    ".........ooooooooooooo..........",
    "..........omo....odo............",
    "..........omo....odo............",
    "..........omo....odo............",
    "..........ooo....ooo............",
    "................................"
  ]
});

// ===== m113.js =====
// No.113 ユメクライ — 悪夢を食べ尽くす大バク。鼻が長く星模様（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 113,
  id: "yumekurai",
  name: "ユメクライ",
  category: "ゆめくいモンスター",
  desc: "わるい ゆめを たべつくす おおきな バク。せなかの ほしもようは たべた ゆめの かずだけ ふえる。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 98, atk: 72, def: 60, spd: 40 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "あくむぐい",     type: "ghost",  power: 75, acc: 90,  effect: "none" },
    { name: "ねがえりプレス", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "こもりうた",     type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "ゆめうつつ",     type: "ghost",  power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#a04fae",
  palette: {
    "o": "#241229",  // アウトライン（暗紫）
    "m": "#a04fae",  // 体のふかい紫（テーマ色）
    "d": "#6e3380",  // 影
    "l": "#d18fd6",  // ハイライト
    "c": "#efd9ee",  // せなかのあわい毛
    "y": "#ffe27a",  // ほしもよう
    "w": "#ffffff"   // 目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo....oo................",
    ".......ommooooddo...............",
    "......olmmmmmmmmdo..............",
    "......omoommmoomdo..............",
    "......omwommmwomdo..............",
    "......ommmmmmmmmdo..............",
    ".....ommmmmmmmmmdo..............",
    "....ommmmmmmmmmmdooooooooo......",
    "....omommmmmmmmmmmccccccccdo....",
    "....omommmmmmmmmmmcccyccccdo....",
    "....omommmmmmmmmmmccccccycdo....",
    "....omommmmmmmmmmmccccccccdo....",
    "....omommmmmmmmmmmcyccccccdo....",
    "....omommmmmmmmmmmmcccccccdo....",
    "....omommmmmmmmmmmmmccccdddo....",
    "....omommmmmmmmmmmmmmmmmmmdo....",
    "...ommommmmmmmmmmmmmmmmmddo.....",
    "...oooommmmmmmmmmmmmmmmdddo.....",
    "........ommmmmmmmmmmmdddo.......",
    ".........ooooooooooooooo........",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........ooo.ooo..ooo.ooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo......oo...........",
    "..........ommooooooddo..........",
    ".........olmmmmmmmmmmdo.........",
    ".........olmmmmmmmmmmdo.........",
    ".........ommmmmmmmmmmdo.........",
    ".........ommmmmmmmmmmdo.........",
    "......oommmmmmmmmmmmmmddoo......",
    ".....olmmccccccccccccccccdo.....",
    ".....olmccccycccccccccccmdo.....",
    ".....olmcccccccccyccccccmdo.....",
    ".....olmccccccccccccccccmdo.....",
    ".....olmccycccccccccccycmdo.....",
    ".....olmmccccccccccccccmmdo.....",
    ".....olmmmccccccccccccmmmdo.....",
    ".....ommmmmccccccccccmmmddo.....",
    ".....ommmmmmmmmmmmmmmmmmddo.....",
    ".....ommmmmmmmmodmmmmmmmddo.....",
    "......ommmmmmmmmmmmmmmdddo......",
    ".......ommmmmmmmmmmmmdddo.......",
    "........oooooooooooooooo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........ooo.ooo..ooo.ooo........",
    "................................"
  ]
});

// ===== m114.js =====
// No.114 オメンガラ — 持ち主を失ったお面の妖怪。裏側は空っぽ（ゴースト・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 114,
  id: "omengara",
  name: "オメンガラ",
  category: "おめんモンスター",
  desc: "まつりの よるに すてられた おめん。かぶってくれる あたらしい もちぬしを いまも さがしている。",
  stage: 0,
  types: ["ghost"],
  stats: { hp: 60, atk: 85, def: 55, spd: 90 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "うらみがお",   type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "おめんなげ",   type: "ghost",  power: 45, acc: 100, effect: "none" },
    { name: "かおまね",     type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "ひまつりのひ", type: "fire",   power: 55, acc: 90,  effect: "burn" }
  ],
  themeColor: "#d8402e",
  palette: {
    "o": "#261016",  // アウトライン（暗赤黒）
    "r": "#d8402e",  // お面の赤（テーマ色）
    "s": "#952518",  // 影の赤
    "l": "#f2796a",  // ハイライト
    "w": "#f5ede2",  // しろい模様・歯
    "y": "#f0c050",  // 金のつの
    "n": "#3a1220",  // うつろな目のあな
    "g": "#aee8d8",  // あやしいひかり
    "v": "#5a4a66"   // ぼろぬの
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........oyo........oyo.........",
    ".........oyooooooooooyo.........",
    "........olrrrrrrrrrrrrso........",
    ".......olrwwrrrrrrrrwwrso.......",
    ".......orwwwwrrrrrrwwwwso.......",
    ".......orwnnwrrrrrrwnnwso.......",
    ".......ornnnnrrrrrrnnnnso.......",
    ".......orngnnrrrrrrngnnso.......",
    ".......orrnnrrrrrrrrnnrso.......",
    ".......orrrrrrroorrrrrrso.......",
    ".......orwwrrrrrrrrrrwwso.......",
    ".......orooooooooooooooso.......",
    ".......orowwowwowwowwooso.......",
    "........orooooooooooooso........",
    ".........orrrrrrrrrrrso.........",
    "..........orrrrrrrrrso..........",
    "............orrrrrso............",
    "..............oooo..............",
    "............ovo..ovo............",
    "............ovo..ovo............",
    "...........ovo...ovo............",
    "...........ovo....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo......ovo..........",
    "..........oo.......ovo..........",
    "...................oo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........o..........o..........",
    ".........oyo........oyo.........",
    ".........oyooooooooooyo.........",
    "........ornnnnnnnnnnnnro........",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornggnnnnnnnnggnro.......",
    ".......ornwgnnnnnnnngwnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......orvvvvvvvvvvvvvvro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    ".......ornnnnnnnnnnnnnnro.......",
    "........ornnnnnnnnnnnnro........",
    ".........ornnnnnnnnnnro.........",
    "..........ornnnnnnnnro..........",
    "............ornnnnro............",
    "..............oooo..............",
    "............ovo..ovo............",
    "............ovo..ovo............",
    "...........ovo...ovo............",
    "...........ovo....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo.....ovo...........",
    "..........ovo......ovo..........",
    "..........oo.......ovo..........",
    "...................oo...........",
    "................................"
  ]
});

// ===== m115.js =====
// No.115 ホネカブリ — 骨をかぶった小さな霊。骨は拾い物（ゴースト・いわ・単独）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 115,
  id: "honekaburi",
  name: "ホネカブリ",
  category: "ほねかぶりモンスター",
  desc: "ひろった ほねを かぶると あんしんできる。ほねを とられると なきながら あたらしいのを さがす。",
  stage: 0,
  types: ["ghost", "rock"],
  stats: { hp: 70, atk: 55, def: 95, spd: 50 },
  catchRate: 130,
  evolvesTo: null,
  moves: [
    { name: "ほねハンマー", type: "rock",   power: 60, acc: 90,  effect: "none" },
    { name: "おばけタッチ", type: "ghost",  power: 45, acc: 100, effect: "none" },
    { name: "ほねにこもる", type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "のろいのほね", type: "ghost",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#8474a4",
  palette: {
    "o": "#221a2e",  // アウトライン（暗紫）
    "p": "#8474a4",  // 体のうす紫（テーマ色）
    "d": "#5c4e7a",  // 影
    "l": "#b2a6cc",  // ハイライト
    "k": "#eae6dc",  // ほねの白
    "s": "#b6b0a2",  // ほねの影
    "w": "#ffffff"   // 目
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
    "............oooooooo............",
    "..........okkkkkkkkkso..........",
    ".........okkkkkkkkkkkso.........",
    ".........okoookkkoookso.........",
    ".........okowokkkowokso.........",
    ".........okowokkkowokso.........",
    ".........okkkkkkkkkkkso.........",
    ".........okokokokokokso.........",
    "..........oppppoopppdo..........",
    ".........opppppppppppdo.........",
    ".....oko.opppppppppppdo.oko.....",
    "....okkkkppkkkkkkkkkkppkkkko....",
    ".....oko.opppppppppppdo.oko.....",
    ".........olpppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........oppooppdoopddo.........",
    "..........oo..ooo..ooo..........",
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
    "............oooooooo............",
    "..........okkkkkkkkkso..........",
    ".........okkkkkkkkkkkso.........",
    ".........okkkkskkkkkkso.........",
    ".........okkkkkskkkkkso.........",
    ".........okkkkkkskkkkso.........",
    ".........okkkkkkkkkkkso.........",
    ".........okokokokokokso.........",
    "..........opppppppppdo..........",
    ".........opppppppppppdo.........",
    ".....oko.opppppppppppdo.oko.....",
    "....okkko.opppppppppdo.okkko....",
    ".....oko.opppppppppppdo.oko.....",
    ".........olpppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........opppdpppppdddo.........",
    ".........oppppppppppddo.........",
    ".........oppppppppppddo.........",
    ".........oppooppdoopddo.........",
    "..........oo..ooo..ooo..........",
    "................................"
  ]
});

// ===== m116.js =====
// No.116 チビリュウ — 小さな西洋竜の子。翼はまだ飾り（ドラゴン・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 116,
  id: "chibiryuu",
  name: "チビリュウ",
  category: "こりゅうモンスター",
  desc: "うまれたばかりの こりゅう。つばさは まだ ちいさくて とべないが まいにち はばたく れんしゅうを している。",
  stage: 1,
  types: ["dragon"],
  stats: { hp: 52, atk: 56, def: 44, spd: 53 },
  catchRate: 225,
  evolvesTo: { id: "soraryuuga", level: 16 },
  moves: [
    { name: "ちびブレス",   type: "dragon", power: 40, acc: 100, effect: "none" },
    { name: "かみつき",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "はねやすめ",   type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "りゅうのしっぽ", type: "dragon", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a6ce8",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#4a6ce8",  // メインの青
    "d": "#3148b8",  // 影の青
    "l": "#91aaff",  // ハイライト
    "c": "#f3e9c6",  // おなかのクリーム
    "y": "#ffd866",  // 角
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
    "............oo.....oo...........",
    "...........oyyo...oyyo..........",
    "..........ooyyoooooyyoo.........",
    ".........oblbbbbbbbbbbdo........",
    "........oblbbbbbbbbbbbbdo.......",
    "........obwwwbbbbbbwwwbdo.......",
    "........obwowbbbbbbwowbdo.......",
    "........obpbbbbbbbbbbpbdo.......",
    "........obbboobbbbbbbbdo........",
    ".........obbbbbbbbbbbbdo........",
    "......o...oobbbbbbbboo...o......",
    ".....obo..obccccccccdo..obo.....",
    "....obbo..obccccccccdo..obbo....",
    "....oddo..obccccccccdo..oddo....",
    "..........obccccccccdo..........",
    "..........obccccccccdo...oo.....",
    "..........obbccccccbdo...obo....",
    "..........obbbbbbbbbbdo.obdo....",
    "..........oobbbbbbbboooobddo....",
    "..........obbo..obbo............",
    "..........oooo..oooo............",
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
    "............oo.....oo...........",
    "...........oyyo...oyyo..........",
    "..........ooyyoooooyyoo.........",
    ".........oblbbbbbbbbbbdo........",
    "........oblbbbbbbbbbbbbdo.......",
    "........oblbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbbdo........",
    ".........obbbbbbbbbbbddo........",
    "......o...oobbbbbbbboo...o......",
    ".....obo..obbbbbbbbbdo..obo.....",
    "....obbo..obbbbbbbbbdo..obbo....",
    "....oddo..odbbbbbbbddo..oddo....",
    "..........obbbbbbbbbdo..........",
    ".....oo...obbbbbbbbbdo..........",
    "....obo...obbbbbbbbbdo..........",
    "....obdo..obbbbbbbbbbdo.........",
    "....obddoooobbbbbbbboo..........",
    "..........obdo..obdo............",
    "..........oooo..oooo............",
    "................................"
  ]
});

// ===== m117.js =====
// No.117 ソラリュウガ — 大空を舞う若竜。立派な翼（ドラゴン・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 117,
  id: "soraryuuga",
  name: "ソラリュウガ",
  category: "わかりゅうモンスター",
  desc: "りっぱな つばさで おおぞらを じゆうに まう。かぜの ながれを よむ ちからは どんな とりにも まけない。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 66, atk: 74, def: 54, spd: 86 },
  catchRate: 120,
  evolvesTo: { id: "tenryuuoo", level: 36 },
  moves: [
    { name: "ドラゴクロー", type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "つばさうち",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "そらをまう",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "そらのいぶき", type: "dragon", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a6ce8",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#4a6ce8",  // メインの青
    "d": "#3148b8",  // 影の青
    "l": "#91aaff",  // ハイライト
    "c": "#f3e9c6",  // むねのクリーム
    "y": "#ffd866",  // 角
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    "..........oyo......oyo..........",
    "...........oyoooooooyo..........",
    "..........obllbbbbbbbdo.........",
    ".o.......obwwwbbbwwwbdo......o..",
    ".oo......obwowbbbwowbdo.....oo..",
    ".obo.....obbbbboobbbbdo....obo..",
    ".obbo.....obbbbbbbbbdo....obbo..",
    ".obbbo....oobbbbbbboo....obbbo..",
    ".obbbbo..oobccccccbdoo..obbbbo..",
    ".obbbbboobbbccccccbbbdoobbbbbo..",
    ".obbdbbobbbccccccccbbdoobbdbbo..",
    "..obdbboobbbccccccccbbdoobbdbo..",
    "...obbo.obbbccccccccbbdo.obbo...",
    "....odo..obbbccccccbbbdo..odo...",
    "..........obbbccccccbbdo........",
    "..........obbbbccccbbbdo........",
    "..........obbbbbbbbbbdo.........",
    "...........obbbbbbbbdo....oo....",
    "...........obbbbbbbbdo...obbo...",
    "..........obbbbbbbbbbdo..obbo...",
    "..........obbbbddbbbbdo..obdo...",
    "..........obbbodobbbdoooobdo....",
    "..........obbdo.obbdo...oddo....",
    "..........obbdo.obbdo....oo.....",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    "..........oyo......oyo..........",
    "...........oyoooooooyo..........",
    "..........obllbbbbbbbdo.........",
    ".o.......oblbbbbbbbbbdo......o..",
    ".oo......obbbbbbbbbbbdo.....oo..",
    ".obo.....obbbbbbbbbbddo....obo..",
    ".obbo.....obbbbbbbbddo....obbo..",
    ".obbbo....oobbbbbbboo....obbbo..",
    ".obbbbo..oobbbbbbbbdoo..obbbbo..",
    ".obbbbboobbbbbbbbbbbbdoobbbbbo..",
    ".obbdbbobbbbbbbbbbbbbdoobbdbbo..",
    "..obdbboobbbbbbbbbbbbbdoobbdbo..",
    "...obbo.obbbbbbbbbbbbbdo.obbo...",
    "....odo..obbbbbbbbbbbbdo..odo...",
    "..........obbbbbbbbbbbdo........",
    "..........obbbbbbbbbbbdo........",
    "..........obbbbbbbbbbdo.........",
    "....oo.....obbbbbbbbdo..........",
    "...obbo....obbbbbbbbdo..........",
    "...obbo..obbbbbbbbbbdo..........",
    "...obdo..obbbbddbbbbdo..........",
    "....obdoooobbbodobbbdo..........",
    "..........obbdo.obbdo...........",
    "..........obbdo.obbdo...........",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ]
});

// ===== m118.js =====
// No.118 テンリュウオー — 天空の竜王。雲をまとい、角が王冠（ドラゴン・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 118,
  id: "tenryuuoo",
  name: "テンリュウオー",
  category: "りゅうおうモンスター",
  desc: "てんくうの くもの うえに すむ りゅうの おう。つのは おうかんの かたちを しており かみなりぐもを したがえる。",
  stage: 3,
  types: ["dragon"],
  stats: { hp: 92, atk: 102, def: 78, spd: 93 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "テンクウハ",   type: "dragon",   power: 85, acc: 85,  effect: "none" },
    { name: "らいうんのキバ", type: "electric", power: 60, acc: 95,  effect: "paralyze" },
    { name: "くもをまとう",  type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "おうのいちげき", type: "normal",   power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3d5fe0",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#3d5fe0",  // メインの青
    "d": "#2a41b0",  // 影の青
    "l": "#8ea6ff",  // ハイライト
    "c": "#f3e9c6",  // むねのクリーム
    "y": "#ffd866",  // 王冠の角
    "w": "#ffffff"   // 白目・雲
  },
  front: [
    "................................",
    "............o..o..o.............",
    "...........oyooyooyo............",
    "...........oyyoyyoyyo...........",
    "..........ooyyyyyyyyoo..........",
    "..........obbbbbbbbbbdo.........",
    "o.........obbbbbbbbbbdo.......o.",
    "oo.......obwwbbbbbbwwbdo.....oo.",
    "obo......obowbbbbbbowbdo....obo.",
    "obbo.....obbbbbbbbbbbbdo...obbo.",
    "obbbo....obbbboobbbbbdo...obbbo.",
    "obbbbo....obbbbbbbbbdo...obbbbo.",
    "obbbbbo...oobbbbbbboo...obbbbbo.",
    "obbdbbbo.oobccccccbdoo.obbbdbbo.",
    "obbdbbboobbbccccccbbbdoobbbdbbo.",
    ".obdbbboobbccccccccbbdoobbbdbo..",
    ".obdbbo.obbbccccccccbbdo.obbdbo.",
    "..obbo..obbbccccccccbbdo..obbo..",
    "...odo..obbbbccccccbbbdo...odo..",
    "........obbbbccccccbbbdo........",
    "........obbbbbccccbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    ".......obbbbbbbbbbbbbbbdo.......",
    "....oo.obbbbbbddbbbbbbbdo.oo....",
    "...owwoobbbbbbbbbbbbbbdoowwo....",
    "..owwwwoobbbbbbbbbbbboowwwwo....",
    ".owwwwwwoobbbbbbbbbboowwwwwwo...",
    "owwwwwwwoobbbbobbbbboowwwwwwwo..",
    "owwwwwwo.obbbdo.obbbdo.owwwwwwo.",
    ".owwwwo..obbbdo.obbbdo..owwwwo..",
    "..oooo...oooooo.oooooo...oooo...",
    "................................"
  ],
  back: [
    "................................",
    "............o..o..o.............",
    "...........oyooyooyo............",
    "...........oyyoyyoyyo...........",
    "..........ooyyyyyyyyoo..........",
    "..........obbbbbbbbbbdo.........",
    "o.........obbbbbbbbbbdo.......o.",
    "oo.......obbbbbbbbbbbbdo.....oo.",
    "obo......obllbbbbbbbbbdo....obo.",
    "obbo.....obbbbbbbbbbbbdo...obbo.",
    "obbbo....obbbbbbbbbbbdo...obbbo.",
    "obbbbo....obbbbbbbbbdo...obbbbo.",
    "obbbbbo...oobbbbbbboo...obbbbbo.",
    "obbdbbbo.oobbbbbbbbdoo.obbbdbbo.",
    "obbdbbboobbbbbbbbbbbbdoobbbdbbo.",
    ".obdbbboobbbbbbbbbbbbdoobbbdbo..",
    ".obdbbo.obbbbbbbbbbbbbdo.obbdbo.",
    "..obbo..obbbbbddbbbbbbdo..obbo..",
    "...odo..obbbbbddbbbbbbdo...odo..",
    "........obbbbbbddbbbbbdo........",
    "........obbbbbbddbbbbbdo........",
    "........obbbbbbddbbbbbdo........",
    ".......obbbbbbbddbbbbbbdo.......",
    "....oo.obbbbbbddbbbbbbbdo.oo....",
    "...owwoobbbbbbbbbbbbbbdoowwo....",
    "..owwwwoobbbbbbbbbbbboowwwwo....",
    ".owwwwwwoobbbbbbbbbboowwwwwwo...",
    "owwwwwwwoobbbbobbbbboowwwwwwwo..",
    "owwwwwwo.obbddo.obbddo.owwwwwwo.",
    ".owwwwo..obbddo.obbddo..owwwwo..",
    "..oooo...oooooo.oooooo...oooo...",
    "................................"
  ]
});

// ===== m119.js =====
// No.119 カワタツ — 川にすむ和風の子龍。ヒゲが短い（ドラゴン・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 119,
  id: "kawatatsu",
  name: "カワタツ",
  category: "こたつモンスター",
  desc: "きれいな かわの そこに すむ こりゅう。みじかい ヒゲで みずの ながれを かんじとり あめの ひは おおはしゃぎ。",
  stage: 1,
  types: ["dragon"],
  stats: { hp: 56, atk: 46, def: 52, spd: 51 },
  catchRate: 230,
  evolvesTo: { id: "takitatsuga", level: 18 },
  moves: [
    { name: "こりゅうのキバ", type: "dragon", power: 40, acc: 100, effect: "none" },
    { name: "みずはじき",   type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "かわあそび",   type: "water",  power: 0,  acc: 100, effect: "heal" },
    { name: "しっぽはらい", type: "normal", power: 35, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#2fb8a8",
  palette: {
    "o": "#0f3230",  // アウトライン（暗青緑）
    "t": "#2fb8a8",  // メインの青緑
    "d": "#1e8a80",  // 影
    "l": "#8ce8d8",  // ハイライト
    "c": "#f3efd2",  // おなか・つの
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
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otwwwttttttwwwtdo.......",
    "........otwowttttttwowtdo.......",
    "........otpttttttttttptdo.......",
    "...oo...otttoottttttttdo...oo...",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    "..........otccccccccdo..........",
    "..........otccccccccdo....oo....",
    "..........otccccccccdo...otto...",
    "..........otccccccccdo...otto...",
    "..........ottcccccctdo...otdo...",
    "..........ottttttttttdo.otdo....",
    "..........oottttttttoooottdo....",
    "..........otto..otto............",
    "..........oooo..oooo............",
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
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otltttttttttttddo.......",
    "........otttttttttttttddo.......",
    "........otttttttttttttddo.......",
    "...oo...otttttttttttttdo...oo...",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    "..........ottttddtttdo..........",
    ".....oo...ottttddtttdo..........",
    "....otto..ottttddtttdo..........",
    "....otto..ottttddtttdo..........",
    "....otdo..ottttddtttdo..........",
    "....otdo.ottttttttttdo..........",
    "....otdooooottttttttoo..........",
    "..........otdo..otdo............",
    "..........oooo..oooo............",
    "................................",
    "................................"
  ]
});

// ===== m120.js =====
// No.120 タキタツガ — 滝を登る龍。長い体に波模様（ドラゴン/みず・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 120,
  id: "takitatsuga",
  name: "タキタツガ",
  category: "たきのぼりモンスター",
  desc: "たきを のぼりきった たつのこが すがたを かえた。なみの もようは のぼった たきの かずだけ ふえると いう。",
  stage: 2,
  types: ["dragon", "water"],
  stats: { hp: 72, atk: 64, def: 62, spd: 88 },
  catchRate: 115,
  evolvesTo: { id: "unryuuga", level: 34 },
  moves: [
    { name: "さかのぼり",   type: "water",  power: 60, acc: 95,  effect: "spd_up" },
    { name: "りゅうのうねり", type: "dragon", power: 65, acc: 90,  effect: "none" },
    { name: "なみしぶき",   type: "water",  power: 45, acc: 100, effect: "none" },
    { name: "みずのころも", type: "water",  power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#26ada0",
  palette: {
    "o": "#0f3230",  // アウトライン（暗青緑）
    "t": "#26ada0",  // メインの青緑
    "d": "#187f78",  // 影
    "l": "#8ce8d8",  // ハイライト・なみがしら
    "c": "#f3efd2",  // はら・なみもよう・つの
    "w": "#ffffff",  // 白目
    "p": "#f4a0b0"   // ほっぺ
  },
  front: [
    "................................",
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otwwwttttttwwwtdo.......",
    "........otwowttttttwowtdo.......",
    "..ooo...otpttttttttttptdo...ooo.",
    ".oo.....otttoottttttttdo.....oo.",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    ".........ottcccccccttdo.........",
    ".........ottcccccccttdo.........",
    "..........ottccccccttddo........",
    "...........ottccccccttddo.......",
    "............ottccccccttddo......",
    ".............ottcccccttddo......",
    "..............otttccttttdo......",
    "...............otttcctttdo......",
    "...............otltcctttdo......",
    "...............otttcctttdo......",
    "...............otltcctttdo......",
    "..............ootttccttttdo.....",
    "....oo......oottttcctttddo......",
    "...otlo..oottttttcctttddo.......",
    "...otllooottttttcctttddo........",
    "..otlldttcttctttccttttdo........",
    "..ottddtttctttctttttttddo.......",
    "...oddtttttttttttttttddo........",
    "....ooooooooooooooooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "............oo.....oo...........",
    "...........occo...occo..........",
    "..........ooccoooooccoo.........",
    ".........otlttttttttttdo........",
    "........otlttttttttttttdo.......",
    "........otlttttttttttttdo.......",
    "........otttttttttttttddo.......",
    "..ooo...otttttttttttttddo...ooo.",
    ".oo.....otttttttttttttdo.....oo.",
    ".........ottttttttttttdo........",
    "..........oottttttttoo..........",
    ".........otttdddddtttdo.........",
    ".........otttdddddtttdo.........",
    "........otttdddddtttdo..........",
    ".......otttdddddtttdo...........",
    ".......ottdddddtttdo............",
    ".......otdddddtttdo.............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddtttdo..............",
    ".......ottdddttttdo.............",
    "........ottdddtttttdo...........",
    ".........oottddtttttddo...oo....",
    "..........ootttddtttttdo.olto...",
    "...........ootttddttttdoollto...",
    ".....otttcttcttttttttdddlltdo...",
    "....oddtttctttctttttttdddo......",
    ".....oodddttttttttttdddoo.......",
    "......ooooooooooooooooo.........",
    "................................"
  ]
});

// ===== m121.js =====
// No.121 ウンリュウガ — 雲の上の大龍。長いヒゲ、雲の輪をくぐる（ドラゴン/みず・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 121,
  id: "unryuuga",
  name: "ウンリュウガ",
  category: "うんかいモンスター",
  desc: "うんかいを ゆうゆうと およぐ おおりゅう。ながい ヒゲで くもを あつめ くもの わを くぐって あめを ふらせる。",
  stage: 3,
  types: ["dragon", "water"],
  stats: { hp: 96, atk: 84, def: 75, spd: 90 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "うんかいは",   type: "dragon", power: 85, acc: 85,  effect: "none" },
    { name: "おおあめおこし", type: "water",  power: 70, acc: 90,  effect: "none" },
    { name: "くもにのる",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "ヒゲのムチ",   type: "normal", power: 45, acc: 100, effect: "paralyze" }
  ],
  themeColor: "#26a89b",
  palette: {
    "o": "#0f3230",  // アウトライン（暗青緑）
    "t": "#26a89b",  // メインの青緑
    "d": "#177c72",  // 影
    "l": "#8ce8d8",  // ハイライト・なみがしら
    "c": "#f3efd2",  // はら・ヒゲ・つの
    "w": "#ffffff"   // 白目・くも
  },
  front: [
    "........oo..o...oo..o...........",
    "........occoco..occoco..........",
    ".........occco...occco..........",
    "........oocccooooocccoo.........",
    "........otlttttttttttttdo.......",
    ".......otltttttttttttttttdo.....",
    ".......ottooottttttooottdo......",
    ".......ottwwwttttttwwwttdo......",
    ".......ottwowttttttwowttdo......",
    ".......otttoottttttttttdo.......",
    ".oo.....ottttttttttttttdo....oo.",
    "occo.....oottttttttttoo....occo.",
    ".occo....ottcccccccccttdo...occo",
    "..oco....ottcccccccccttdo....oco",
    ".........ottcccccccccttddo......",
    "..........ottcccccccccttddo.....",
    "...........ottccccccccttddo.....",
    "............otttcccccctttddo....",
    ".............otttccccttttddo....",
    "...owwoo......ottttccttttddo....",
    "..owwwwoo......otttcctttddo.....",
    ".owwwwwwoo....otltcctttddoowww..",
    "..owwwwoo......otttcctttddowwww.",
    "............oootttccttttddoowww.",
    "....oo....oottttttcctttddo......",
    "...otlo..ootttttttcctttddo......",
    "...otllooottttttttcctttddo......",
    "..otlldttcttcttttcctttttddo.....",
    "owwoottddtttctttctttttttddoowwo.",
    "owwwwoddtttttttttttttddoowwwwo..",
    ".owwo.ooooooooooooooooo..owwo...",
    "................................"
  ],
  back: [
    "........oo..o...oo..o...........",
    "........occoco..occoco..........",
    ".........occco...occco..........",
    "........oocccooooocccoo.........",
    "........otlttttttttttttdo.......",
    ".......otltttttttttttttttdo.....",
    ".......otlttttttttttttttddo.....",
    ".......ottttttttttttttttddo.....",
    ".......ottttttttttttttttddo.....",
    ".......otttttttttttttttdo.......",
    ".oo.....ottttttttttttttdo....oo.",
    "occo.....oottttttttttoo....occo.",
    ".occo....ottttdddddttttdo...occo",
    "..oco....ottttdddddttttdo....oco",
    "......ottttdddddttttddo.........",
    ".....ottttdddddttttddo..........",
    "....otttdddddttttddo............",
    "...otttdddddtttddo..............",
    "...ottdddddtttddo...............",
    "...ottdddttttddo........owwoo...",
    "...ottdddttttddo.......owwwwoo..",
    "...ottdddttttddo......owwwwwwoo.",
    "...ottdddttttddo.......owwwwoo..",
    "....oottdddttttttddo............",
    "......oottddtttttttddo....oo....",
    "........oottddttttttttdo..olto..",
    ".........oottddttttttttdoollto..",
    ".....ottttcttctttttttttdddlltdo.",
    "owwooddtttctttcttttttttdddoowwo.",
    "owwwwoodddtttttttttttdddoowwwwo.",
    ".owwo..ooooooooooooooooo..owwo..",
    "................................"
  ]
});

// ===== m122.js =====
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

// ===== m123.js =====
// No.123 ヨクリュウ — 翼竜。大きな翼膜とトサカ（ドラゴン・stage2/最終形）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 123,
  id: "yokuryuu",
  name: "ヨクリュウ",
  category: "よくりゅうモンスター",
  desc: "ひとたび はばたけば やまを みっつ こえると いわれる。あたまの トサカで かぜの むきを よみ あらしも のりこなす。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 64, atk: 72, def: 52, spd: 94 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ドラゴダイブ",   type: "dragon", power: 75, acc: 85,  effect: "none" },
    { name: "よくまくカッター", type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "かぜにのる",     type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "りゅうのとっしん", type: "dragon", power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#54bc40",
  palette: {
    "o": "#1c3812",  // アウトライン（暗緑）
    "g": "#54bc40",  // メインの緑
    "d": "#3a9230",  // 影の緑
    "l": "#a0e478",  // ハイライト
    "m": "#d2efa0",  // つばさのまく
    "c": "#f6f0cc",  // むねのクリーム
    "w": "#ffffff",  // 白目
    "r": "#e8843a"   // トサカのオレンジ
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......................oo.......",
    "....................oorrro......",
    "..........oooooooooorrro........",
    ".........oggglllgggggorro.......",
    "........ogggllgggggggddo........",
    "........oggoooggggooogdo........",
    "........oggwwwggggwwwgdo........",
    "........oggwowggggwowgdo........",
    "......oogggggggggggggddo........",
    ".......ooggggoogggggggdo........",
    "..oo......oggggggggdo.......oo..",
    ".oggo....oggccccccggdo....oggo..",
    ".ogoo....oggccccccggdo.....oogo.",
    ".ogmmoo..oggccccccggdo...oommgo.",
    ".ogmmmmoooggccccccggdo.oommmmgo.",
    ".ogmmmmmooggccccccggdo.ommmmmgo.",
    ".ogmmmmmooggccccccggdo.ommmmmgo.",
    "..ogmmmmooggccccccggdo.ommmmgo..",
    "...ogmmdoogggccccgggdo.odmmgo...",
    ".....oooo.oggggggggdo..oooo.....",
    "..........oggggggggdo...........",
    "..........oggo..oggo............",
    "..........oggo..oggo............",
    "..........ogdo..ogdo............",
    ".........oggdo.oggdo............",
    ".........ooooo.ooooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.......................",
    "......orrroo....................",
    "........orrroooooooooo..........",
    ".......orroggggglllgggo.........",
    "........ogggllgggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggddo........",
    "........oggggggggggggggddo......",
    ".........oggggggggggggddo.......",
    "..oo......oggggggggdo.......oo..",
    ".oggo....ogggddddgggdo....oggo..",
    ".ogoo....ogggddddgggdo.....oogo.",
    ".ogmmoo..ogggddddgggdo...oommgo.",
    ".ogmmmmooogggddddgggdo.oommmmgo.",
    ".ogmmmmmoogggddddgggdo.ommmmmgo.",
    ".ogmmmmmoogggddddgggdo.ommmmmgo.",
    "..ogmmmmoogggddddgggdo.ommmmgo..",
    "...ogmmdoogggddddgggdo.odmmgo...",
    ".....oooo.oggggggggdo..oooo.....",
    "..........oggggggggdo...........",
    "..........oggo..oggo............",
    "..........oggo..oggo............",
    "..........ogdo..ogdo............",
    ".........oggdo.oggdo............",
    ".........ooooo.ooooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m124.js =====
// No.124 マメリュウ — 手のひらサイズの豆竜。気は強い（ドラゴン・stage0）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 124,
  id: "mameryuu",
  name: "マメリュウ",
  category: "まめりゅうモンスター",
  desc: "てのひらに のる ほど ちいさいが きは とても つよい。じぶんより おおきな あいてにも ひるまずに たちむかう。",
  stage: 0,
  types: ["dragon"],
  stats: { hp: 60, atk: 88, def: 50, spd: 88 },
  catchRate: 130,
  evolvesTo: null,
  moves: [
    { name: "まめドラクロー", type: "dragon", power: 55, acc: 95,  effect: "none" },
    { name: "ちびっこキバ",   type: "dragon", power: 40, acc: 100, effect: "none" },
    { name: "つよがり",     type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "いかりのつぶて", type: "rock",   power: 45, acc: 90,  effect: "none" }
  ],
  themeColor: "#e85aa0",
  palette: {
    "o": "#3a1230",  // アウトライン（暗プラム）
    "r": "#e85aa0",  // メインのピンク
    "d": "#b8407c",  // 影のピンク
    "l": "#ff9ece",  // ハイライト・つばさ
    "c": "#ffe2ee",  // おなかのうすピンク
    "w": "#ffffff",  // 白目・キバ
    "y": "#ffd866"   // ちいさなツノ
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
    "................................",
    "................................",
    "...........oo.....oo............",
    "..........oyyo...oyyo...........",
    "..........oooooooooo............",
    ".........orrllrrrrrrdo..........",
    "........orroorrrroorrdo.........",
    "........orrwwrrrrwwrrdo.........",
    "........orrworrrrworrdo.........",
    "........orrrroworrrrrdo.........",
    "........orrccccccccrrdo.........",
    "..oo....orrccccccccrrdo....oo...",
    ".olloo..orrccccccccrrdo..oollo..",
    "..olloo.orrccccccccrrdo.oollo...",
    "........orrrccccccrrrdo.........",
    "........orrrrccccrrrrdo.oro.....",
    ".........orrrrrrrrrrdooorro.....",
    ".........orrorrrrorrdo..........",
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
    "................................",
    "................................",
    "...........oo.....oo............",
    "..........oyyo...oyyo...........",
    "..........oooooooooo............",
    ".........orrllrrrrrrdo..........",
    "........orrrrrrrrrrrrdo.........",
    "........orrrrrrrrrrrrdo.........",
    "........orrrrrrrrrrrrdo.........",
    "........orrrrddddrrrrdo.........",
    "........orrrrddddrrrrdo.........",
    "..oo....orrrrddddrrrrdo....oo...",
    ".olloo..orrrrddddrrrrdo..oollo..",
    "..olloo.orrrrddddrrrrdo.oollo...",
    "........orrrrddddrrrrdo.........",
    ".....oo.orrrrrddrrrrrdo.........",
    "....orrooorrrrrrrrrrdo..........",
    ".........orrorrrrorrdo..........",
    ".........ooooooooooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m125.js =====
// No.125 ドラコビ — 崖にすむ子竜。翼はなく岩を登る爪（ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 125,
  id: "dorakobi",
  name: "ドラコビ",
  category: "こりゅうモンスター",
  desc: "けわしい がけを するどい つめで すいすい のぼる。つばさは まだ ないが あしこしは とても つよい。",
  stage: 1,
  types: ["dragon"],
  stats: { hp: 48, atk: 56, def: 42, spd: 54 },
  catchRate: 190,
  evolvesTo: { id: "doragaken", level: 16 },
  moves: [
    { name: "ベビーブレス", type: "dragon", power: 45, acc: 100, effect: "none" },
    { name: "がけのぼり",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "つめとぎ",     type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "りゅうのしっぽ", type: "dragon", power: 55, acc: 90, effect: "none" }
  ],
  themeColor: "#e8762c",
  palette: {
    "o": "#38180c",  // アウトライン（焦げ茶）
    "r": "#e8762c",  // メインのオレンジ
    "d": "#b34d14",  // 影
    "l": "#ffb05e",  // ハイライト
    "c": "#ffdda6",  // おなか・ツノ・つめ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo......oo............",
    ".........occo....occo...........",
    "........oooooooooooooo..........",
    ".......orllrrrrrrrrrrro.........",
    ".......orlrrrrrrrrrrrro.........",
    ".......orrwwwrrrrwwwrro.........",
    ".......orrwowrrrrwowrro.........",
    ".......orrwwwrccrwwwrro.........",
    ".......odrrrcccccccrrdo.........",
    "........odrrcoocccrrdo..........",
    ".........oodrrrrrdoo............",
    "..........orrrrrro..............",
    ".........orrcccccrro............",
    ".........orccccccrrdo....oo.....",
    "........orcccccccrrrdo...orlo...",
    "........orcccccccrrrdo..orrdo...",
    "........orcccccccrrrdoorrddo....",
    "........orrcccccrrrddo..........",
    ".........orrrrrrrrddo...........",
    "........oorrro..orrroo..........",
    "........orrro....orrdo..........",
    "........orrro....orrdo..........",
    ".......occcro...occcdo..........",
    "........oooo.....oooo...........",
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
    "..........oo......oo............",
    ".........occo....occo...........",
    "........oooooooooooooo..........",
    ".......orllrrrrrrrrrrro.........",
    ".......orlrrrrrrrrrrrdo.........",
    ".......orrrrrrrrrrrrrdo.........",
    ".......orrrrrrrrrrrrrdo.........",
    ".......orrrrrrrrrrrrrdo.........",
    ".......odrrrrrrrrrrrddo.........",
    "........odrrrrrrrrrddo..........",
    ".........oodrrrrrddo............",
    "..........orrccrro..............",
    ".........orrrccrrrro............",
    ".........orrrccrrrrdo....oo.....",
    "........orrrrccrrrrrdo...orlo...",
    "........orrrrccrrrrrdo..orrdo...",
    "........orrrrccrrrrrdoorrddo....",
    "........orrrrccrrrrddo..........",
    ".........orrrrrrrrddo...........",
    "........oorrro..orrroo..........",
    "........orrro....orrdo..........",
    "........orrdo....orddo..........",
    ".......orrrdo...orrddo..........",
    "........oooo.....oooo...........",
    "................................"
  ]
});

// ===== m126.js =====
// No.126 ドラガケン — 崖の主の竜。背中が岩盤（ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 126,
  id: "doragaken",
  name: "ドラガケン",
  category: "がけぬしモンスター",
  desc: "がけの ぬしと よばれる りゅう。せなかの がんばんは てきの こうげきを はねかえすほど かたい。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 72, atk: 66, def: 78, spd: 54 },
  catchRate: 110,
  evolvesTo: { id: "gandoragon", level: 34 },
  moves: [
    { name: "ドラゴクロー",   type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "いわばんタックル", type: "rock",   power: 55, acc: 100, effect: "none" },
    { name: "がんばんガード",  type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "りゅうのほうこう", type: "dragon", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#d96a22",
  palette: {
    "o": "#38180c",  // アウトライン（焦げ茶）
    "r": "#d96a22",  // メインのオレンジ
    "d": "#a84812",  // 影
    "l": "#ffb05e",  // ハイライト
    "c": "#ffdda6",  // おなか・ツノ・つめ
    "w": "#ffffff",  // 白目・キバ
    "g": "#9c9aa8",  // 岩盤グレー
    "h": "#686673"   // 岩盤の影
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".......oo.............oo........",
    ".......occo....gg....occo.......",
    "........occo..oggo..occo........",
    "........oocooooggoooocoo........",
    ".......orllrrrrrrrrrrrrdo.......",
    ".......orlrrrrrrrrrrrrrdo.......",
    ".......orroorrrrrrroorrdo.......",
    ".......orrwworrrrrrowwrdo.......",
    ".......orrwworrrrrrowwrdo.......",
    ".......odrrrccccccccrrddo.......",
    "........odrcowooowocrddo........",
    ".........oodrrrrrrrdoo..........",
    "......oo.orrrrrrrrrrdo.oo.......",
    ".....oggoorrrrrrrrrrdooggo......",
    ".....oggoorccccccccrdooggo......",
    ".....ohgoorccccccccrdoogho......",
    "......ooorrccccccccrrdooo.......",
    "......oroorccccccccrdooro.......",
    ".....occoorccccccccrdoocco......",
    "........orrccccccrrdo.....oo....",
    "........orrccccccrrdo....orlo...",
    "........orrrccccrrrdo...orrdo...",
    "........odrrrrrrrrdoo.oorrddo...",
    ".......oorrrdo..oorrrdo.........",
    ".......orrrdo....orrrdo.........",
    ".......orrrdo....orrrdo.........",
    "......occcrdo...occcrdo.........",
    ".......ooooo.....ooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".......oo.............oo........",
    ".......occo..........occo.......",
    "........occo........occo........",
    "........oocoooooooooocoo........",
    ".......orlrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......orrrrrrrrrrrrrrrdo.......",
    ".......odrrrrrrrrrrrrrddo.......",
    ".......odrrrrrrrrrrrrrddo.......",
    "........odrrrrrrrrrrddo.........",
    ".........oodrrrrrrrdoo..........",
    "......oo.oggggggggggdo.oo.......",
    ".....oggooggggggggggdooggo......",
    ".....oggooghhgggghhgdooggo......",
    ".....ohgooggggggggggdoogho......",
    "......oooogghhgghhggdoooo.......",
    "......orooggggggggggdooro.......",
    ".....occooghhgggghhgdoocco......",
    "........ogggggggggrdo.....oo....",
    "........orrggggggrrdo....orlo...",
    "........orrrggggrrrdo...orrdo...",
    "........odrrrrrrrrdoo.oorrddo...",
    ".......oorrrdo..oorrrdo.........",
    ".......orrrdo....orrrdo.........",
    ".......orrddo....orrddo.........",
    "......odrrrdo...odrrrdo.........",
    ".......ooooo.....ooooo..........",
    "................................"
  ]
});

// ===== m127.js =====
// No.127 ガンドラゴン — 山そのものの巨竜。背に山脈、目が溶岩色（ドラゴン/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 127,
  id: "gandoragon",
  name: "ガンドラゴン",
  category: "さんみゃくモンスター",
  desc: "やまが うごきだしたと まちがえられる きょだいな りゅう。めは ようがんのように あかく もえる。",
  stage: 3,
  types: ["dragon", "rock"],
  stats: { hp: 95, atk: 90, def: 102, spd: 48 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "ドラゴバースト", type: "dragon", power: 80, acc: 85,  effect: "none" },
    { name: "ヤマオロシ",     type: "rock",   power: 65, acc: 95,  effect: "none" },
    { name: "マグマブレス",   type: "fire",   power: 70, acc: 90,  effect: "burn" },
    { name: "やまごもり",     type: "normal", power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#c75d1a",
  palette: {
    "o": "#38180c",  // アウトライン（焦げ茶）
    "r": "#c75d1a",  // メインのオレンジ
    "d": "#94400e",  // 影
    "l": "#ffb05e",  // ハイライト
    "c": "#ffdda6",  // おなか・キバ
    "g": "#9c9aa8",  // 山脈グレー
    "h": "#686673",  // 山脈の影
    "w": "#ffffff",  // 雪・キバ
    "m": "#ff5836"   // 溶岩色の目
  },
  front: [
    "..............oo................",
    ".............owwo...............",
    ".............owwo...............",
    "....oo......ogggo......oo.......",
    "...owwo.....ogggggo...owwo......",
    "...ogggo...oggghhggo..ogggo.....",
    "..oggggo..oggghhhggo..oggggo....",
    "..ogghggo.ogghhhhggo.ogghggo....",
    "..ohhgoooooooooooooooooooghho...",
    "..ohgoorrrrrrrrrrrrrrrrrdoogho..",
    ".....orrooorrrrrrrrooorrddo.....",
    ".....orrmmworrrrrrowmmrrddo.....",
    ".....orrmmmorrrrrrommmrrddo.....",
    ".....odrrrrrrrrrrrrrrrrrddo.....",
    ".....odrccccccccccccccrrddo.....",
    ".....oodcowocccccccowocddoo.....",
    ".......oodccccccccccccdoo.......",
    "........oodrrrrrrrrrrdoo........",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    "...oorrrrrrrrrrrrrrrrrrrrrdoo...",
    "...orrccccccccccccccccccrrddo...",
    "...orrccccccccccccccccccrrddo...",
    "...orrccccccccccccccccccrrddo...",
    "...oorrccccccccccccccccrrrdoo...",
    "....oorrrrccccccccccrrrrddoo....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....orrrrdo......orrrrdo.......",
    ".....orrrrdo......orrrrdo.......",
    ".....orrrrdo......orrrrdo.......",
    "....occrrrdo.....occrrrdo.......",
    "....occcrddo.....occcrddo.......",
    ".....oooooo.......oooooo........"
  ],
  back: [
    "..............oo................",
    ".............owwo...............",
    ".............owwo...............",
    "....oo......ogggo......oo.......",
    "...owwo.....ogggggo...owwo......",
    "...ogggo...oggghhggo..ogggo.....",
    "..oggggo..oggghhhggo..oggggo....",
    "..ogghggo.ogghhhhggo.ogghggo....",
    "..ohhgoooooooooooooooooooghho...",
    "..ohgoogggggggggggggggggdoogho..",
    ".....ogggghhggggghhgggggddo.....",
    ".....ogggggggggggggggggggdo.....",
    ".....oghhgggggghhgggghhggdo.....",
    ".....odgggggggggggggggggddo.....",
    "....oorrgggggggggggggggrrdoo....",
    "...oorrrgggggggggggggggrrrdoo...",
    "...orrrrrgggggggggggggrrrrddo...",
    "...orrrrrrgggggggggggrrrrrddo...",
    "...orrrrrrrrrrrrrrrrrrrrrrddo...",
    "...oorrrrrrrrrrrrrrrrrrrrrdoo...",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    "....oorrrrrrrrrrrrrrrrrrrdoo....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....oorrrrrrrrrrrrrrrrddoo.....",
    ".....orrrrdo.orrrrdo.orrrrdo....",
    ".....orrrrdo.orrddo..orrrrdo....",
    ".....orrrrdo..orddo..orrrrdo....",
    ".....orrrrdo..oldo...orrrrdo....",
    ".....orrrrdo.........orrrrdo....",
    "....odrrrrdo........odrrrrdo....",
    "....odrrrddo........odrrrddo....",
    ".....oooooo..........oooooo....."
  ]
});

// ===== m128.js =====
// No.128 カメレポ — 色変わりカメレオン。体に絵の具模様（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 128,
  id: "kamerepo",
  name: "カメレポ",
  category: "えのぐモンスター",
  desc: "きぶんに あわせて からだの いろが かわる。うれしいと えのぐのような もようが ふえていく。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 50, atk: 46, def: 44, spd: 65 },
  catchRate: 210,
  evolvesTo: { id: "bakereon", level: 15 },
  moves: [
    { name: "ベロビンタ",     type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "えのぐとばし",   type: "normal", power: 45, acc: 95,  effect: "spd_down" },
    { name: "いろがくれ",     type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "カラフルラッシュ", type: "normal", power: 55, acc: 90,  effect: "none" }
  ],
  themeColor: "#6ed95a",
  palette: {
    "o": "#1e2a20",  // アウトライン（暗緑）
    "g": "#6ed95a",  // メインの黄緑
    "d": "#3fa83e",  // 影
    "l": "#b8f08e",  // ハイライト
    "w": "#ffffff",  // 白目
    "y": "#ffd84a",  // えのぐ（きいろ）
    "r": "#e85a4a",  // えのぐ（あか）
    "b": "#4a90e2"   // えのぐ（あお）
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
    "............oooo................",
    "...........oggglo...............",
    "........ooo......ooo............",
    ".......owwwo....owwwo...........",
    ".......owowo....owowo...........",
    ".......owwwoggggowwwo...........",
    "........ooogggggggooo...........",
    "........oglggggggggdo...........",
    ".........odgooooogdo............",
    ".........ogggggggggdo...........",
    "........oggyyggggbbgdo..........",
    "........ogyyggrrggbgdo..oooo....",
    "........oggggrrrggggdo.ogggdo...",
    "........ogbbggggyyggdooogdgdo...",
    "........ogggggggggddo..ogggdo...",
    ".........ogggggggddo....oooo....",
    "........ooggo...oggoo...........",
    "........oggo.....oggo...........",
    "........oggo.....oggo...........",
    ".......odggo....odggo...........",
    "........oooo.....oooo...........",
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
    "............oooo................",
    "...........oggglo...............",
    "........oooogggggoooo...........",
    ".......oggoogggggoogdo..........",
    ".......oggoogggggoogdo..........",
    ".......ogggggggggggggdo.........",
    "........oogggggggggoo...........",
    "........oglggggggggdo...........",
    ".........oggggggggdo............",
    ".........ogyyggggbgdo...........",
    "........oggyggrrggbbdo..........",
    "........ogyybgggggbgdo..oooo....",
    "........ogggrrggyyggdo.ogggdo...",
    "........ogbggggggyggdooogdgdo...",
    "........oggggbbgggddo..ogggdo...",
    ".........ogggggggddo....oooo....",
    "........ooggo...oggoo...........",
    "........oggo.....oggo...........",
    "........oggo.....oggo...........",
    ".......odggo....odggo...........",
    "........oooo.....oooo...........",
    "................................"
  ]
});

// ===== m129.js =====
// No.129 バケレオン — 何にでも化けるカメレオン。半分だけ別の色（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 129,
  id: "bakereon",
  name: "バケレオン",
  category: "へんげモンスター",
  desc: "はんぶんだけ べつのものに ばける くせが ある。どちらが ほんものの いろか だれも しらない。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 65, atk: 70, def: 58, spd: 77 },
  catchRate: 120,
  evolvesTo: null,
  moves: [
    { name: "ベロムチ",     type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "だましうち",   type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "いろぬすみ",   type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ばけタックル", type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#5ecf55",
  palette: {
    "o": "#241c2e",  // アウトライン（暗紫）
    "g": "#5ecf55",  // みどりはんぶん
    "e": "#3f9c3a",  // みどりの影
    "p": "#a05ad8",  // むらさきはんぶん
    "q": "#7038a8",  // むらさきの影
    "l": "#c0f098",  // ハイライト
    "w": "#ffffff",  // 白目
    "d": "#1a3a1a"   // くちの暗線
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............olgo...............",
    ".............ogpo...............",
    "..........ooooggppoooo..........",
    ".........ogggggggppppppqo.......",
    "........olgggggggppppppqo.......",
    "........ogwwwgggppwwwppqo.......",
    "........ogwowgggppwowppqo.......",
    "........ogwwwgggppwwwppqo.......",
    "........ogggggggpppppppqo.......",
    "........odgooooooooooppqo.......",
    ".........odggggggpppppqqo.......",
    ".........oggggggppppppqo........",
    "........olggggggppppppqqo.......",
    "........olggggggppppppqqo..oo...",
    "........olggggggppppppqooppqo...",
    "........olggggggppppppqoopqpo...",
    "........oeggggggpppppqqooppqo...",
    ".........odggggggppppqqooooo....",
    ".........odgggggpppppqqo........",
    "........oogggo...oppqoo.........",
    "........oggo......oppqo.........",
    "........oggo......oppqo.........",
    ".......odggo.....odppqo.........",
    "........oooo......oooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..............oo................",
    ".............opgo...............",
    ".............opgo...............",
    "..........ooooppggoooo..........",
    ".........opppppppggggggeo.......",
    "........oqpppppppggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........opppppppgggggggeo.......",
    "........oqppppppgggggggeo.......",
    ".........oqppppppggggggeo.......",
    ".........oqpppppggggggeo........",
    "........oqppppppgggggggeo.......",
    "...oo...oqppppppgggggggeo.......",
    "..oggeo.oqppppppgggggggeo.......",
    "..ogdgo.oqppppppgggggggeo.......",
    "..oggeo.oqppppppggggggeeo.......",
    "...ooo...oqpppppggggggeeo.......",
    ".........oqppppgggggeeo.........",
    "........ooppqo...oggeoo.........",
    "........oppo......oggo..........",
    "........oppo......oggo..........",
    ".......oqppqo....odggeo.........",
    "........oooo......oooo..........",
    "................................"
  ]
});

// ===== m130.js =====
// No.130 ヘビポ — つぶらな目の子ヘビ。しっぽの先が星型（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 130,
  id: "hebipo",
  name: "ヘビポ",
  category: "こヘビモンスター",
  desc: "つぶらな ひとみの こヘビ。しっぽの さきの ほしを ふって なかまに あいずを おくる。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 48, atk: 50, def: 38, spd: 64 },
  catchRate: 220,
  evolvesTo: { id: "tsuchinokon", level: 16 },
  moves: [
    { name: "かみかみ",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ほしのしっぽ", type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "とぐろまき",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "くさのしずく", type: "grass",  power: 45, acc: 100, effect: "none" }
  ],
  themeColor: "#4ec96a",
  palette: {
    "o": "#1c3220",  // アウトライン（暗緑）
    "g": "#4ec96a",  // メインの緑
    "d": "#2f9a4d",  // 影の緑
    "l": "#a8efa0",  // ハイライト
    "c": "#f6f3d4",  // おなかのクリーム
    "y": "#ffd94f",  // ほしの黄色
    "w": "#ffffff",  // 白目・ほしの中心
    "p": "#f4a4ae"   // ほっぺ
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
    "............ooooo...............",
    "..........oolllggoo.............",
    ".........olllgggggdo.....o......",
    ".........olwwwgwwwdo....oyo.....",
    ".........ogwowgwowdo..oyywyyo...",
    ".........ogwwwgwwwdo....oyo.....",
    ".........opgggggggpo.....o......",
    ".........ogggooogddo....ogo.....",
    ".........oggggggggdo....ogo.....",
    "..........ooooooooo.....odo.....",
    "......oooogggggggggoooooogo.....",
    ".....olggggggggggggggdddo.......",
    ".....oggggcccccccggggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....oggggcccccccggggdddo.......",
    ".....olggggggggggggggdddo.......",
    ".....odgggggggggggggddddo.......",
    "......oggggggggggggdddoo........",
    "......odgggggggggggdddo.........",
    ".......ooooooooooooooo..........",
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
    "............ooooo...............",
    "..........oolllggoo.............",
    ".....o...olllgggggdo............",
    "....oyo..olgggggggdo............",
    "..oyywyyooggggggggdo............",
    "....oyo..oggggggggdo............",
    ".....o...oggggggggdo............",
    "....ogo..oggggggggdo............",
    "....ogo..oggggggggdo............",
    "....odo...ooooooooo.............",
    "....ogoooogggggggggooooo........",
    ".....olggggggggggggggdddo.......",
    ".....ogggggdgggggdgggdddo.......",
    ".....oggggdddgggdddgggddo.......",
    ".....ogggggdgggggdggggddo.......",
    ".....olggggggggggggggdddo.......",
    ".....ogggggdgggggdgggdddo.......",
    ".....oggggdddgggdddggdddo.......",
    ".....odgggggggggggggddddo.......",
    "......oggggggggggggdddoo........",
    "......odgggggggggggdddo.........",
    ".......ooooooooooooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m131.js =====
// No.131 ツチノコン — 幻のツチノコ。ずんぐり体型でジャンプ移動（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 131,
  id: "tsuchinokon",
  name: "ツチノコン",
  category: "まぼろしモンスター",
  desc: "まぼろしと いわれる ずんぐり ヘビ。とぶように はねて やまを こえると いう うわさが ある。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 88, atk: 74, def: 66, spd: 47 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "ずしんプレス", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "ばねジャンプ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "まぼろしぎり", type: "ghost",  power: 60, acc: 90,  effect: "none" },
    { name: "ほしなげ",     type: "normal", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#45b860",
  palette: {
    "o": "#1c3220",  // アウトライン（暗緑）
    "g": "#45b860",  // メインの緑
    "d": "#2c8a44",  // 影の緑
    "l": "#a0e896",  // ハイライト
    "c": "#f6f3d4",  // おなかのクリーム
    "y": "#ffd94f",  // ほしの黄色
    "w": "#ffffff",  // 白目・ほしの中心
    "k": "#13241a"   // くちの中の暗色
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
    "..........................o.....",
    ".........................oyo....",
    ".......................oyywyyo..",
    ".........................oyo....",
    ".........................ogo....",
    "........ooooooooooooooo..ogo....",
    "......oolllgggggggggggoo.ogo....",
    ".....ollggggggggggggggddoogo....",
    "....olgggggggggggggggggddddo....",
    "...olgwwwgwwwggggggggggdddddo...",
    "...oggwowgwowggggggggggdddddo...",
    "...oggwwwgwwwggggggggggdddddo...",
    "...ogggggggggggggggggggdddddo...",
    "...ogokkkkkkkogggggggggdddddo...",
    "...olggggggggggggggggggdddddo...",
    "...oggcccccccccccccccccccdddo...",
    "...oggcccccccccccccccccccdddo...",
    "...oggcccccccccccccccccccdddo...",
    "...odggccccccccccccccccggdddo...",
    "....odggcccccccccccccgggdddo....",
    ".....odggggggggggggggggdddo.....",
    "......oooooooooooooooooooo......",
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
    ".....o..........................",
    "....oyo.........................",
    "..oyywyyo.......................",
    "....oyo.........................",
    "....ogo.........................",
    "....ogo..ooooooooooooooo........",
    "....ogo.oolllgggggggggggoo......",
    "....ogoollggggggggggggggddo.....",
    "....olgggggggggggggggggddddo....",
    "...olggggdggggggdggggggdddddo...",
    "...ogggdddggggdddggggdddddddo...",
    "...ogggggdggggggdggggggdddddo...",
    "...ogggggggggggggggggggdddddo...",
    "...ogggdddggggdddggggdddggddo...",
    "...olggggggggggggggggggdddddo...",
    "...ogggggggggggggggggggggdddo...",
    "...ogggggdgggggggdgggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "...odggggggggggggggggggggdddo...",
    "....odgggggggggggggggggddddo....",
    ".....odggggggggggggggggdddo.....",
    "......oooooooooooooooooooo......",
    "................................",
    "................................"
  ]
});

// ===== m132.js =====
// No.132 キリンライ — 雷をまとう霊獣キリン。体に雷紋（でんき・ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 132,
  id: "kirinrai",
  name: "キリンライ",
  category: "せいじゅうモンスター",
  desc: "かみなりぐもと ともに あらわれる せいじゅう。ひづめの あとから でんきが わきだすと いう。",
  stage: 0,
  types: ["electric", "dragon"],
  stats: { hp: 70, atk: 75, def: 60, spd: 95 },
  catchRate: 70,
  evolvesTo: null,
  moves: [
    { name: "いなずまかける", type: "electric", power: 70, acc: 95,  effect: "paralyze" },
    { name: "きんりゅうは",   type: "dragon",   power: 65, acc: 95,  effect: "none" },
    { name: "ほうでんステップ", type: "electric", power: 0, acc: 100, effect: "spd_up" },
    { name: "ひかりづの",     type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#dcc832",
  palette: {
    "o": "#2a2118",  // アウトライン（暗茶）
    "y": "#dcc832",  // メインの金
    "s": "#a8881e",  // 影の金
    "l": "#f8ee9a",  // ハイライト
    "b": "#58c8f0",  // かみなりの青
    "c": "#f0e0b0",  // おなかのクリーム
    "w": "#ffffff"   // 白目・ひかり
  },
  front: [
    "................................",
    "........o...o...................",
    ".......oco.oco..................",
    "......ooooooooo.................",
    ".....olyyyyyyso.................",
    ".....oywwywwyso.................",
    ".....oyowyowyso.................",
    "....oyyyyyyyyso.................",
    "....osyyyyyyyso.................",
    ".....oooooyyyybo................",
    ".........oyyyybbo...............",
    ".........oyyyysbbo..............",
    "..........oyyyysbbo.............",
    "..........oyyyyysbbo.......owbo.",
    "..........oyyyyyssbo.......obo..",
    "..........oyyyyyssbooooooo.obo..",
    ".........olyyyyyybyyyyyyssobo...",
    "........oyyybyyyyyybyyyyysso....",
    "........oyybbyyyybbyyyyyysso....",
    "........oyyybyyyyybyyyyyssso....",
    "........oyccccccccccccyyssso....",
    "........oyccccccccccccysssso....",
    "........oyycccccccccccyyssso....",
    "........oooooooooooooooooooo....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........obo.obo....obo.obo.....",
    ".........ooo.ooo....ooo.ooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "........o...o...................",
    ".......oco.oco..................",
    "......ooooooooo.................",
    ".....olyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oooobooooo.................",
    "..........oyybyo................",
    "..........oyybyo................",
    "..........oyybsyo...............",
    "..........oyyybsyo..............",
    "..........oyyybsyo........owbo..",
    "..........oyyyybsyo.......obo...",
    "..........oyyyybsoooooooo.obo...",
    ".........olyyyyyybyyyyyyssobo...",
    "........oyyybyyyyyybyyyyysso....",
    "........oyybbyyyybbyyyyyysso....",
    "........oyyybyyyyybyyyyyssso....",
    "........oyyyyyyyyyyyyyyyysso....",
    "........oyybyyyybyyyyyyyssso....",
    "........oyyyyyyyyyyyyyyyssso....",
    "........oooooooooooooooooooo....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........obo.obo....obo.obo.....",
    ".........ooo.ooo....ooo.ooo.....",
    "................................",
    "................................"
  ]
});

// ===== m133.js =====
// No.133 シシマイガ — 命が宿った獅子舞。緑の布が体（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 133,
  id: "shishimaiga",
  name: "シシマイガ",
  category: "ししまいモンスター",
  desc: "まつりの よる いのちが やどった ししまい。あたまを かまれた こどもは げんきに そだつと いう。",
  stage: 0,
  types: ["normal", "ghost"],
  stats: { hp: 78, atk: 82, def: 65, spd: 55 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "ガブリヘッド", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "たたりまい",   type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "まいおどり",   type: "normal", power: 0,  acc: 100, effect: "atk_up" },
    { name: "ぬのつむじ",   type: "ghost",  power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#d8382e",
  palette: {
    "o": "#2a1418",  // アウトライン（暗赤）
    "r": "#d8382e",  // あたまの赤
    "s": "#9c2020",  // 赤の影
    "g": "#3a9c50",  // ぬのの緑
    "l": "#7fd890",  // ぬののハイライト
    "e": "#2a6e3a",  // 緑の影
    "y": "#f0c040",  // きんの飾り
    "w": "#ffffff",  // 白目・は・まゆ
    "k": "#401818"   // くちの中の暗色
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    ".........oyyo......oyyo.........",
    "........ooyyoooooooooyyoo.......",
    "......oorrrrrrrrrrrrrrrroo......",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orrrrrrrrrrrrrrrrrrrro.....",
    ".....orwwwrrrrrrrrrrrrwwwro.....",
    ".....orwowrrrrryyrrrrrwowro.....",
    ".....orwwwrrrroyyorrrrwwwro.....",
    ".....orrroooooooooooooorrro.....",
    ".....orrowwwwwwwwwwwwwworro.....",
    ".....orrokkkkkkkkkkkkkkorro.....",
    ".....orrroooooooooooooorrro.....",
    ".....orryyyyyyyyyyyyyyyyrro.....",
    "......oooooooooooooooooooo......",
    "........oggggggggggggggeo.......",
    "........olggggggggggggeeo.......",
    "........olggyyggggyyggeeo.......",
    "........olggggggggggggeeo.......",
    "........ogggggggggggggeeo.......",
    ".......ogggggggggggggggeeo......",
    ".......olggggggggggggggeeo......",
    ".......oggeeggeeggeeggeego......",
    "........oo..oo..oo..oo..oo......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    ".........oyyo......oyyo.........",
    "........ooyyoooooooooyyoo.......",
    "......oorrrrrrrrrrrrrrrroo......",
    ".....orrrrrrrrrrrrrrrrrrrro.....",
    ".....orryyrrrrrrrrrrrryyrro.....",
    ".....orrryyrrrrrrrrrryyrrro.....",
    ".....orrrryyrrrrrrrryyrrrro.....",
    ".....orrrrryyrrrrrryyrrrrro.....",
    ".....orrrrrryyrrrryyrrrrrro.....",
    ".....orrrrrrryyrryyrrrrrrro.....",
    ".....orrrrrrrryyyyrrrrrrrro.....",
    ".....osrrrrrrrryyrrrrrrrrso.....",
    ".....osrrrrrrrrrrrrrrrrrsso.....",
    ".....orryyyyyyyyyyyyyyyyrro.....",
    "......oooooooooooooooooooo......",
    "........oggggggggggggggeo.......",
    "........olgggggyyyygggeeo.......",
    "........olgggyygggyyggeeo.......",
    "........olgggyygyyggggeeo.......",
    "........oggggyyyyggggggeo.......",
    ".......ogggggggggggggggeeo......",
    ".......olggggggggggggggeeo......",
    ".......oggeeggeeggeeggeego......",
    "........oo..oo..oo..oo..oo......",
    "................................",
    "................................"
  ]
});

// ===== m134.js =====
// No.134 ジシャグモ — U字磁石の体の小蜘蛛（でんき）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 134,
  id: "jishagumo",
  name: "ジシャグモ",
  category: "じしゃくモンスター",
  desc: "じしゃくの からだで てつくずを あつめる。きたが わからなく なると くるくる まわって こまる。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 42, atk: 50, def: 40, spd: 64 },
  catchRate: 210,
  evolvesTo: { id: "raigumon", level: 16 },
  moves: [
    { name: "スパーク",     type: "electric", power: 40, acc: 100, effect: "none" },
    { name: "てつくずなげ", type: "rock",     power: 35, acc: 95,  effect: "none" },
    { name: "じばトラップ", type: "electric", power: 0,  acc: 100, effect: "spd_down" },
    { name: "かみつき",     type: "normal",   power: 45, acc: 95,  effect: "none" }
  ],
  themeColor: "#d83a2a",
  palette: {
    "o": "#2a161a",  // アウトライン
    "r": "#d83a2a",  // メインの赤（磁石）
    "s": "#9c2418",  // 赤の影
    "h": "#ff7a5a",  // 赤ハイライト
    "m": "#c8d0da",  // 銀（磁石の先・鉄くず）
    "t": "#7d8794",  // 銀の影
    "w": "#ffffff",  // 白目
    "y": "#ffd84a"   // 火花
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
    "..........y..........y..........",
    "............oooooooo............",
    "..........oorrrrrrrroo..........",
    ".........orhhrrrrrrrrso.........",
    ".........orrwwrrrrwwrso.........",
    ".........orrowrrrrowrso.........",
    ".........orrrroooorrrso.........",
    ".........orrso....orrso.........",
    ".........orrso....orrso.........",
    ".........orrso....orrso.........",
    "........oorrso....orrsoo........",
    ".......o.orrso....orrso.o.......",
    "......o..orrso....orrso..o......",
    ".....o..oooooo....oooooo..o.....",
    "....o...oowmto....ommtoo...o....",
    "....o..o.ommto....ommto.o..o....",
    "....o..o.ommto....ommto.o..o....",
    "....o..o.ommto.tt.ommto.o..o....",
    "....o..o.oooootmmtooooo.o..o....",
    "......t.....m.......t....m......",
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
    "..........y..........y..........",
    "............oooooooo............",
    "..........oorrrrrrrroo..........",
    ".........orhhrrryrrrrso.........",
    ".........orrrrryyrrrrso.........",
    ".........orrrrryrrrrrso.........",
    ".........orrrroooorrrso.........",
    ".........orrso....orrso.........",
    ".........orrso....orrso.........",
    ".........orrso....orrso.........",
    "........oorrso....orrsoo........",
    ".......o.orrso....orrso.o.......",
    "......o..orrso....orrso..o......",
    ".....o..oooooo....oooooo..o.....",
    "....o...oowmto....ommtoo...o....",
    "....o..o.ommto....ommto.o..o....",
    "....o..o.ommto....ommto.o..o....",
    "....o..o.ommto.tt.ommto.o..o....",
    "....o..o.oooootmmtooooo.o..o....",
    "......t.....m.......t....m......",
    "................................",
    "................................"
  ]
});

// ===== m135.js =====
// No.135 ライグモン — 磁力で岩を浮かせる蜘蛛（でんき/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 135,
  id: "raigumon",
  name: "ライグモン",
  category: "じりょくモンスター",
  desc: "じりょくで いわを うかせて なげつける。おこると あたりの てつが ぜんぶ からだに すいよせられる。",
  stage: 2,
  types: ["electric", "rock"],
  stats: { hp: 60, atk: 68, def: 72, spd: 62 },
  catchRate: 120,
  evolvesTo: { id: "magunegumo", level: 34 },
  moves: [
    { name: "ライボルト",   type: "electric", power: 55, acc: 95,  effect: "none" },
    { name: "がんせきなげ", type: "rock",     power: 50, acc: 90,  effect: "none" },
    { name: "マグネバリア", type: "electric", power: 0,  acc: 100, effect: "def_up" },
    { name: "かみつぶし",   type: "normal",   power: 60, acc: 90,  effect: "none" }
  ],
  themeColor: "#d83a2a",
  palette: {
    "o": "#2a161a",  // アウトライン
    "r": "#d83a2a",  // メインの赤（磁石）
    "s": "#9c2418",  // 赤の影
    "h": "#ff7a5a",  // 赤ハイライト
    "m": "#c8d0da",  // 銀（磁石の先・鉄くず）
    "t": "#7d8794",  // 銀の影
    "w": "#ffffff",  // 白目・きば
    "y": "#ffd84a",  // 火花
    "g": "#8d8478",  // 岩
    "d": "#5c554c"   // 岩の影
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........oorrrrrrrrrroo...oo....",
    "....oo..orhhrrrrrrrrrrso.ogdo...",
    "...ogdo.orrooorrrrooorso..oo....",
    "....oo..orrowwrrrrwworso........",
    "........orroworrrroworso...y....",
    "....y...orrrrrrrrrrrrsso........",
    "........orrrroooooorrrso........",
    "........orrso.w..w.orrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    ".......oorrso......orrsoo.......",
    "......o.orrso......orrso.o......",
    ".....o..orrso......orrso..o.....",
    "....o...orrso......orrso...o....",
    "...o...oorrso......orrsoo...o...",
    "..o...o.orrso......orrso.o...o..",
    "..o..o..ooooo......ooooo..o..o..",
    "..o..o.oowmto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto..tt..ommtoo.o..o..",
    "..o..o.oooooo.tmmt.oooooo.o..o..",
    ".....t....m.....t....m....t.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oooooooooo...........",
    ".........oorrrrrrrrrroo...oo....",
    "....oo..orhhrrrrrrrrrrso.ogdo...",
    "...ogdo.orrrrrrryrrrrso..oo.....",
    "....oo..orrrrrryyrrrrso.........",
    "........orrrrrryrrrrrrso...y....",
    "....y...orrrrrrrrrrrrsso........",
    "........orrrroooooorrrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    "........orrso......orrso........",
    ".......oorrso......orrsoo.......",
    "......o.orrso......orrso.o......",
    ".....o..orrso......orrso..o.....",
    "....o...orrso......orrso...o....",
    "...o...oorrso......orrsoo...o...",
    "..o...o.orrso......orrso.o...o..",
    "..o..o..ooooo......ooooo..o..o..",
    "..o..o.oowmto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto......ommtoo.o..o..",
    "..o..o.oommto..tt..ommtoo.o..o..",
    "..o..o.oooooo.tmmt.oooooo.o..o..",
    ".....t....m.....t....m....t.....",
    "................................",
    "................................"
  ]
});

// ===== m136.js =====
// No.136 マグネグモ — 浮いた岩の足場に君臨する巨大磁場蜘蛛（でんき/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 136,
  id: "magunegumo",
  name: "マグネグモ",
  category: "じばモンスター",
  desc: "うかせた いわの あしばの うえに すわり うごかない。じばが みだれた ひは そらに いなずまが はしる。",
  stage: 3,
  types: ["electric", "rock"],
  stats: { hp: 78, atk: 85, def: 95, spd: 70 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "マグネストーム", type: "electric", power: 75, acc: 90,  effect: "none" },
    { name: "いわなだれ",     type: "rock",     power: 65, acc: 90,  effect: "none" },
    { name: "じばのオリ",     type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "おおきば",       type: "normal",   power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#d83a2a",
  palette: {
    "o": "#2a161a",  // アウトライン
    "r": "#d83a2a",  // メインの赤（磁石）
    "s": "#9c2418",  // 赤の影
    "h": "#ff7a5a",  // 赤ハイライト
    "m": "#c8d0da",  // 銀（磁石の先）
    "t": "#7d8794",  // 銀の影
    "w": "#ffffff",  // 白目・きば
    "y": "#ffd84a",  // 火花・ひとみ
    "g": "#8d8478",  // 岩の足場
    "d": "#5c554c"   // 岩の影
  },
  front: [
    "................................",
    ".........o............o.........",
    ".........oooooooooooooo.........",
    ".......oorrrrrrrrrrrrrroo.......",
    "......orhhrrrrrrrrrrrrssso......",
    "......orroooorrrrrroooosso......",
    "......orrwwwwrrrrrrwwwwsso......",
    "......orrwyywrrrrrrwyywsso......",
    "......orrowworrrrrrowwosso......",
    "......orrrrrrrrrrrrrrrssso......",
    "......orrrroooooooooorrsso......",
    "......orrrso.w....w.orrsso......",
    ".....oorrrso........orrsoo......",
    "....o.orrrso...yy...orrso.o.....",
    "...o..orrrso........orrso..o....",
    "..o...oooooo........oooooo...o..",
    ".o....owmtto........ommtto....o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto...yy...ommttoo...o.",
    ".o...oooooooo......oooooooo...o.",
    ".o...o..y..............y..o...o.",
    ".o...o....................o...o.",
    ".oooooooooooo......oooooooooooo.",
    ".ogggggggggdo......ogggggggggdo.",
    ".oggogggggddo......oggggodggddo.",
    ".oggggggddddo..yy..ogggggdddddo.",
    ".oggggggddddo......oggggggddddo.",
    ".oooooooooooo......oooooooooooo.",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".........o............o.........",
    ".........oooooooooooooo.........",
    ".......oorrrrrrrrrrrrrroo.......",
    "......orhhrrrrrrrrrrrrssso......",
    "......orrrrrrrryyrrrrrrsso......",
    "......orrrrrrryyrrrrrrssso......",
    "......orrrrrrrryyrrrrrrsso......",
    "......orrrrrrrryrrrrrrssso......",
    "......orrrrrrrrrrrrrrrssso......",
    "......orrrroooooooooorrsso......",
    "......orrrso........orrsso......",
    ".....oorrrso........orrsoo......",
    "....o.orrrso...yy...orrso.o.....",
    "...o..orrrso........orrso..o....",
    "..o...oooooo........oooooo...o..",
    ".o....owmtto........ommtto....o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto........ommttoo...o.",
    ".o...oommtto...yy...ommttoo...o.",
    ".o...oooooooo......oooooooo...o.",
    ".o...o..y..............y..o...o.",
    ".o...o....................o...o.",
    ".oooooooooooo......oooooooooooo.",
    ".ogggggggggdo......ogggggggggdo.",
    ".oggogggggddo......oggggodggddo.",
    ".oggggggddddo..yy..ogggggdddddo.",
    ".oggggggddddo......oggggggddddo.",
    ".oooooooooooo......oooooooooooo.",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m137.js =====
// No.137 ヨウガメコ — 甲羅が冷えた溶岩の子ガメ（ほのお）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 137,
  id: "yougameko",
  name: "ヨウガメコ",
  category: "ようがんモンスター",
  desc: "ひえた ようがんの こうらを せおって うまれる。さむい よるは こうらの すきまが ぽうっと あかく ひかる。",
  stage: 1,
  types: ["fire"],
  stats: { hp: 55, atk: 48, def: 62, spd: 30 },
  catchRate: 200,
  evolvesTo: { id: "magumagame", level: 16 },
  moves: [
    { name: "ひのこタッチ", type: "fire",   power: 40, acc: 100, effect: "none" },
    { name: "こうらごもり", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "ずつき",       type: "normal", power: 45, acc: 95,  effect: "none" },
    { name: "マグマつば",   type: "fire",   power: 55, acc: 90,  effect: "burn" }
  ],
  themeColor: "#f07028",
  palette: {
    "o": "#2e1410",  // アウトライン
    "f": "#f07028",  // 肌のオレンジ（テーマ色）
    "s": "#b84a1a",  // 肌の影
    "h": "#ffb066",  // ハイライト
    "p": "#ff9a8a",  // ほっぺ
    "g": "#5a4a44",  // 冷えた溶岩の甲羅
    "d": "#3c2f2a",  // 甲羅の影
    "y": "#ffd84a",  // ひかるひびわれ
    "w": "#ffffff",  // 白目
    "c": "#f8dcae"   // おなか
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
    "............oooooooo............",
    "..........ooffffffffoo..........",
    ".........ofhhffffffffso.........",
    ".........offwwffffwwfso.........",
    ".........offowffffowfso.........",
    ".........ofpfffooffpfso.........",
    ".........offffffffffsso.........",
    "........oooooooooooooooo........",
    ".......oggggggggggggdddo........",
    ".......oggyggggyyggdddo.........",
    ".......ogyyggyyggygdddo.........",
    ".......oggyggggygggdddo.........",
    ".......ooooooooooooooooo........",
    "........occccccccccccco.........",
    "........offoccccccccoffo........",
    "........offoccccccccoffo........",
    "........offooooooooooffo........",
    "........offo........offo........",
    "........oooo........oooo........",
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
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "............oooooooo............",
    "..........ooffffffffoo..........",
    ".........ofhhffffffffso.........",
    ".........offffffffffsso.........",
    "........oooooooooooooooo........",
    ".......oggggggggggggdddo........",
    ".......oggyggggyygggdddo........",
    ".......ogyyggyyggyggdddo........",
    ".......oggyggggyggggdddo........",
    ".......oggggyggggygdddoo........",
    ".......ogggggggggggddddo........",
    ".......ooooooooooooooooo........",
    "........offo........offo........",
    "........offo..offo..offo........",
    "........offo..offo..offo........",
    "........oooo..oooo..oooo........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m138.js =====
// No.138 マグマガメ — 甲羅が火口になった大ガメ。噴煙を上げる（ほのお/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 138,
  id: "magumagame",
  name: "マグマガメ",
  category: "かざんモンスター",
  desc: "こうらの かこうから くろい けむりを あげる。おこると ふんかして あたり いちめんに マグマを まきちらす。",
  stage: 2,
  types: ["fire", "rock"],
  stats: { hp: 75, atk: 70, def: 88, spd: 32 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "ふんかほう",     type: "fire", power: 70, acc: 85,  effect: "burn" },
    { name: "がんせきおとし", type: "rock", power: 60, acc: 90,  effect: "none" },
    { name: "ようがんよく",   type: "fire", power: 0,  acc: 100, effect: "heal" },
    { name: "じひびき",       type: "rock", power: 50, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#f07028",
  palette: {
    "o": "#2e1410",  // アウトライン
    "f": "#f07028",  // 肌のオレンジ（テーマ色）
    "s": "#b84a1a",  // 肌の影
    "g": "#5a4a44",  // 冷えた溶岩の甲羅
    "d": "#3c2f2a",  // 甲羅の影
    "y": "#ffd84a",  // マグマのひかり
    "w": "#ffffff",  // 白目
    "t": "#a8a09a"   // 噴煙
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............tt...............",
    ".............ttttt..............",
    "............ttttt...............",
    ".............tttttt.............",
    "..............tttt..............",
    "............o......o............",
    "........oooooyyffyyooooooo......",
    ".......ogggggggggggggggdddo.....",
    "......oggyggggyyggggyggddddo....",
    "......ogyyggyygggyyggyggdddo....",
    "......oggyggggyggggggyggdddo....",
    "......ogggyggyggggygggggdddo....",
    "...ooooogggyggggygggggggdddo....",
    "..offfffogyggggyyggggggddddo....",
    ".ofwwfffoggygggggyggyggddddo....",
    ".ofwofffogggggyggggggggddddo....",
    ".offffffoggggggggygggggddddo....",
    ".offfsssogggggggggggdddddddo....",
    "..offsooggggggggggddddddddo.....",
    "...ooo..oooooooooooooooooo......",
    "........offso........offso......",
    "........offso........offso......",
    "........offso........offso......",
    "........offso........offso......",
    "........ooooo........ooooo......",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............tt...............",
    ".............ttttt..............",
    "............ttttt...............",
    ".............tttttt.............",
    "..............tttt..............",
    "............o......o............",
    "........oooooyyffyyooooooo......",
    ".......ogggggggggggggggdddo.....",
    "......oggyggggyyggggyggddddo....",
    "......ogyyggyygggyyggyggdddo....",
    "......oggyggggyggggggyggdddo....",
    "......ogggyggyggggygggggdddo....",
    "......oggggyggggygggggggdddo....",
    "......oggyggggyygggggyggdddo....",
    "......ogyggyygggggyggggddddo....",
    "......oggggggyggggggggyddddo....",
    "......oggygggggggygggggddddo....",
    "......ogggggggggggggdddddddo....",
    ".......oggggggggggdddddddddo....",
    "........oooooooooooooooooo......",
    "........offso.ofso...offso......",
    "........offso.ofso...offso......",
    "........offso..oo....offso......",
    "........offso........offso......",
    "........ooooo........ooooo......",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m139.js =====
// No.139 ボロブネ — 小さな難破船の霊。帆がボロボロ（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 139,
  id: "borobune",
  name: "ボロブネ",
  category: "ふなれいモンスター",
  desc: "しずんだ こぶねに やどった れい。よなかの みなとで ボロボロの ほを ゆらしながら なかまを さがす。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 38, atk: 42, def: 40, spd: 70 },
  catchRate: 190,
  evolvesTo: { id: "yuureisen", level: 18 },
  moves: [
    { name: "うらみのほ",   type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "みずしぶき",   type: "water",  power: 35, acc: 100, effect: "none" },
    { name: "きりがくれ",   type: "ghost",  power: 0,  acc: 100, effect: "spd_up" },
    { name: "ふなあたり",   type: "normal", power: 45, acc: 95,  effect: "none" }
  ],
  themeColor: "#3a6ea8",
  palette: {
    "o": "#101828",  // アウトライン（夜の紺）
    "b": "#3a6ea8",  // 船体の青（テーマ色）
    "n": "#24385c",  // 船体の影
    "l": "#6e9ed0",  // ハイライト
    "c": "#cfe2f2",  // ボロボロの帆
    "t": "#8fb4d4",  // 帆の影
    "w": "#ffffff",  // 白目
    "e": "#a0f0ff"   // れいのひかり
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................occ.............",
    "................o...............",
    "...........ooooooooooo..........",
    "...........occccocccco..........",
    "...........occccocccco..........",
    "...........ocnccocctco..........",
    "...........oco..o.oco...........",
    "............o......o............",
    "................o...............",
    "................o...............",
    "................o...............",
    "................o...............",
    "........ooooooooooooooooo.......",
    ".......oblbbbbbbbbbbbnnno.......",
    ".......oblbwwbbbbwwbbbnno.......",
    ".......obbbwobbbbwobbbnno.......",
    ".......obbbbbobobobbbnnno.......",
    "........obbbbbbbbbbnnnno........",
    ".........obbbbbbbbnnnno.........",
    "..........oooooooooooo..........",
    "............ee....ee............",
    ".............e....e.............",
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
    "................................",
    "................................",
    "................occ.............",
    "................o...............",
    "...........ooooooooooo..........",
    "...........occccocccco..........",
    "...........occccocccco..........",
    "...........octccocncco..........",
    "...........oco..o.oco...........",
    "............o......o............",
    "................o...............",
    "................o...............",
    "................o...............",
    "................o...............",
    "........ooooooooooooooooo.......",
    ".......oblbbbbbbbbbbbnnno.......",
    ".......oblbnbbbbnbbbbnnno.......",
    ".......obbbnbbbbnbbbbnnno.......",
    ".......obbbnbbbbnbbbbnnno.......",
    "........obbbbbbbbbbnnnno........",
    ".........obbbbbbbbnnnno.........",
    "..........oooooooooooo..........",
    "............ee....ee............",
    ".............e....e.............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m140.js =====
// No.140 ユウレイセン — 霧をまとう幽霊船。船首に顔がある（ゴースト/みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 140,
  id: "yuureisen",
  name: "ユウレイセン",
  category: "ゆうれいモンスター",
  desc: "つきのない よる きりの うみに あらわれる。せんしゅの かおが わらった とき ふねは もう もどれない。",
  stage: 2,
  types: ["ghost", "water"],
  stats: { hp: 70, atk: 60, def: 65, spd: 75 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "ゴーストほう", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "しおなだれ",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "のろいのきり", type: "water",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "いかりおとし", type: "normal", power: 70, acc: 85,  effect: "none" }
  ],
  themeColor: "#3a6ea8",
  palette: {
    "o": "#101828",  // アウトライン（夜の紺）
    "b": "#3a6ea8",  // 船体の青（テーマ色）
    "n": "#24385c",  // 船体の影
    "l": "#6e9ed0",  // ハイライト
    "c": "#cfe2f2",  // ボロボロの帆
    "t": "#8fb4d4",  // 帆の影
    "w": "#ffffff",  // 白目
    "e": "#a0f0ff"   // れいのひかり・きり
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........occ........occ........",
    "..........o..........o..........",
    "......ooooooooo..ooooooooo......",
    "......occcoccco..occcoccco......",
    "......occcoccco..occcoccco......",
    "......ocncoctco..octcocnco......",
    "......occcoccco..occcoccco......",
    "......oco.o.co....ocoo.co.......",
    ".......o....o.....o....o........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "....oooooooooooooooooooooooo....",
    "...oblbbbbbbbbbbbbbbbbbnnnno....",
    "...oblbbbbbwwwbbbbwwwbbnnnno....",
    "...oblbbbbbwewbbbbwewbbnnnno....",
    "...obbbbbbbowwbbbbowwbbnnnno....",
    "...obbbbbbbbbbbbbbbbbbbnnnno....",
    "...obbboobooboobooboobbnnnno....",
    "....obbbbbbbbbbbbbbbbnnnnno.....",
    ".....obbbbbbbbbbbbbbnnnnno......",
    "......ooooooooooooooooooo.......",
    ".......ee...eee....ee....ee.....",
    ".....ee....ee.....eee....ee.....",
    "......e.....e......e......e.....",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........occ........occ........",
    "..........o..........o..........",
    "......ooooooooo..ooooooooo......",
    "......occcoccco..occcoccco......",
    "......occcoccco..occcoccco......",
    "......octcocnco..ocncoctco......",
    "......occcoccco..occcoccco......",
    "......oco.o.co....ocoo.co.......",
    ".......o....o.....o....o........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "..........o..........o..........",
    "....oooooooooooooooooooooooo....",
    "...oblbbbbbbbbbbbbbbbbbnnnno....",
    "...oblbnbbbbbbnbbbbbbnbnnnno....",
    "...oblbbbeebbbbbeebbbbbnnnno....",
    "...obbbbbeebbbbbeebbbbbnnnno....",
    "...obbbnbbbbbbnbbbbbbnbnnnno....",
    "...obbbbbbbbbbbbbbbbbbbnnnno....",
    "....obbbbbbbbbbbbbbbbnnnnno.....",
    ".....obbbbbbbbbbbbbbnnnnno......",
    "......ooooooooooooooooooo.......",
    ".......ee...eee....ee....ee.....",
    ".....ee....ee.....eee....ee.....",
    "......e.....e......e......e.....",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m141.js =====
// No.141 コケゴロー — 苔むした岩の生物。年に一度しか動かない（くさ/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 141,
  id: "kokegoroo",
  name: "コケゴロー",
  category: "こけいわモンスター",
  desc: "いわに こけが はえて いのちが やどった。いちねんに いちど だけ うごき すこしだけ ひなたに すすむ。",
  stage: 0,
  types: ["grass", "rock"],
  stats: { hp: 90, atk: 60, def: 110, spd: 22 },
  catchRate: 90,
  evolvesTo: null,
  moves: [
    { name: "コケシュート",   type: "grass",  power: 55, acc: 95,  effect: "none" },
    { name: "がんせきプレス", type: "rock",   power: 65, acc: 85,  effect: "none" },
    { name: "いわごもり",     type: "rock",   power: 0,  acc: 100, effect: "def_up" },
    { name: "ねんいちパンチ", type: "normal", power: 90, acc: 70,  effect: "none" }
  ],
  themeColor: "#7aa83c",
  palette: {
    "o": "#1c2814",  // アウトライン
    "g": "#7aa83c",  // こけの緑（テーマ色）
    "d": "#4f7a28",  // こけの影
    "l": "#a8cc6a",  // こけハイライト
    "r": "#8a8070",  // 岩
    "s": "#5c5548",  // 岩の影
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".............oo..oo.............",
    "............olgoogdo............",
    ".............ogoogo.............",
    "...............oo...............",
    "...............oo...............",
    "...........oooooooooo...........",
    ".........oogglgggggggoo.........",
    "........oglggggggggggddo........",
    ".......ogllggggggggggdddo.......",
    "......oglggggggggggggddddo......",
    ".....oggggggggggggggggddddo.....",
    ".....oggdrrgggdrrrgggdrrddo.....",
    ".....orrrrooorrrrrrooorrsso.....",
    ".....orrrrwworrrrrrwworrsso.....",
    ".....orrrrrrrrrrrrrrrrrssso.....",
    ".....orrrrrrrroooorrrrrssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrssssso.....",
    ".....orrrrrrrrrrrrrrrssssso.....",
    "......orrrrrrrrrrrrrrsssso......",
    ".......orrrrrrrrrrrrsssso.......",
    "........orrrrrrrrrrrssso........",
    ".........oooooooooooooo.........",
    "..........orro....orro..........",
    "..........oooo....oooo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".............oo..oo.............",
    "............olgoogdo............",
    ".............ogoogo.............",
    "...............oo...............",
    "...............oo...............",
    "...........oooooooooo...........",
    ".........oogglgggggggoo.........",
    "........oglggggggggggddo........",
    ".......ogllggggggggggdddo.......",
    "......oglggggggggggggddddo......",
    ".....oggggggggggggggggddddo.....",
    ".....oggggggggggggggggddddo.....",
    ".....oggdrrgggdrrrgggdrrddo.....",
    ".....orrrrrrrrrrrrrrrrrssso.....",
    ".....orrggrrrrrrrgrrrrrssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orrrrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrrsssso.....",
    ".....orggrrrrrrrrrrrrssssso.....",
    ".....orrrrrrrrrrrrrrrssssso.....",
    "......orrrrrrrrrrrrrrsssso......",
    ".......orrrrrrrrrrrrsssso.......",
    "........orrrrrrrrrrrssso........",
    ".........oooooooooooooo.........",
    "..........orro....orro..........",
    "..........oooo....oooo..........",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m142.js =====
// No.142 ニジドリ — 尾羽が虹色の鳥。幸運を運ぶといわれる（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 142,
  id: "nijidori",
  name: "ニジドリ",
  category: "にじいろモンスター",
  desc: "おばねが にじいろに ひかる めずらしい とり。みかけた ひとには しあわせが おとずれると いわれている。",
  stage: 0,
  types: ["normal"],
  stats: { hp: 65, atk: 60, def: 50, spd: 95 },
  catchRate: 70,
  evolvesTo: null,
  moves: [
    { name: "にじのはばたき", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "なないろビーム", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "しあわせソング", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "かぜおこし",     type: "normal", power: 45, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#f0c04a",
  palette: {
    "o": "#2a2030",  // アウトライン
    "w": "#ffffff",  // からだの白
    "c": "#d8d0c0",  // からだの影
    "y": "#f0c04a",  // くちばし・むね・きいろの羽
    "r": "#e85048",  // あかい尾羽
    "u": "#f0a838",  // だいだいの尾羽
    "g": "#58b848",  // みどりの尾羽
    "b": "#4878e0",  // あおい尾羽
    "v": "#9858c8"   // むらさき（羽の付け根かざり）
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............owyo..............",
    "..........oo..oyyo..oo..........",
    ".........owuo.oyyo.owgo.........",
    ".........ouuo.oyyo.oggo.........",
    "......oo.ouuo.oyyo.oggo.oo......",
    ".....owroouuo.oyyo.oggoowbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuooooooooggoobbo.....",
    ".....orro.owwwwwwwwwwo.obbo.....",
    ".....orroowwoowwwwoowwoobbo.....",
    ".........owwowwwwwowwwo.........",
    ".........owwwwwyywwwwco.........",
    ".........owwwwoyyowwwco.........",
    ".........owwwyyyyyywcco.........",
    "........owwwyyyyyyywwcco........",
    "........ocwwyyyyyyywwcco........",
    "........ocwwwyyyyyywccco........",
    ".........ocwwwyyyywccco.........",
    ".........occwwwwwwwccco.........",
    "..........oooooooooooo..........",
    ".............o....o.............",
    "............ooo..ooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............owyo..............",
    "..........oo..oyyo..oo..........",
    ".........owuo.oyyo.owgo.........",
    ".........ouuo.oyyo.oggo.........",
    "......oo.ouuo.oyyo.oggo.oo......",
    ".....owroouuo.oyyo.oggoowbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuooooooooggoobbo.....",
    ".....orro.owwwwwwwwwwo.obbo.....",
    ".....orroowwwwwvvwwwwwoobbo.....",
    ".........owwwwwvvwwwwwo.........",
    ".........owwwwwvvwwwwco.........",
    ".........owwwwwwwwwwcco.........",
    ".........owwwwwwwwwwcco.........",
    "........owwwwwwwwwwwwcco........",
    "........owwwwwwwwwwwwcco........",
    "........owwwwwwwwwwwccco........",
    ".........owwwwwwwwwccco.........",
    ".........occwwwwwwwccco.........",
    "..........oooooooooooo..........",
    ".............o....o.............",
    "............ooo..ooo............",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m143.js =====
// No.143 ツキウサコ — 月から来た子ウサギ。額に三日月（つき・ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 143,
  id: "tsukiusako",
  name: "ツキウサコ",
  category: "みかづきモンスター",
  desc: "つきから おちてきたと いわれる こうさぎ。ひたいの みかづきは よる ほんのり ひかる。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 48, atk: 45, def: 40, spd: 62 },
  catchRate: 220,
  evolvesTo: { id: "muun_usagi", level: 16 },
  moves: [
    { name: "ぴょんキック", type: "normal", power: 40, acc: 100, effect: "none" },
    { name: "みみビンタ",   type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "つきのいのり", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "ゆめあるき",   type: "ghost",  power: 45, acc: 95,  effect: "none" }
  ],
  themeColor: "#ead87a",
  palette: {
    "o": "#2e2640",  // アウトライン（暗い藍紫）
    "y": "#ead87a",  // 月光イエロー（テーマ色）
    "d": "#c0a84e",  // 影
    "l": "#fdf4c0",  // ハイライト・おなか
    "c": "#ffd83d",  // 三日月の金
    "p": "#f4a9b0",  // ほっぺ・耳のうち
    "w": "#ffffff"   // 白目のかがやき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo......oo............",
    ".........oyyo....oyyo...........",
    ".........oypo....opyo...........",
    ".........oypo....opyo...........",
    ".........oypo....opyo...........",
    ".........oyyo....oyyo...........",
    "..........oyyooooyyo............",
    ".........oyyyyccyyyyo...........",
    "........oyyyyycyyyyyyo..........",
    "........oyyyyyccyyyydo..........",
    "........oyowyyyyyyowdo..........",
    "........oyooyyyyyyoodo..........",
    "........opooyyyyyyoopo..........",
    "........oyyyyyooyyyydo..........",
    ".........oyyyyyyyyydo...........",
    "..........oyyyyyyyyo............",
    ".........oyyyyyyyyyydo..........",
    ".........oyyllllllyydo..........",
    ".........oyyllllllyydo..........",
    ".........oyyllllllyydo..........",
    ".........oyyyllllyyddo..........",
    ".........oyyyyyyyyyddo..........",
    ".........oyyydo..oyyydo.........",
    ".........oyyydo..oyyydo.........",
    ".........oooooo..oooooo.........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo......oo............",
    ".........oydo....oydo...........",
    ".........oydo....oydo...........",
    ".........oydo....oydo...........",
    ".........oydo....oydo...........",
    ".........oyyo....oyyo...........",
    "..........oyyooooyyo............",
    ".........oyyyyyyyyyyo...........",
    "........olyyyyyyyyyddo..........",
    "........olyyyyyyyyyddo..........",
    "........olyyyyyyyyyddo..........",
    "........olyyyyyyyyyddo..........",
    "........oyyyyyyyyyyddo..........",
    "........oyyyyyyyyyyddo..........",
    ".........oyyyyyyyyddo...........",
    "..........oyyyyyyydo............",
    ".........oyyyyyyyyyddo..........",
    ".........oyyyyllyyyddo..........",
    ".........oyyyllllyyddo..........",
    ".........oyyyllllyyddo..........",
    ".........oyyyyllyyyddo..........",
    ".........oyyyyyyyyyddo..........",
    ".........oyyddo..oyyddo.........",
    ".........oyyddo..oyyddo.........",
    ".........oooooo..oooooo.........",
    "................................"
  ]
});

// ===== m144.js =====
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

// ===== m145.js =====
// No.145 ホシプチ — 星型の小さな精。よく流れてくる（ほし・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 145,
  id: "hoshipuchi",
  name: "ホシプチ",
  category: "ほしくずモンスター",
  desc: "よぞらから ぽろりと こぼれた ほしの かけら。うれしいと からだの さきが きらきら ひかる。",
  stage: 1,
  types: ["ghost"],
  stats: { hp: 40, atk: 50, def: 35, spd: 70 },
  catchRate: 210,
  evolvesTo: { id: "nagareboshin", level: 17 },
  moves: [
    { name: "ほしくず",   type: "ghost",  power: 40, acc: 100, effect: "none" },
    { name: "きらきらり", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ねがいごと", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "ながれだま", type: "ghost",  power: 50, acc: 90,  effect: "none" }
  ],
  themeColor: "#f2ca3d",
  palette: {
    "o": "#38280e",  // アウトライン（暗い金茶）
    "y": "#f2ca3d",  // 星のゴールド（テーマ色）
    "d": "#c89a28",  // 影
    "l": "#ffeda0",  // ハイライト
    "w": "#ffffff",  // 白目のかがやき
    "p": "#f4a9b0"   // ほっぺ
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
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    "..............oyyo..............",
    ".............oyyyyo.............",
    ".............oyyyyo.............",
    "............oyyyyyyo............",
    ".....oooooooyyyyyyyyooooooo.....",
    "....olyyyyyyyyyyyyyyyyyyyddo....",
    "....olyyyyyyowyyyyowyyyyyddo....",
    "......oyyyyyooyyyyooyyyydo......",
    "........opyyyyyooyyyyypo........",
    ".........oyyyyyyyyyyddo.........",
    "........oyyyyyo..oyyyydo........",
    ".......oyyyyo......oyyddo.......",
    "......oyyyyo........oyyddo......",
    ".....oyyyyo..........oyyddo.....",
    ".....oyyyo............oyddo.....",
    ".....oooo.............oooo......",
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
    "................................",
    "...............oo...............",
    "..............oyyo..............",
    "..............oyyo..............",
    ".............oyyyyo.............",
    ".............oyyyyo.............",
    "............oyyyyyyo............",
    ".....oooooooyyyyyyyyooooooo.....",
    "....olyyyyyyyyyyyyyyyyyyyddo....",
    "....olyyyyyyyyyllyyyyyyyyddo....",
    "......oyyyyyyyllllyyyyyydo......",
    "........oyyyyyllllyyyydo........",
    ".........oyyyyllllyyddo.........",
    "........oyyyyyo..oyyyydo........",
    ".......oyyyyo......oyyddo.......",
    "......oyyyyo........oyyddo......",
    ".....oyyyyo..........oyyddo.....",
    ".....oyyyo............oyddo.....",
    ".....oooo.............oooo......",
    "................................",
    "................................"
  ]
});

// ===== m146.js =====
// No.146 ナガレボシン — 流星の精。尾を引いて夜空を走る（ほし・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 146,
  id: "nagareboshin",
  name: "ナガレボシン",
  category: "りゅうせいモンスター",
  desc: "ねがいごとを かなえるために よぞらを はしりまわる。おを ひいた あとには ほしくずが ふりそそぐ。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 60, atk: 75, def: 50, spd: 95 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "りゅうせいだん", type: "ghost",  power: 70, acc: 90,  effect: "none" },
    { name: "しっぽコメット", type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "よぞらかけ",     type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "ほしのまたたき", type: "ghost",  power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#f0c232",
  palette: {
    "o": "#38280e",  // アウトライン（暗い金茶）
    "y": "#f0c232",  // 流星のゴールド（テーマ色）
    "d": "#c08e20",  // 影
    "l": "#ffeda0",  // ハイライト・尾
    "w": "#ffffff",  // 白目・尾のかがやき
    "p": "#f4a9b0"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...................oo...........",
    "..................olyo..........",
    "..................olyo..........",
    ".................olyyyo.........",
    ".................oyyyyo.........",
    "................oyyyyyyo........",
    "................oyyyyyyo........",
    "........ooooooooyyyyyyyyooooooo.",
    ".ooooooolyyyyyyyyyyyyyyyyyyyddo.",
    "owwllllyolyyyyyowyyyyyowyyyyyddo",
    ".owwllyoolyyyyyooyyyyyooyyyyyddo",
    "..ooooo.olyyyyyyyyooyyyyyyyddo..",
    "..........oyyyyyyyyyyyyyyddo....",
    "............oyyyyyyyyyyyddo.....",
    "...........oyyyyyo..oyyyddo.....",
    "..........oyyyyyo....oyyyddo....",
    ".........oyyyyo.......oyyddo....",
    "........oyyyyo.........oyyddo...",
    ".......oyyyyo...........oyyddo..",
    ".......oyyyo............oyddo...",
    "......oyyyo.............oyddo...",
    "......oyyyo.............oyddo...",
    ".....oyyyo...............oyddo..",
    ".....oyyo.................oydo..",
    ".....ooo..................ooo...",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................oo..............",
    "...............oydo.............",
    "...............oydo.............",
    "..............oyyyyo............",
    "..............oyyyyo............",
    ".............oyyyyyyo...........",
    ".............oyyyyyyo...........",
    ".....ooooooooyyyyyyyyooooooo....",
    "....olyyyyyyyyyyyyyyyyyyyddoooo.",
    ".....olyyyyyyyyllyyyyyyyddowllyo",
    ".....olyyyyyyyyllyyyyyyyddoooo..",
    "......olyyyyyyyyyyyyyyyydo......",
    "........oyyyyyyyyyyyyyyddo......",
    "..........oyyyyyyyyyyyddo.......",
    ".........oyyyyyo..oyyyddo.......",
    "........oyyyyyo....oyyyddo......",
    ".......oyyyyo.......oyyddo......",
    "......oyyyyo.........oyyddo.....",
    ".....oyyyyo...........oyyddo....",
    ".....oyyyo............oyddo.....",
    "....oyyyo.............oyddo.....",
    "....oyyyo.............oyddo.....",
    "...oyyyo...............oyddo....",
    "...oyyo.................oydo....",
    "...ooo..................ooo.....",
    "................................",
    "................................"
  ]
});

// ===== m147.js =====
// No.147 スザクレア —【伝説】南の空を守る朱雀。炎の尾羽が孔雀のように開く（ほのお）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 147,
  id: "suzakurea",
  name: "スザクレア",
  category: "すざくモンスター",
  desc: "みなみの そらを まもる でんせつの ひのとり。おばねを ひろげると そらが あかね いろに そまる。",
  stage: 9,
  types: ["fire"],
  stats: { hp: 95, atk: 120, def: 75, spd: 115 },
  catchRate: 15,
  evolvesTo: null,
  moves: [
    { name: "すざくのほのお", type: "fire",   power: 90, acc: 80,  effect: "burn" },
    { name: "かえんのおうぎ", type: "fire",   power: 70, acc: 95,  effect: "none" },
    { name: "つばさのまい",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "つつきおとし",   type: "normal", power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#e8432c",
  palette: {
    "o": "#33101a",  // アウトライン（暗い臙脂）
    "r": "#e8432c",  // 朱色の体（テーマ色）
    "s": "#a02418",  // 影の赤
    "f": "#ff8a3a",  // 炎のオレンジ
    "y": "#ffd23d",  // 炎の先・むねの紋
    "g": "#ffb347",  // くちばし・あし
    "w": "#ffffff"   // 目のかがやき
  },
  front: [
    "................................",
    "............oooooooo............",
    ".........ooooyyyyyyoooo.........",
    "........ooyyyyyyyyyyyyoo........",
    "......ooyyyyyffffffyyyyyoo......",
    ".....ooyyyyffffffffffyyyyoo.....",
    ".....oyyyffffrrrrrrffffyyyo.....",
    "....ooyyfffrrrrrrrrrrfffyyoo....",
    "...ooyyfffrroooooooorrfffyyoo...",
    "...ooyyffoggorworrsorrfffyyoo...",
    "...ooyyffoggorworrsorrfffyyoo...",
    "..oyyfffrrrrorrrrrsorrrrfffyyo..",
    "..oyyfffrrrrrorrrsorrrrrfffyyo..",
    "..oooooooooooorrrsooooooooooo...",
    ".....offrrrorrrrrrrssorrrffo....",
    ".....offrrrorrrrrrrssorrrffo....",
    "......offroorrryyrrssoorffo.....",
    ".......ooooorryyyyrssoooooo.....",
    "...........orryyyyrsso..........",
    "...........orrryyrrsso..........",
    "...........orrrrrrrsso..........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............ooooooooo...........",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    "...........ogggo.ogggo..........",
    "...........ooooo.ooooo..........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "............oooooooo............",
    ".........ooooyyyyyyoooo.........",
    "........ooyyyyyyyyyyyyoo........",
    "......ooyyyyyffffffyyyyyoo......",
    ".....ooyyyyffffffffffyyyyoo.....",
    ".....oyyyffffrrrrrrffffyyyo.....",
    "....ooyyfffrrrrrrrrrrfffyyoo....",
    "...ooyyfffrroooooooorrfffyyoo...",
    "...ooyyffrrrorrrrssorrfffyyoo...",
    "...ooyyffrrrorrrrssorrfffyyoo...",
    "..oyyfffrrrrorrrrrsorrrrfffyyo..",
    "..oyyfffrrrrrorrrsorrrrrfffyyo..",
    "..oooooooooooorrrsooooooooooo...",
    ".....offrrrorsrrrrrssorrrffo....",
    ".....offrrrorsrrrrrssorrrffo....",
    "......offroorrrrrrrssoorffo.....",
    ".......oooooorrrrrssoooooo......",
    "...........orrrrrrrsso..........",
    "...........orrrrrrrsso..........",
    "...........orrrrrrrsso..........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............orrrrrsso...........",
    "............ooooooooo...........",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    ".............ogo.ogo............",
    "...........ogggo.ogggo..........",
    "...........ooooo.ooooo..........",
    "................................",
    "................................"
  ]
});

// ===== m148.js =====
// No.148 ライガロス —【伝説】雷雲を駆ける雷狼。体に稲妻の紋様（でんき）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 148,
  id: "raigarosu",
  name: "ライガロス",
  category: "らいろうモンスター",
  desc: "らいうんを かけぬける でんせつの おおかみ。からだの いなずまもようは おこると まばゆく ひかる。",
  stage: 9,
  types: ["electric"],
  stats: { hp: 90, atk: 110, def: 70, spd: 130 },
  catchRate: 15,
  evolvesTo: null,
  moves: [
    { name: "らいめいキバ",     type: "electric", power: 85, acc: 90,  effect: "paralyze" },
    { name: "いなずまダッシュ", type: "electric", power: 65, acc: 100, effect: "none" },
    { name: "あらしごえ",       type: "normal",   power: 0,  acc: 100, effect: "atk_down" },
    { name: "しっぷうづめ",     type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#f5d028",
  palette: {
    "o": "#1e1a2e",  // アウトライン（暗い藍）
    "y": "#f5d028",  // 雷光イエロー（テーマ色）
    "d": "#c49a18",  // 影
    "m": "#fcef8a",  // たてがみの淡い光
    "w": "#ffffff",  // キバ・かがやき
    "n": "#34386e",  // 稲妻の紋様（藍）
    "c": "#59e0f0"   // 目の電光
  },
  front: [
    "................................",
    "................................",
    "................................",
    ".............o...o...o..........",
    "....oo..oo..omo.omo.omo.........",
    "...oyyooyyo.omo.omo.omo.........",
    "...oyyyyyyyommmmmmmmmmmo..oo....",
    "..oyyyyyyyyommmmmmmmmmmmo.oyo...",
    ".oyyocyyyyyommmmmmmmmmmmo..oyyo.",
    "oyyyocyyyyyommmmmmmmmmmmo..oyyo.",
    "oyyyyyyyyyyommmmmmmmmmmmo.oyyo..",
    "oywooyyyyyyommmmmmmmmmmo..oyyo..",
    ".ooooyyyyyyymmmmmmmmmmmoooooyo..",
    "....oyyyyyyyyyyyyyyyyyyddddoo...",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "...oyyyynnyyynnyyynnyyydddo.....",
    "...oyyynnyyynnyyynnyyyydddo.....",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "...oyyyyyyyyyyyyyyyyyyydddo.....",
    "....oyyyyyyyyyyyyyyyyyydddo.....",
    ".....oyydooooooooooooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oddo.oddooyyddo......",
    ".....oyydo.oooo.oooooyyddo......",
    "....oyyydo..........oyyyddo.....",
    "....oyyydo..........oyyyddo.....",
    "....oooooo..........ooooooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    ".............o...o...o..........",
    "............omo.omo.omo.........",
    ".........oo.omo.omo.omo.oo......",
    "........ommmmmmmmmmmmmmmo.......",
    ".......ommmmmmmmmmmmmmmmmo......",
    "......ommmmoyyyyyyyyommmmo......",
    "......ommmmoyyyyyyyyommmmo......",
    "......ommmmoyyyyyyyyommmmo.oo...",
    "......ommmmoyyyyyyyyommmmoyyo...",
    "......ommmmoyyyyyyyyommmmoyyo...",
    "..........oyyyyyyyyyyo...oyyo...",
    "..........oyyyyyyyyyyyyyyyo.....",
    "..........oyyyyyyyyyyydo........",
    "..........oyynnyyynnyyddo.......",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyyyyyyyyyddo........",
    "..........oyyooooooyyddo........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    "..........oyyo....oyydo.........",
    ".........oyyddo..oyyddo.........",
    ".........oooooo..oooooo.........",
    "................................",
    "................................"
  ]
});

// ===== m149.js =====
// No.149 ワダツミラ —【伝説】海底神殿に眠る海神の大蛇龍（みず/ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 149,
  id: "wadatsumira",
  name: "ワダツミラ",
  category: "かいしんモンスター",
  desc: "かいていしんでんに ねむる うみの かみ。めざめると おおなみが おこり うみが さかまくと いう。",
  stage: 9,
  types: ["water", "dragon"],
  stats: { hp: 125, atk: 100, def: 115, spd: 70 },
  catchRate: 12,
  evolvesTo: null,
  moves: [
    { name: "うずしおブレス",   type: "water",  power: 85, acc: 85,  effect: "none" },
    { name: "りゅうのうねり",   type: "dragon", power: 70, acc: 95,  effect: "none" },
    { name: "かいおうのよろい", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "つなみおとし",     type: "water",  power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#2e8cc8",
  palette: {
    "o": "#0e1c34",  // アウトライン（深海の紺）
    "b": "#2e8cc8",  // うみの青（テーマ色）
    "s": "#1d5a92",  // 影の青
    "c": "#62d8e8",  // ヒレのシアン
    "t": "#d8f0f8",  // はらの貝がら色",
    "g": "#ffd23d",  // 王冠とヒゲの金
    "w": "#ffffff"   // 目のかがやき
  },
  front: [
    "................................",
    ".........o...o...o..............",
    "........ogo.ogo.ogo.............",
    "........ogggggggggo.............",
    ".......obbbbbbbbbbbo............",
    "......obbbbbbbbbbbsso...........",
    "......obwobbbbbbbbsso...........",
    "...gg.obwobbbbbbbbsso...........",
    "..gg..obbooobbbbbssso...........",
    ".gg...obbbbbbbbbbssso...........",
    "......oooooootbbbbssocco........",
    "..............ottbbbssocco......",
    "................ottbbbssocco....",
    "..................ottbbbsso.....",
    "...................ottbbbsso....",
    "....................ottbbbsso...",
    ".....................ottbbbsso..",
    ".....................ottbbbsso..",
    "...oo................ottbbbsso..",
    "..occo...............ottbbbsso..",
    "..occco.............oottbbbsso..",
    "..obbbo.........ooooooooooooo...",
    "..obbooooooooooooooooooooooo....",
    "...ottttbbbbbbbbbbbbbbbsssso....",
    "..otttttbbbbbbbbbbbbbbbbsssso...",
    "..otttttbbbbbbbbbbbbbbbbsssso...",
    "..ottttbbbbbbbbbbbbbbbbssssso...",
    "...otttbbbbbbbbbbbbbbssssso.....",
    "....ooooooooooooooooooooooo.....",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    ".........o...o...o..............",
    "........ogo.ogo.ogo.............",
    "........ogggggggggo.............",
    ".......obbbbbbbbbbbo............",
    "......obbbbbbbbbbbsso...........",
    "......obbbbbbbbbbbsso...........",
    "......obbbbbbbbbbbsso...........",
    "......obbbbbbbbbbsso............",
    "......obbbbbbbbbbsso............",
    "......ooooooobbbbssocco.........",
    "..............obbbbssocco.......",
    "................obbbbssocco.....",
    "..................obbbbsso......",
    "...................obbbbsso.....",
    "....................obbbbsso....",
    ".....................obbbbsso...",
    ".....................obbbbsso...",
    "...oo................obbbbsso...",
    "..occo...............obbbbsso...",
    "..occco.............oobbbbsso...",
    "..obbbo.........ooooooooooooo...",
    "..obbooooooooooooooooooooooo....",
    "...obbbbbbbbbbbbbbbbbbbsssso....",
    "..obbbbbbbbbbbbbbbbbbbbsssso....",
    "..obbbbbbbbbbbbbbbbbbbbsssso....",
    "..obbbbbbbbbbbbbbbbbbbssssso....",
    "...obbbbbbbbbbbbbbbbssssso......",
    "....ooooooooooooooooooooooo.....",
    "................................",
    "................................",
    "................................"
  ]
});

// ===== m150.js =====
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

// ===== m151.js =====
// No.151 ホシノコ —【幻】星から落ちてきた小さな子。淡く光る体に伝説級の力（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 151,
  id: "hoshinoko",
  name: "ホシノコ",
  category: "ほしのこモンスター",
  desc: "ほしから おちてきた ちいさな こども。あわく ひかる からだには でんせつきゅうの ちからが ねむる。",
  stage: 9,
  types: ["normal"],
  stats: { hp: 100, atk: 100, def: 100, spd: 100 },
  catchRate: 30,
  evolvesTo: null,
  moves: [
    { name: "にじいろビーム", type: "normal", power: 70, acc: 95,  effect: "none" },
    { name: "ほしのうた",     type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "ゆめのはどう",   type: "ghost",  power: 60, acc: 100, effect: "none" },
    { name: "コメットダイブ", type: "normal", power: 80, acc: 90,  effect: "none" }
  ],
  themeColor: "#fff2dc",
  palette: {
    "o": "#3a2c4a",  // アウトライン（よあけの紫）
    "c": "#fff2dc",  // 淡く光るクリーム（テーマ色）
    "d": "#e8cfae",  // 影
    "h": "#ffd6e8",  // 虹のパステルピンク
    "b": "#cfe8ff",  // 虹のパステルブルー
    "y": "#fff5b0",  // 虹のパステルイエロー
    "p": "#f7a8c0",  // ほっぺ
    "w": "#ffffff"   // 白のかがやき
  },
  front: [
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......................yyy......",
    "......b.................y.......",
    ".....bbb........................",
    "......b.........................",
    "............................w...",
    "..w.............................",
    "...........oo......oo...........",
    "..........occo....occo..........",
    "..........occoooooocco..........",
    ".........occcccccccccco..y......",
    "........occcccccccccccdo........",
    "........ocoooccccccooodo........",
    "........ocowbccccccowbdo........",
    "...h....ocoooccccccooodo........",
    "..hhh...opccccccccccccpo........",
    "...h....occccccoocccccdo........",
    "........occcccccccccccdo........",
    ".........occcccccccccdo....b....",
    "..........occcccccccco....bbb...",
    ".........occhhhhhhhhcdo....b....",
    ".........occhhhhhhhhcdo.........",
    ".........occhhhhhhhhcdo.........",
    ".........occchhhhhhccdo.........",
    ".........occcccccccccdo.........",
    "..........occdo..occdo..........",
    "..........occdo..occdo..........",
    "..........ooooo..ooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "........................y.......",
    ".......................yyy......",
    "......b.................y.......",
    ".....bbb........................",
    "......b.........................",
    "............................w...",
    "..w.............................",
    "...........oo......oo...........",
    "..........occo....occo..........",
    "..........occoooooocco..........",
    ".........occcccccccccco..y......",
    "........occcccccccccccdo........",
    "........occcccccccccccdo........",
    "........occcccccccccccdo........",
    "...h....occcccccccccccdo........",
    "..hhh...occcccccccccccdo........",
    "...h....occcccccccccccdo........",
    "........occcccccccccccdo........",
    ".........occcccccccccdo....b....",
    "..........occcccccccco....bbb...",
    ".........occcyyccccccdo....b....",
    ".........occyyyycccccdo.........",
    ".........occcyyccccccdo.........",
    ".........occcccccccccdo.........",
    ".........occcccccccccdo.........",
    "..........occdo..occdo..........",
    "..........occdo..occdo..........",
    "..........ooooo..ooooo..........",
    "................................"
  ]
});
