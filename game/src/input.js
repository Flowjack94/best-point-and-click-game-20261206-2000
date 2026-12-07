// Mira and the Tide Lantern — input: clicks, hover and the cursor.
// One click does walking and using together: click a hotspot and
// Mira walks over and answers it at once. Hovering a hotspot turns
// the cursor into a pointer and shows what it is.

import { HOTSPOTS } from './config.js';
import { dialogueHit, isDialogueOpen } from './dialogue.js';
import { inventoryHit } from './inventory.js';

// Which hotspot, if any, holds this point?
export function hotspotAt(x, y) {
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

// Wire the canvas up. `game` is the object main.js builds, with the
// callbacks below; input only translates pointer events into calls.
export function bindInput(canvas, game) {
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    game.onHover(x, y);
  });
  canvas.addEventListener('mouseleave', () => game.onHover(-1, -1));
  canvas.addEventListener('click', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    game.onClick(x, y);
  });
  canvas.addEventListener('keydown', (event) => {
    // Esc puts down whatever Mira is holding.
    if (event.key === 'Escape') game.onEscape();
  });
  canvas.tabIndex = 0;
}

// The canvas is drawn at its own size, so client pixels map 1:1 to
// scene pixels; the scale factor still guards against CSS resizing.
function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

// Decide what a click means, in priority order: a dialogue box open
// (dismiss it), the inventory strip (pick up an object), a hotspot
// (walk over and use it), anywhere else (just walk there).
export function classifyClick(game, x, y) {
  if (isDialogueOpen(game.dialogue) && dialogueHit(game.dialogue, x, y)) {
    return { kind: 'dismiss-dialogue' };
  }
  const item = inventoryHit(game.inventory, x, y);
  if (item) return { kind: 'inventory', item };
  const hotspot = hotspotAt(x, y);
  if (hotspot) return { kind: 'hotspot', hotspot };
  return { kind: 'walk', x };
}

// The cursor says what answers back: a pointer over anything usable,
// a crosshair over open deck, plain elsewhere.
export function cursorFor(game, x, y) {
  if (isDialogueOpen(game.dialogue) && dialogueHit(game.dialogue, x, y)) return 'pointer';
  if (inventoryHit(game.inventory, x, y)) return 'pointer';
  if (hotspotAt(x, y)) return 'pointer';
  if (y > 540 && y < 724) return 'crosshair';
  return 'default';
}

export { dialogueHit };
