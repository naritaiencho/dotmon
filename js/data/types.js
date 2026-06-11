// タイプ定義と相性表（エンジン・検証ツールで共有する唯一のソース）
// ブラウザ: window.TYPES / Node(検証): global.window.TYPES
window.TYPES = {
  // タイプID一覧（モンスターデータの types / moves[].type はこの中から選ぶ）
  list: ["normal", "fire", "water", "grass", "electric", "rock", "ghost", "dragon"],

  // 表示名（日本語）
  names: {
    normal: "ノーマル",
    fire: "ほのお",
    water: "みず",
    grass: "くさ",
    electric: "でんき",
    rock: "いわ",
    ghost: "ゴースト",
    dragon: "ドラゴン",
  },

  // UIバッジ色
  colors: {
    normal: "#a8a878",
    fire: "#f08030",
    water: "#6890f0",
    grass: "#78c850",
    electric: "#f8d030",
    rock: "#b8a038",
    ghost: "#705898",
    dragon: "#7038f8",
  },

  // 相性表: chart[攻撃タイプ][防御タイプ] = 倍率（記載がなければ1.0）
  // 2.0=こうかばつぐん 0.5=いまひとつ 0=こうかなし
  chart: {
    normal: { rock: 0.5, ghost: 0 },
    fire: { fire: 0.5, water: 0.5, grass: 2, rock: 0.5, dragon: 0.5 },
    water: { fire: 2, water: 0.5, grass: 0.5, rock: 2, dragon: 0.5 },
    grass: { fire: 0.5, water: 2, grass: 0.5, rock: 2, dragon: 0.5 },
    electric: { water: 2, grass: 0.5, electric: 0.5, rock: 0, dragon: 0.5 },
    rock: { fire: 2, electric: 2, grass: 0.5, water: 0.5 },
    ghost: { normal: 0, ghost: 2 },
    dragon: { dragon: 2 },
  },

  // 倍率取得（防御側は1〜2タイプ）
  effectiveness(atkType, defTypes) {
    let m = 1;
    for (const d of defTypes) {
      const row = this.chart[atkType];
      if (row && d in row) m *= row[d];
    }
    return m;
  },

  // 技のeffect列挙（これ以外は検証エラー）
  effects: ["none", "atk_up", "def_up", "spd_up", "atk_down", "def_down", "spd_down", "burn", "paralyze", "heal"],
};
