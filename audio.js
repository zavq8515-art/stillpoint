// Procedural ASMR Sound Synthesizer for Stillpoint (All 4 Worlds)
const SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let lastImpactTime = 0;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function setMuted(val) {
    muted = val;
  }

  function isMuted() {
    return muted;
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.14, freqEnd = null) {
    if (muted) return;
    ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playMaterialImpact(material, intensity = 0.6) {
    if (muted) return;
    ensureContext();
    if (!ctx) return;
    const now = performance.now();
    if (now - lastImpactTime < 55) return;
    lastImpactTime = now;

    const vol = Math.min(0.24, Math.max(0.03, intensity * 0.2));
    const jitter = 0.95 + Math.random() * 0.1;

    switch (material) {
      case 'ceramic':
        playTone(1380 * jitter, 0.22, 'sine', vol * 0.7);
        playTone(2760 * jitter, 0.14, 'triangle', vol * 0.35);
        break;
      case 'glass':
        playTone(1960 * jitter, 0.28, 'sine', vol * 0.65);
        playTone(3420 * jitter, 0.18, 'sine', vol * 0.3);
        break;
      case 'wood':
        playTone(320 * jitter, 0.11, 'triangle', vol * 0.9, 140);
        playTone(620 * jitter, 0.06, 'sine', vol * 0.35);
        break;
      case 'leather':
        playTone(165 * jitter, 0.12, 'sine', vol * 0.95, 65);
        break;
      case 'metal':
        playTone(1120 * jitter, 0.32, 'sine', vol * 0.6);
        playTone(2240 * jitter, 0.24, 'triangle', vol * 0.35);
        break;
      case 'cat':
        playTone(190 * jitter, 0.14, 'sine', vol * 0.7, 110);
        playTone(440 * jitter, 0.18, 'sine', vol * 0.16, 520);
        break;
      case 'stone':
        playTone(140 * jitter, 0.16, 'triangle', vol * 0.9, 70);
        break;
      default:
        playTone(260 * jitter, 0.1, 'sine', vol * 0.7, 120);
    }

    if (navigator.vibrate && intensity > 0.35) {
      navigator.vibrate(Math.min(24, Math.round(intensity * 18)));
    }
  }

  function playSplash() {
    if (muted) return;
    ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.42);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    playTone(220, 0.18, 'sine', 0.16, 85);
  }

  function playDrop() {
    playTone(520, 0.08, 'sine', 0.07, 360);
  }

  function playRotate() {
    playTone(680, 0.05, 'triangle', 0.06, 820);
  }

  function playBell() {
    playTone(1046.5, 0.65, 'sine', 0.14);
    playTone(2093, 0.45, 'triangle', 0.07);
    playTone(3136, 0.28, 'sine', 0.04);
  }

  function playLanternLight() {
    playTone(784, 0.35, 'sine', 0.1, 1175);
    playTone(1568, 0.25, 'sine', 0.05);
  }

  function playLaunch() {
    playTone(280, 0.22, 'sine', 0.12, 680);
  }

  function playMoonLand() {
    playTone(420, 0.18, 'sine', 0.11, 260);
    playTone(840, 0.15, 'triangle', 0.05);
  }

  function playFailSoft() {
    playTone(310, 0.24, 'sine', 0.11, 175);
    setTimeout(() => playTone(220, 0.3, 'sine', 0.09, 130), 110);
  }

  function playTick(step) {
    const notes = [523.25, 659.25, 783.99];
    playTone(notes[step % notes.length], 0.22, 'sine', 0.09);
  }

  function playWin() {
    if (muted) return;
    ensureContext();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playTone(n, 0.55, 'sine', 0.11), idx * 95);
    });
  }

  return {
    ensureContext,
    setMuted,
    isMuted,
    playMaterialImpact,
    playSplash,
    playDrop,
    playRotate,
    playBell,
    playLanternLight,
    playLaunch,
    playMoonLand,
    playFailSoft,
    playTick,
    playWin,
  };
})();
