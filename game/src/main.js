// Mira and the Tide Lantern — the game itself.
// Wires the scene, the character, the dialogue, the inventory, the
// puzzle and the input together, and runs the frame loop. Open
// index.html in a desktop browser and click to play.

import { VIEW, HOTSPOTS, ENDING_TITLE, ENDING_LINE } from './config.js';
import { drawScene, drawHotspotMarker } from './paint.js';
import { createMira, walkTo, updateMira, drawMira } from './character.js';
import { createDialogue, showDialogue, hideDialogue, drawDialogue } from './dialogue.js';
import { createInventory, addItem, selectItem, clearSelection, drawInventory } from './inventory.js';
import { createPuzzleState, useDarman, useCrate, useLantern, updatePuzzle } from './puzzles.js';
import { bindInput, classifyClick, cursorFor } from './input.js';
import { createAudio, playSound } from './audio.js';
import { shotFromUrl, applyShot } from './shots.js';
import { roundRect } from './paint.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

// The whole game in one object, so input, shots and the loop all
// speak to the same state.
const game = {
  mira: createMira(),
  puzzle: createPuzzleState(),
  inventory: createInventory(),
  dialogue: createDialogue(),
  audio: createAudio(),
  hovered: null,
  // In a screenshot shot the hotspot labels stay on.
  shotMode: false,
  // The ending banner, shown once the ferry is in.
  endingTitle: null,
  endingLine: null,
  endingShownAt: null,
  hornPlayed: false,

  onHover(x, y) {
    this.hovered = hoverHotspot(x, y);
    canvas.style.cursor = cursorFor(this, x, y);
  },

  onEscape() {
    clearSelection(this.inventory);
  },

  onClick(x, y) {
    // The first click unlocks audio: browsers require a gesture.
    this.audio.unlocked = true;
    playSound(this.audio, 'click');
    const action = classifyClick(this, x, y);
    if (action.kind === 'dismiss-dialogue') {
      hideDialogue(this.dialogue);
      return;
    }
    if (action.kind === 'inventory') {
      selectItem(this.inventory, action.item);
      playSound(this.audio, 'talk');
      return;
    }
    if (action.kind === 'hotspot') {
      useHotspot(this, action.hotspot);
      return;
    }
    // Open deck: just walk there.
    clearSelection(this.inventory);
    walkTo(this.mira, x, null);
  },
};

function hoverHotspot(x, y) {
  if (x < 0) return null;
  // Reuse the hotspot hit test from input.js via the hotspot list.
  for (const hotspot of Object.values(HOTSPOTS)) {
    if (hotspot.radius) {
      const dx = x - hotspot.x;
      const dy = y - hotspot.y;
      if (dx * dx + dy * dy <= hotspot.radius * hotspot.radius) return hotspot;
    } else if (x >= hotspot.x && x <= hotspot.x + hotspot.width
      && y >= hotspot.y && y <= hotspot.y + hotspot.height) {
      return hotspot;
    }
  }
  return null;
}

// Walk over to a hotspot and answer it on arrival — walking and
// using in a single click.
function useHotspot(game, hotspot) {
  const run = () => {
    let result;
    if (hotspot.id === 'darman') result = useDarman(game.puzzle);
    else if (hotspot.id === 'crate') result = useCrate(game.puzzle);
    else result = useLantern(game.puzzle, game.inventory.selected);
    if (result.gotItem) addItem(game.inventory, result.gotItem);
    clearSelection(game.inventory);
    showDialogue(game.dialogue, result.speaker, result.line);
    playSound(game.audio, result.sound ?? 'talk');
    if (result.ending) {
      game.endingTitle = ENDING_TITLE;
      game.endingLine = ENDING_LINE;
      game.endingShownAt = performance.now();
    }
  };
  walkTo(game.mira, hotspot.standX, run);
}

function update(dt) {
  updateMira(game.mira, dt);
  updatePuzzle(game.puzzle, dt);
  // The ferry's horn sounds once, as it turns toward the light.
  if (game.puzzle.lit && game.puzzle.ferry > 0.05 && !game.hornPlayed) {
    game.hornPlayed = true;
    playSound(game.audio, 'horn');
  }
}

function draw(time) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawScene(ctx, game.puzzle);
  drawMira(ctx, game.mira);

  // Hotspot markers: the hovered one while playing, all three in a
  // screenshot shot so each reads as usable.
  if (game.shotMode) {
    for (const hotspot of Object.values(HOTSPOTS)) {
      drawHotspotMarker(ctx, hotspot, time);
    }
  } else if (game.hovered) {
    drawHotspotMarker(ctx, game.hovered, time);
  }

  drawDialogue(ctx, game.dialogue);
  drawInventory(ctx, game.inventory, time);
  drawEndingBanner(ctx);
}

function drawEndingBanner(ctx) {
  if (!game.endingTitle || !game.endingShownAt) return;
  // The banner fades in over the first second, then stays.
  const age = Math.min(1, (performance.now() - game.endingShownAt) / 1000);
  ctx.save();
  ctx.globalAlpha = age;
  ctx.fillStyle = 'rgba(18, 14, 28, 0.88)';
  roundRect(ctx, 290, 250, 700, 150, 16);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 3;
  roundRect(ctx, 290, 250, 700, 150, 16);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(game.endingTitle, 640, 300);
  ctx.fillStyle = '#fdf6e3';
  ctx.font = '20px Georgia, serif';
  ctx.fillText(game.endingLine, 640, 348);
  ctx.restore();
}

// The frame loop: fixed update step, draw every frame.
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw(now);
  requestAnimationFrame(frame);
}

// A screenshot shot sets the state before the first frame, and
// hides the page chrome so the shot is the game alone.
const shot = shotFromUrl();
if (shot) {
  document.body.classList.add('shot');
  applyShot(game, shot);
}

bindInput(canvas, game);
document.getElementById('title').textContent = 'Mira and the Tide Lantern';
// A handle for automated play-testing (and nothing else): the
// console can read the game's state through window.__miraGame.
window.__miraGame = game;
requestAnimationFrame(frame);
