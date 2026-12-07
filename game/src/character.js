// Mira and the Tide Lantern — Mira, the walking character.
// Click-to-move: Mira walks toward her target across the pier deck,
// legs and scarf animated, and answers a hotspot the moment she
// arrives — walking and using happen in one click.

import { VIEW, WALK } from './config.js';

const WALK_SPEED = 260; // pixels per second

// Mira's whole walking state: where she is, where she is headed, and
// what to do when she gets there.
export function createMira() {
  return {
    x: 150,
    y: VIEW.groundY,
    targetX: 150,
    walking: false,
    stepPhase: 0,
    facing: 1, // 1 = right, -1 = left
    // A function to run on arrival, or null.
    onArrive: null,
  };
}

// Point Mira at a deck position; when she arrives, `onArrive` runs.
export function walkTo(mira, targetX, onArrive) {
  mira.targetX = Math.max(WALK.min, Math.min(WALK.max, targetX));
  mira.onArrive = onArrive ?? null;
  mira.walking = true;
}

export function updateMira(mira, dt) {
  if (!mira.walking) return;
  const dx = mira.targetX - mira.x;
  if (Math.abs(dx) < 4) {
    mira.x = mira.targetX;
    mira.walking = false;
    mira.stepPhase = 0;
    const arrive = mira.onArrive;
    mira.onArrive = null;
    if (arrive) arrive();
    return;
  }
  mira.facing = dx > 0 ? 1 : -1;
  mira.x += Math.sign(dx) * WALK_SPEED * dt;
  mira.stepPhase += dt * 11;
}

export function isMiraWalking(mira) {
  return mira.walking;
}

// Draw Mira at her current spot: teal coat, red scarf, dark hair in a
// bun, a satchel at her hip — a silhouette that reads at a glance.
export function drawMira(ctx, mira) {
  const x = mira.x;
  const y = mira.y;
  const bob = mira.walking ? Math.abs(Math.sin(mira.stepPhase)) * 3 : 0;
  const swing = mira.walking ? Math.sin(mira.stepPhase) * 9 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(mira.facing, 1);

  // Shadow on the deck.
  ctx.fillStyle = 'rgba(20, 10, 5, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs: two dark boots stepping in turns.
  ctx.strokeStyle = '#2c2333';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(-4 + swing, 0);
  ctx.moveTo(6, -34);
  ctx.lineTo(6 - swing, 0);
  ctx.stroke();

  // Teal coat.
  ctx.fillStyle = '#2f7d7a';
  ctx.beginPath();
  ctx.moveTo(-14, -78);
  ctx.quadraticCurveTo(-20, -40, -13, -30);
  ctx.lineTo(15, -30);
  ctx.quadraticCurveTo(20, -44, 15, -78);
  ctx.quadraticCurveTo(0, -86, -14, -78);
  ctx.closePath();
  ctx.fill();
  // Coat hem band.
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(-14, -38, 29, 5);

  // Satchel at her hip.
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(-22, -52, 12, 16);
  ctx.strokeStyle = '#5a3d22';
  ctx.lineWidth = 2;
  ctx.strokeRect(-22, -52, 12, 16);

  // Arms: one swinging with the walk, one holding the coat.
  ctx.strokeStyle = '#2f7d7a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-10, -72);
  ctx.lineTo(-16 - swing * 0.5, -48);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(11, -72);
  ctx.lineTo(16 + swing * 0.5, -50);
  ctx.stroke();

  // Head and hair bun.
  ctx.fillStyle = '#e8b48a';
  ctx.beginPath();
  ctx.arc(2, -94, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1f2e';
  ctx.beginPath();
  ctx.arc(0, -98, 13, Math.PI, Math.PI * 2);
  ctx.arc(10, -104, 6, 0, Math.PI * 2);
  ctx.fill();

  // Red scarf, fluttering behind her as she walks.
  const flutter = mira.walking ? Math.sin(mira.stepPhase * 0.7) * 4 : 1;
  ctx.fillStyle = '#c93b3b';
  ctx.beginPath();
  ctx.moveTo(-8, -86);
  ctx.quadraticCurveTo(-22 - flutter, -82, -30 - flutter, -74);
  ctx.lineTo(-26 - flutter, -68);
  ctx.quadraticCurveTo(-14, -76, -6, -80);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-9, -88, 20, 7);

  ctx.restore();
}
