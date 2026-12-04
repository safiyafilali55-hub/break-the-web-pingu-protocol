export class AudioFX {
  constructor() { this.ctx = null; this.enabled = true; this.musicTimer = null; this.note = 0; }
  init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); }
  tone(freq, duration = .08, type = 'sine', gain = .035) {
    if (!this.enabled) return;
    try { this.init(); const osc = this.ctx.createOscillator(), amp = this.ctx.createGain(); osc.type = type; osc.frequency.value = freq; amp.gain.setValueAtTime(gain, this.ctx.currentTime); amp.gain.exponentialRampToValueAtTime(.001, this.ctx.currentTime + duration); osc.connect(amp).connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + duration); } catch {}
  }
  hit() { this.tone(410 + Math.random()*250, .045, 'triangle', .025); }
  brick() { this.tone(520, .07, 'square', .02); }
  bonus() { [660,880,1100].forEach((n,i)=>setTimeout(()=>this.tone(n,.12,'sine',.035),i*65)); }
  lose() { this.tone(160,.3,'sawtooth',.04); }
  startMusic() { this.stopMusic(); if (!this.enabled) return; this.musicTimer = setInterval(() => { const seq=[110,164.8,220,164.8,130.8,196,261.6,196]; this.tone(seq[this.note++ % seq.length], .24, 'triangle', .009); }, 310); }
  stopMusic() { if (this.musicTimer) clearInterval(this.musicTimer); this.musicTimer = null; }
  setEnabled(value) { this.enabled = value; if (value) this.startMusic(); else this.stopMusic(); }
}
