// Mira and the Tide Lantern — puzzle logic and story state.
// The puzzle is a chain told by the story, not by combining
// everything with everything: talk, find the oil, oil the lantern,
// unlock the hatch with the key, light it. Each step only opens
// once the one before it is done, and Pak Darman remembers.

import { DARMAN_LINES, NARRATION } from './config.js';

// Stages of the story:
// 0 — Mira has not talked to Pak Darman yet.
// 1 — talked; the oil can is waiting in the crate.
// 2 — oil can in hand.
// 3 — lantern oiled.
// 4 — hatch unlocked with the brass key.
// 5 — lantern lit; the ferry is coming in.
export function createPuzzleState() {
  return {
    stage: 0,
    hasOil: false,
    oiled: false,
    unlocked: false,
    lit: false,
    // 0 → 1 as the ferry steers in after the lighting.
    ferry: 0,
    finished: false,
  };
}

// What Pak Darman says right now — his line follows the stage, so
// he remembers what Mira has already done.
export function darmanLine(state) {
  return DARMAN_LINES[state.stage];
}

// Using the old fisherman: talking is always the way forward, and
// the first talk opens the story.
export function useDarman(state) {
  const line = darmanLine(state);
  if (state.stage === 0) state.stage = 1;
  return { speaker: 'Pak Darman', line };
}

// Using the wooden crate: nailed shut until Darman points Mira at
// it, then it gives up the oil can.
export function useCrate(state) {
  if (state.stage === 0) {
    return { speaker: 'Mira', line: NARRATION.crateLocked };
  }
  if (state.hasOil) {
    return { speaker: 'Mira', line: 'The crate is empty now \u2014 just sawdust and the smell of the sea.' };
  }
  state.hasOil = true;
  state.stage = 2;
  return { speaker: 'Mira', line: NARRATION.crateOpened, gotItem: 'oilCan', sound: 'pickup' };
}

// Using the lantern post: each step needs the right thing at the
// right time — oil before the key, the key before the flame.
export function useLantern(state, selectedItem) {
  if (state.lit) {
    return { speaker: 'Mira', line: 'The tide lantern burns bright. The ferry is on its way.' };
  }
  if (!state.oiled) {
    if (selectedItem === 'oilCan') {
      state.oiled = true;
      state.stage = 3;
      return { speaker: 'Mira', line: NARRATION.lanternOiled, sound: 'oil' };
    }
    return { speaker: 'Mira', line: NARRATION.lanternRusted };
  }
  if (!state.unlocked) {
    if (selectedItem === 'brassKey') {
      state.unlocked = true;
      state.stage = 4;
      return { speaker: 'Mira', line: NARRATION.hatchUnlocked, sound: 'key' };
    }
    return { speaker: 'Mira', line: NARRATION.hatchLocked };
  }
  state.lit = true;
  state.stage = 5;
  state.finished = true;
  return {
    speaker: 'Mira',
    line: NARRATION.lanternLit,
    sound: 'light',
    ending: true,
  };
}

// After the lighting, the ferry steers in over a few seconds.
export function updatePuzzle(state, dt) {
  if (state.lit && state.ferry < 1) {
    state.ferry = Math.min(1, state.ferry + dt / 6);
  }
}

export function isFinished(state) {
  return state.finished;
}
