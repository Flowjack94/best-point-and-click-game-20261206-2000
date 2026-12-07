// Mira and the Tide Lantern — sounds.
// Every sound is a WebAudio oscillator shaped in code: no sound
// files, no network. Audio starts only after a user gesture, as
// browsers require; before that the game stays silent.

export function createAudio() {
  return { context: null, unlocked: false };
}

// Build the audio context on the first gesture that needs sound.
export function ensureAudio(audio) {
  if (audio.context) {
    if (audio.context.state === 'suspended') void audio.context.resume();
    return audio.context;
  }
  const Ctor = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctor) return null;
  audio.context = new Ctor();
  return audio.context;
}

// A short tone: frequency, length, shape and volume in one call.
function tone(ctx, { freq, endFreq = null, duration, type = 'sine', gain = 0.12, when = 0 }) {
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

// Named sounds, one per game moment. Sounds only play once the
// player has clicked (audio.unlocked): creating an AudioContext
// without a gesture only logs a warning, so shot mode stays silent.
export function playSound(audio, name) {
  if (!audio.unlocked) return;
  const ctx = ensureAudio(audio);
  if (!ctx) return;
  switch (name) {
    case 'click':
      tone(ctx, { freq: 660, duration: 0.07, type: 'triangle', gain: 0.06 });
      break;
    case 'step':
      tone(ctx, { freq: 180, endFreq: 120, duration: 0.06, type: 'sine', gain: 0.03 });
      break;
    case 'talk':
      tone(ctx, { freq: 520, duration: 0.09, type: 'sine', gain: 0.07 });
      tone(ctx, { freq: 780, duration: 0.12, type: 'sine', gain: 0.05, when: 0.08 });
      break;
    case 'pickup':
      tone(ctx, { freq: 523, duration: 0.1, type: 'triangle', gain: 0.09 });
      tone(ctx, { freq: 784, duration: 0.14, type: 'triangle', gain: 0.09, when: 0.09 });
      break;
    case 'oil':
      tone(ctx, { freq: 300, endFreq: 90, duration: 0.5, type: 'sawtooth', gain: 0.04 });
      break;
    case 'key':
      tone(ctx, { freq: 980, duration: 0.06, type: 'square', gain: 0.05 });
      tone(ctx, { freq: 1240, duration: 0.09, type: 'square', gain: 0.05, when: 0.09 });
      break;
    case 'light':
      tone(ctx, { freq: 220, endFreq: 880, duration: 0.7, type: 'sine', gain: 0.08 });
      tone(ctx, { freq: 1108, duration: 0.5, type: 'triangle', gain: 0.05, when: 0.5 });
      break;
    case 'horn':
      // The ferry's low horn, two long notes.
      tone(ctx, { freq: 174, duration: 1.1, type: 'sawtooth', gain: 0.07 });
      tone(ctx, { freq: 174, duration: 1.1, type: 'sawtooth', gain: 0.07, when: 1.3 });
      tone(ctx, { freq: 261, duration: 1.1, type: 'sine', gain: 0.05 });
      tone(ctx, { freq: 261, duration: 1.1, type: 'sine', gain: 0.05, when: 1.3 });
      break;
    default:
      break;
  }
}
