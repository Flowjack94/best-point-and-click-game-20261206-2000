// Mira and the Tide Lantern — dialogue.
// One box, always readable: the speaker's name on top, their line
// below, wrapped to fit. A line stays until the player clicks again,
// so it is always there in a screenshot.

import { VIEW } from './config.js';
import { roundRect } from './paint.js';

// The box sits at the top of the screen so Mira and the pier stay
// fully visible while someone is talking — the cover screenshot
// needs the character, the scene and a dialogue line at once.
const BOX = { x: 90, y: 20, width: 1100, height: 140 };
const NAME_HEIGHT = 30;

export function createDialogue() {
  return {
    speaker: null,
    line: null,
    // Milliseconds left before the line fades on its own; null means
    // it stays until dismissed.
    ttl: null,
  };
}

export function showDialogue(dialogue, speaker, line, ttl = null) {
  dialogue.speaker = speaker;
  dialogue.line = line;
  dialogue.ttl = ttl;
}

export function hideDialogue(dialogue) {
  dialogue.speaker = null;
  dialogue.line = null;
  dialogue.ttl = null;
}

export function isDialogueOpen(dialogue) {
  return dialogue.line !== null;
}

export function updateDialogue(dialogue, dt) {
  if (dialogue.ttl === null) return;
  dialogue.ttl -= dt * 1000;
  if (dialogue.ttl <= 0) hideDialogue(dialogue);
}

// Is a point inside the dialogue box? Clicks there dismiss it.
export function dialogueHit(dialogue, x, y) {
  if (!isDialogueOpen(dialogue)) return false;
  return x >= BOX.x && x <= BOX.x + BOX.width && y >= BOX.y && y <= BOX.y + BOX.height;
}

export function drawDialogue(ctx, dialogue) {
  if (!isDialogueOpen(dialogue)) return;
  ctx.save();
  // Panel.
  ctx.fillStyle = 'rgba(18, 14, 28, 0.92)';
  roundRect(ctx, BOX.x, BOX.y, BOX.width, BOX.height, 14);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2;
  roundRect(ctx, BOX.x, BOX.y, BOX.width, BOX.height, 14);
  ctx.stroke();
  // Speaker name tab.
  ctx.fillStyle = '#f2c14e';
  roundRect(ctx, BOX.x + 18, BOX.y - 14, 190, NAME_HEIGHT, 8);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(dialogue.speaker, BOX.x + 113, BOX.y + 2);
  // The line itself, wrapped.
  ctx.fillStyle = '#fdf6e3';
  ctx.font = '21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lines = wrapText(ctx, dialogue.line, BOX.width - 56);
  lines.forEach((line, i) => {
    ctx.fillText(line, BOX.x + 28, BOX.y + 30 + i * 30);
  });
  // "Click to continue" hint.
  ctx.fillStyle = 'rgba(253, 246, 227, 0.6)';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue \u25B8', BOX.x + BOX.width - 18, BOX.y + BOX.height - 24);
  ctx.restore();
  void VIEW;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}
