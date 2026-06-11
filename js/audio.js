// ドットモン151 チップチューン・サウンドシステム（WebAudio）
// dot-damashii の AudioSys をベースにRPG向けへ拡張
const AudioSys = (() => {
  let ctx = null;
  let master = null;
  let bgmGain = null;
  let bgmTimer = null;
  let bgmStep = 0;
  let currentTrack = null;

  function init() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.3;
      master.connect(ctx.destination);
      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.4;
      bgmGain.connect(master);
    } catch (e) {
      ctx = null;
    }
  }

  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  function blip(freq, dur, type, vol, slide, dest, delay) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
    g.gain.setValueAtTime(vol || 0.5, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g);
    g.connect(dest || master);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function noise(dur, vol, filterFreq, delay) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const len = Math.max(1, (ctx.sampleRate * dur) | 0);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = filterFreq || 1000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.5, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0);
  }

  // 連続フレーズ用（delay秒後に発音をスケジュール）
  function seq(notes, stepSec, dur, type, vol) {
    notes.forEach((n, i) => {
      if (n) blip(midi(n), dur, type, vol, 0, master, i * stepSec);
    });
  }

  function sfx(name) {
    if (!ctx) return;
    switch (name) {
      // ===== UI =====
      case "cursor": blip(660, 0.04, "square", 0.18); break;
      case "select": blip(523, 0.06, "square", 0.25); blip(784, 0.09, "square", 0.25, 0, master, 0.05); break;
      case "cancel": blip(784, 0.05, "square", 0.22); blip(440, 0.09, "square", 0.22, 0, master, 0.05); break;
      case "start":
        seq([72, 76, 79, 84], 0.09, 0.12, "square", 0.3);
        blip(midi(84), 0.3, "square", 0.25, 0, master, 0.36);
        break;
      case "dexOpen": blip(988, 0.05, "square", 0.2); blip(1318, 0.08, "square", 0.2, 0, master, 0.06); noise(0.04, 0.12, 5000, 0.06); break;
      case "save":
        blip(660, 0.07, "square", 0.22); blip(660, 0.07, "square", 0.22, 0, master, 0.1);
        blip(990, 0.18, "square", 0.25, 0, master, 0.2);
        break;

      // ===== 戦闘・打撃（相性で音を変える） =====
      case "hit": noise(0.1, 0.55, 800); blip(120, 0.1, "square", 0.4, -50); break;
      case "hitWeak": noise(0.06, 0.3, 1600); blip(300, 0.06, "triangle", 0.25, -120); break;
      case "hitSuper":
        noise(0.2, 0.8, 500); blip(80, 0.18, "square", 0.55, -30);
        blip(1400, 0.12, "sawtooth", 0.3, -1000);
        noise(0.12, 0.4, 3000, 0.05);
        break;

      // ===== 能力変化・状態異常 =====
      case "statUp": seq([69, 73, 76, 81], 0.05, 0.08, "square", 0.25); break;
      case "statDown": seq([69, 65, 62, 57], 0.06, 0.1, "square", 0.25); blip(midi(57), 0.15, "square", 0.2, -40, master, 0.18); break;
      case "burn": noise(0.35, 0.5, 700); blip(220, 0.3, "sawtooth", 0.3, -150); noise(0.15, 0.3, 1800, 0.1); break;
      case "paralyze":
        blip(1200, 0.06, "sawtooth", 0.3, -700);
        blip(900, 0.06, "sawtooth", 0.28, -500, master, 0.07);
        blip(1400, 0.08, "sawtooth", 0.26, -900, master, 0.14);
        noise(0.18, 0.3, 5000);
        break;
      case "heal": seq([79, 83, 86, 91], 0.07, 0.2, "triangle", 0.3); break;
      case "faint": blip(520, 0.55, "square", 0.45, -430); blip(260, 0.55, "square", 0.3, -215); break;

      // ===== 捕獲 =====
      case "ballThrow": blip(300, 0.22, "square", 0.3, 500); noise(0.08, 0.2, 2500); break;
      case "ballShake": blip(170, 0.06, "square", 0.35, -50); noise(0.04, 0.25, 900); break;
      case "catchOk":
        // 捕獲成功ファンファーレ（2声）
        seq([72, 72, 72, 76, 79], 0.09, 0.12, "square", 0.3);
        seq([0, 0, 0, 67, 72], 0.09, 0.12, "square", 0.2);
        blip(midi(84), 0.45, "square", 0.3, 0, master, 0.46);
        blip(midi(76), 0.45, "square", 0.2, 0, master, 0.46);
        blip(midi(60), 0.45, "triangle", 0.25, 0, master, 0.46);
        noise(0.04, 0.15, 6000, 0.46);
        break;
      case "catchFail": noise(0.1, 0.5, 1200); blip(600, 0.2, "square", 0.3, -350, master, 0.05); blip(300, 0.2, "square", 0.25, -180, master, 0.18); break;

      // ===== フィールド・イベント =====
      case "run": noise(0.06, 0.3, 2200); noise(0.06, 0.25, 2600, 0.07); blip(500, 0.15, "square", 0.2, 600, master, 0.05); break;
      case "encounter":
        blip(1300, 0.16, "sawtooth", 0.35, -1000);
        blip(1300, 0.16, "sawtooth", 0.35, -1000, master, 0.16);
        noise(0.25, 0.35, 2000);
        break;
      case "levelup":
        seq([72, 76, 79, 84], 0.07, 0.1, "square", 0.3);
        blip(midi(88), 0.35, "square", 0.28, 0, master, 0.28);
        blip(midi(79), 0.35, "square", 0.18, 0, master, 0.28);
        break;
      case "evolve":
        // きらめく上昇音形
        seq([72, 79, 84, 91, 96], 0.07, 0.25, "sine", 0.28);
        seq([76, 83, 88, 95, 100], 0.07, 0.25, "triangle", 0.18);
        noise(0.3, 0.12, 7000);
        break;

      // ===== 勝敗 =====
      case "win":
        seq([72, 72, 72, 79, 76, 79], 0.11, 0.14, "square", 0.3);
        blip(midi(84), 0.5, "square", 0.3, 0, master, 0.66);
        blip(midi(67), 0.5, "triangle", 0.25, 0, master, 0.66);
        break;
      case "lose":
        seq([64, 62, 60, 57], 0.22, 0.3, "square", 0.3);
        blip(midi(45), 0.7, "triangle", 0.3, -20, master, 0.66);
        break;

      default: noise(0.08, 0.4, 1200); break;
    }
  }

  // ===== BGM（チップチューン・シーケンサ）=====
  // lead: square / bass: triangle / 0 = 休符 / hat: ハイハット
  const TRACKS = {
    // タイトル: 壮大な始まり（Cメジャー、ゆったり堂々と）
    title: {
      bpm: 92,
      lead: [
        67, 0, 67, 0, 72, 0, 0, 0, 74, 0, 76, 74, 72, 0, 67, 0,
        69, 0, 72, 0, 76, 0, 0, 74, 72, 0, 74, 0, 79, 0, 0, 0,
        77, 0, 76, 0, 74, 0, 72, 0, 69, 0, 72, 0, 76, 0, 74, 0,
        72, 0, 0, 0, 67, 0, 64, 0, 60, 0, 0, 0, 0, 0, 0, 0,
      ],
      bass: [
        36, 0, 43, 0, 48, 0, 43, 0, 36, 0, 43, 0, 48, 0, 43, 0,
        41, 0, 48, 0, 53, 0, 48, 0, 43, 0, 50, 0, 55, 0, 50, 0,
        38, 0, 45, 0, 50, 0, 45, 0, 41, 0, 48, 0, 43, 0, 47, 0,
        36, 0, 43, 0, 48, 0, 43, 0, 36, 0, 40, 0, 43, 0, 48, 0,
      ],
      hat: false,
    },
    // フィールド: 明るく冒険感のある64ステップループ（Cメジャー）
    overworld: {
      bpm: 126,
      lead: [
        64, 0, 62, 64, 67, 0, 64, 0, 60, 0, 62, 64, 62, 0, 60, 0,
        57, 0, 60, 62, 64, 0, 67, 0, 65, 64, 62, 0, 60, 0, 0, 0,
        64, 0, 62, 64, 67, 0, 69, 0, 72, 0, 71, 69, 67, 0, 64, 0,
        65, 0, 67, 69, 67, 0, 64, 0, 62, 0, 64, 62, 60, 0, 0, 0,
      ],
      bass: [
        48, 0, 55, 0, 48, 0, 55, 0, 45, 0, 52, 0, 45, 0, 52, 0,
        41, 0, 48, 0, 41, 0, 48, 0, 43, 0, 50, 0, 43, 0, 50, 0,
        48, 0, 55, 0, 48, 0, 55, 0, 45, 0, 52, 0, 45, 0, 52, 0,
        41, 0, 48, 0, 43, 0, 50, 0, 48, 0, 43, 0, 48, 0, 0, 0,
      ],
      hat: true,
    },
    // 通常バトル: 疾走感（Aマイナー、走るベース）
    battle: {
      bpm: 160,
      lead: [
        57, 0, 57, 60, 62, 0, 64, 62, 60, 0, 57, 0, 55, 57, 0, 0,
        57, 0, 57, 60, 62, 0, 64, 65, 67, 0, 64, 0, 62, 60, 0, 0,
        69, 0, 67, 64, 65, 0, 64, 62, 60, 0, 62, 64, 65, 64, 62, 0,
        64, 0, 62, 0, 60, 0, 57, 0, 55, 57, 60, 62, 64, 0, 57, 0,
      ],
      bass: [
        33, 45, 33, 45, 33, 45, 33, 45, 31, 43, 31, 43, 31, 43, 31, 43,
        33, 45, 33, 45, 33, 45, 33, 45, 29, 41, 29, 41, 31, 43, 31, 43,
        29, 41, 29, 41, 29, 41, 29, 41, 28, 40, 28, 40, 31, 43, 31, 43,
        33, 45, 33, 45, 31, 43, 31, 43, 33, 45, 33, 45, 35, 47, 33, 0,
      ],
      hat: true,
    },
    // 伝説戦: 不穏で激しい（Dフリジア＋半音進行、battleより緊迫）
    legend: {
      bpm: 172,
      lead: [
        62, 0, 63, 0, 62, 0, 60, 0, 62, 0, 65, 0, 68, 0, 65, 0,
        62, 0, 63, 0, 62, 0, 60, 0, 58, 0, 62, 0, 63, 62, 60, 0,
        70, 0, 68, 0, 65, 0, 62, 0, 63, 0, 62, 0, 60, 0, 58, 0,
        62, 63, 62, 63, 62, 0, 65, 0, 68, 0, 70, 0, 74, 0, 0, 0,
      ],
      bass: [
        26, 38, 26, 38, 26, 38, 26, 38, 27, 39, 27, 39, 27, 39, 27, 39,
        26, 38, 26, 38, 26, 38, 26, 38, 25, 37, 25, 37, 26, 38, 26, 38,
        24, 36, 24, 36, 25, 37, 25, 37, 26, 38, 26, 38, 27, 39, 27, 39,
        26, 38, 26, 38, 27, 39, 27, 39, 26, 38, 27, 39, 26, 38, 26, 0,
      ],
      hat: true,
    },
    // 進化中: 短い不思議系ループ（全音音階の上昇感）
    evolve: {
      bpm: 140,
      lead: [60, 0, 64, 0, 67, 0, 72, 0, 62, 0, 66, 0, 69, 0, 74, 0],
      bass: [48, 0, 0, 0, 48, 0, 0, 0, 50, 0, 0, 0, 50, 0, 0, 0],
      hat: false,
    },
  };

  function playBgm(name) {
    if (!ctx) return;
    stopBgm();
    const tr = TRACKS[name];
    if (!tr) return;
    currentTrack = name;
    bgmStep = 0;
    const stepMs = (60000 / tr.bpm) / 2; // 8分音符
    bgmTimer = setInterval(() => {
      const i = bgmStep % tr.lead.length;
      const lead = tr.lead[i];
      const bass = tr.bass[i % tr.bass.length];
      if (lead) blip(midi(lead), 0.14, "square", 0.16, 0, bgmGain);
      if (bass) blip(midi(bass), 0.18, "triangle", 0.22, 0, bgmGain);
      if (tr.hat && i % 2 === 0) noise(0.03, 0.05, 6000);
      bgmStep++;
    }, stepMs);
  }

  function stopBgm() {
    if (bgmTimer) clearInterval(bgmTimer);
    bgmTimer = null;
    currentTrack = null;
  }

  return { init, sfx, playBgm, stopBgm, get track() { return currentTrack; } };
})();
