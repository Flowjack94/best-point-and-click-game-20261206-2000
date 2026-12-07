// Mira and the Tide Lantern — shared constants.
// One place for every number the scene, the hotspots and the puzzle
// agree on, so a tweak here moves the whole game at once.

export const VIEW = {
  width: 1280,
  height: 800,
  // The pier deck the characters walk on.
  groundY: 640,
  // Where the inventory strip starts.
  inventoryY: 724,
};

// Walkable stretch of the pier deck, in scene x.
export const WALK = { min: 90, max: 1190 };

// Hotspots: what the player can click, where they sit, and how far
// Mira must walk before she can use them.
export const HOTSPOTS = {
  darman: {
    id: 'darman',
    label: 'Pak Darman',
    hint: 'Talk to Pak Darman',
    // Circle around the old fisherman.
    x: 470, y: 545, radius: 78,
    standX: 380,
  },
  lantern: {
    id: 'lantern',
    label: 'Tide Lantern',
    hint: 'The rusted lantern post',
    // Rectangle around the lantern post and its lamp.
    x: 1020, y: 330, width: 110, height: 310,
    standX: 950,
  },
  crate: {
    id: 'crate',
    label: 'Wooden Crate',
    hint: 'A nailed-shut crate',
    // Rectangle around the crate on the deck.
    x: 205, y: 585, width: 110, height: 80,
    standX: 320,
  },
};

// The two inventory objects. The brass key is Mira's from the start;
// the oil can is found in the crate.
export const ITEMS = {
  brassKey: { id: 'brassKey', name: 'Brass Key', hint: 'Grandmother\u2019s brass key' },
  oilCan: { id: 'oilCan', name: 'Oil Can', hint: 'Half full of lamp oil' },
};

// Pak Darman remembers what Mira has done: each line is the one he
// says at that stage of the story.
export const DARMAN_LINES = [
  // 0 — first meeting.
  'Mira! The tide lantern has gone dark, and the night ferry comes at eight. The old thing is rusted stiff \u2014 it needs oil before it will open.',
  // 1 — after the first talk, before the oil is found.
  'The oil can? I left it in the wooden crate by the stilt. Take it \u2014 quick, the sun is already down.',
  // 2 — oil can in hand.
  'Good, you have got the oil. Pour it on the lantern post\u2019s hinge, then the hatch will turn.',
  // 3 — lantern oiled, hatch still locked.
  'Now the brass key \u2014 the one your grandmother left you. It fits the hatch. Turn it, and light the wick.',
  // 4 — hatch unlocked, lantern unlit.
  'Light it, Mira! The ferry\u2019s lamps are already on the water.',
  // 5 — lantern lit, ferry coming in.
  'There she burns! The ferry will see us now. You did it, Mira.',
];

export const NARRATION = {
  crateLocked: 'The crate is nailed shut. Something rattles inside \u2014 maybe Pak Darman knows what it is.',
  crateOpened: 'Inside the crate: a dented oil can, still half full. Mira takes it.',
  lanternRusted: 'The lantern post is rusted stiff. The hatch will not budge \u2014 it needs oil first.',
  lanternOiled: 'Mira pours oil over the hinge. The rust loosens with a long, low creak.',
  hatchLocked: 'The hatch is shut tight. The brass key should fit this lock.',
  hatchUnlocked: 'The brass key turns. The hatch swings open, and the smell of old lamp oil drifts out.',
  lanternLit: 'The wick catches. Warm light spills across the pier, out over the dark water.',
  ferryArrives: 'The night ferry turns toward the light, its lamps answering across the bay.',
};

export const ENDING_TITLE = 'The Night Ferry Sees the Light';
export const ENDING_LINE = 'Mira lit the tide lantern. The ferry is coming home.';
