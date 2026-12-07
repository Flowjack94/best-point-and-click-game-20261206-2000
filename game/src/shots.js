// Mira and the Tide Lantern — screenshot shots.
// `?shot=cover` (and the other names below) sets the game to an
// exact moment so a screenshot can be taken of it: the same code
// path a player reaches by playing, only jumped to directly.
// Shots never edit the game — they only set its state.

import { HOTSPOTS, DARMAN_LINES, NARRATION, ENDING_TITLE, ENDING_LINE } from './config.js';
import { showDialogue } from './dialogue.js';
import { addItem, selectItem } from './inventory.js';

export const SHOT_NAMES = ['cover', 'dialog', 'puzzle', 'ending'];

// Read ?shot=<name> from the page URL, or null when playing normally.
export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  return SHOT_NAMES.includes(shot) ? shot : null;
}

// Put the game in the shot's moment. `game` is main.js's game
// object: mira, puzzle, inventory, dialogue and the ending banner.
export function applyShot(game, shot) {
  const { mira, puzzle, inventory, dialogue } = game;
  if (shot === 'cover') {
    // The cover shows everything at once: the painted scene, Mira,
    // all three hotspots with their labels, a dialogue line, and
    // the inventory strip holding both objects.
    puzzle.stage = 2;
    puzzle.hasOil = true;
    addItem(inventory, 'oilCan');
    mira.x = 560;
    mira.targetX = 560;
    mira.facing = -1;
    showDialogue(dialogue, 'Pak Darman', DARMAN_LINES[2]);
    game.shotMode = true;
  } else if (shot === 'dialog') {
    // Mira beside Pak Darman, his first line open.
    puzzle.stage = 1;
    mira.x = HOTSPOTS.darman.standX;
    mira.targetX = mira.x;
    mira.facing = 1;
    showDialogue(dialogue, 'Pak Darman', DARMAN_LINES[0]);
    game.shotMode = true;
  } else if (shot === 'puzzle') {
    // The lantern, just lit: Mira at the post, glow on the pier.
    puzzle.stage = 5;
    puzzle.hasOil = true;
    puzzle.oiled = true;
    puzzle.unlocked = true;
    puzzle.lit = true;
    puzzle.ferry = 0.25;
    addItem(inventory, 'oilCan');
    selectItem(inventory, 'oilCan');
    mira.x = HOTSPOTS.lantern.standX;
    mira.targetX = mira.x;
    mira.facing = 1;
    showDialogue(dialogue, 'Mira', NARRATION.lanternLit);
    game.shotMode = true;
  } else if (shot === 'ending') {
    // The ferry has come in under the burning lantern.
    puzzle.stage = 5;
    puzzle.hasOil = true;
    puzzle.oiled = true;
    puzzle.unlocked = true;
    puzzle.lit = true;
    puzzle.ferry = 1;
    puzzle.finished = true;
    addItem(inventory, 'oilCan');
    mira.x = 700;
    mira.targetX = 700;
    mira.facing = 1;
    showDialogue(dialogue, 'Pak Darman', DARMAN_LINES[5]);
    game.endingTitle = ENDING_TITLE;
    game.endingLine = ENDING_LINE;
    // Long past, so the banner draws fully faded in.
    game.endingShownAt = 1;
    game.shotMode = true;
  }
}
