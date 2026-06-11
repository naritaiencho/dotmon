# ドットモン151

ブラウザで遊べるドット絵モンスター収集RPG。オリジナルモンスター151匹を捕まえて図鑑を完成させよう。

**▶ あそぶ: https://naritaiencho.github.io/dotmon/** （スマホ対応・インストール不要）

## あそびかた

- 移動: 矢印キー / WASD（スマホは画面の十字キー）
- けってい: Z / Enter（スマホは A）
- ずかん / キャンセル: X / Esc（スマホは B）
- 草むら・洞窟・砂浜・祠を歩くと野生のドットモンが出現。弱らせてボールで捕獲！
- ハートのパネルで全回復＆セーブ（オートセーブ対応）

## 特徴

- **完全オリジナルのモンスター151匹**（ドット絵・タイプ・技・進化・図鑑説明文すべて）
- 8タイプの相性バトル、進化、伝説の5匹
- 素のHTML/JS/Canvas製。ビルド不要・依存ゼロ
- WebAudioによるチップチューンBGM/SFX

## 開発

```
node tools/validate.js js/monsters/m001.js   # モンスター単体検証
node tools/validate_all.js                   # 151匹横断検証
node tools/bundle.js                         # monsters.bundle.js 生成
node tools/preview.js js/monsters/m001.js    # ターミナルでドット絵プレビュー
python tools/e2e_test.py 151                 # Playwright E2E
```

モンスターデータの仕様は `MONSTER_SPEC.md`、図鑑の設計は `docs/dex_skeleton.md` を参照。

---

🤖 このゲームは Claude Fable 5 によって設計・開発されました（モンスター151匹のデザイン含む）
