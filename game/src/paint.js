// Mira and the Tide Lantern — painted scene.
// Every pixel of the background is drawn here in code: the dusk sky,
// the sea, the stilt pier, the lantern post, the crate and Pak Darman.
// No image files, no network — just canvas gradients and shapes.

import { VIEW, HOTSPOTS } from './config.js';

// Draw the whole backdrop: sky, sun, sea, far shore, pier and props.
// `state` carries the puzzle progress (lantern lit, ferry arriving)
// so the scene itself answers what the player has done.
export function drawScene(ctx, state) {
  drawDuskSky(ctx, state);
  drawFarShore(ctx, state);
  drawSea(ctx, state);
  drawFerry(ctx, state);
  drawPier(ctx);
  drawCrate(ctx, state);
  drawLanternPost(ctx, state);
  drawFisherman(ctx, state);
}

function drawDuskSky(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, '#2c2350');
  sky.addColorStop(0.45, '#7a3d6e');
  sky.addColorStop(0.75, '#e2603f');
  sky.addColorStop(1, '#f7a54a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW.width, 430);

  // Low sun, half sunk behind the sea.
  const sunX = 990;
  const sunY = 415;
  const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 190);
  glow.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
  glow.addColorStop(0.4, 'rgba(255, 150, 80, 0.45)');
  glow.addColorStop(1, 'rgba(255, 150, 80, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 200, sunY - 200, 400, 400);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 46, 0, Math.PI * 2);
  ctx.fill();
  // The sea swallows the sun's lower half.
  ctx.fillStyle = '#1d2f55';
  ctx.fillRect(sunX - 60, 428, 120, 20);

  drawCloud(ctx, 180, 110, 190, 26, 'rgba(255, 170, 120, 0.55)');
  drawCloud(ctx, 620, 70, 240, 30, 'rgba(230, 130, 140, 0.5)');
  drawCloud(ctx, 1080, 150, 170, 22, 'rgba(255, 190, 130, 0.5)');
  drawCloud(ctx, 420, 190, 150, 18, 'rgba(255, 150, 110, 0.4)');

  // First stars pricking through the purple top of the sky.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  const stars = [[90, 40], [300, 26], [520, 52], [760, 30], [1180, 60], [150, 150], [880, 90]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  void state;
}

function drawCloud(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h, 0, 0, Math.PI * 2);
  ctx.ellipse(x - w * 0.28, y + 6, w * 0.3, h * 0.8, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.3, y + 5, w * 0.32, h * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFarShore(ctx, state) {
  // Dark hills across the bay, with a few house lights waking up.
  ctx.fillStyle = '#3a2b55';
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.quadraticCurveTo(220, 380, 430, 428);
  ctx.quadraticCurveTo(640, 392, 860, 428);
  ctx.quadraticCurveTo(1080, 402, 1280, 426);
  ctx.lineTo(1280, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 210, 120, 0.9)';
  const lights = [[150, 412], [300, 418], [560, 408], [740, 420], [1150, 414]];
  for (const [x, y] of lights) {
    ctx.fillRect(x, y, 4, 4);
  }
  void state;
}

function drawSea(ctx, state) {
  const sea = ctx.createLinearGradient(0, 430, 0, 640);
  sea.addColorStop(0, '#e08a4e');
  sea.addColorStop(0.25, '#5a4a7a');
  sea.addColorStop(1, '#1d2f55');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 430, VIEW.width, 210);

  // Sunlight path on the water.
  ctx.fillStyle = 'rgba(255, 190, 110, 0.35)';
  for (let i = 0; i < 7; i++) {
    const y = 448 + i * 24;
    const w = 60 + i * 34;
    ctx.fillRect(990 - w / 2, y, w, 5);
  }
  // Slow wave lines.
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 470 + i * 28;
    ctx.beginPath();
    ctx.moveTo(40 + (i % 2) * 60, y);
    ctx.bezierCurveTo(300, y - 8, 600, y + 8, 900, y);
    ctx.bezierCurveTo(1050, y - 6, 1180, y + 6, 1240, y);
    ctx.stroke();
  }
  void state;
}

function drawFerry(ctx, state) {
  // The night ferry only appears once the lantern is lit: it steers
  // in from the right as `state.ferry` grows from 0 to 1.
  if (!state.lit) return;
  const t = state.ferry ?? 0;
  const x = 1280 - t * 620;
  const y = 470;
  ctx.save();
  ctx.translate(x, y);
  // Hull.
  ctx.fillStyle = '#241f33';
  ctx.beginPath();
  ctx.moveTo(-90, 18);
  ctx.lineTo(90, 18);
  ctx.lineTo(72, 44);
  ctx.lineTo(-72, 44);
  ctx.closePath();
  ctx.fill();
  // Cabin with lit windows.
  ctx.fillStyle = '#3d3358';
  ctx.fillRect(-62, -14, 124, 32);
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 5; i++) ctx.fillRect(-52 + i * 24, -6, 12, 12);
  // Funnel and mast light.
  ctx.fillStyle = '#8a2f3c';
  ctx.fillRect(28, -38, 18, 26);
  ctx.fillStyle = '#ff5a4a';
  ctx.beginPath();
  ctx.arc(-70, -22, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPier(ctx) {
  // Stilt legs disappearing into the water.
  ctx.fillStyle = '#4a3220';
  for (const x of [120, 330, 620, 900, 1150]) {
    ctx.fillRect(x, 560, 26, 110);
    ctx.fillRect(x + 8, 560, 10, 110);
  }
  // The deck: warm planks in perspective.
  const deck = ctx.createLinearGradient(0, 560, 0, 724);
  deck.addColorStop(0, '#8a5a34');
  deck.addColorStop(1, '#6b4426');
  ctx.fillStyle = deck;
  ctx.fillRect(0, 560, VIEW.width, 164);
  ctx.strokeStyle = 'rgba(40, 22, 10, 0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 108;
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x - 46, 724);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(40, 22, 10, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 606);
  ctx.lineTo(VIEW.width, 606);
  ctx.moveTo(0, 664);
  ctx.lineTo(VIEW.width, 664);
  ctx.stroke();
  // Rope rail along the back edge.
  ctx.strokeStyle = '#c9a06a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 548);
  ctx.quadraticCurveTo(320, 566, 640, 550);
  ctx.quadraticCurveTo(960, 566, 1280, 548);
  ctx.stroke();
  // Rail posts.
  ctx.fillStyle = '#5a3d22';
  for (const x of [60, 320, 640, 960, 1220]) ctx.fillRect(x, 516, 12, 48);
}

function drawCrate(ctx, state) {
  const { x, y, width, height } = HOTSPOTS.crate;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#7a4f27';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#8f6236';
  ctx.fillRect(6, 6, width - 12, height - 12);
  ctx.strokeStyle = '#4a2f16';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, width, height);
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.stroke();
  // Rope cross.
  ctx.strokeStyle = '#c9a06a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(8, 8);
  ctx.lineTo(width - 8, height - 8);
  ctx.moveTo(width - 8, 8);
  ctx.lineTo(8, height - 8);
  ctx.stroke();
  if (state.hasOil) {
    // Open lid, leaning against the crate once the oil is taken.
    ctx.fillStyle = '#6b4426';
    ctx.save();
    ctx.translate(width + 6, height - 8);
    ctx.rotate(0.5);
    ctx.fillRect(0, 0, width - 20, 12);
    ctx.restore();
  }
  ctx.restore();
}

function drawLanternPost(ctx, state) {
  const { x, y } = HOTSPOTS.lantern;
  const postX = x + 52;
  // Iron post with a curved arm holding the lamp.
  ctx.strokeStyle = '#2e2a33';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(postX, y + 310);
  ctx.lineTo(postX, y + 60);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(postX, y + 60);
  ctx.quadraticCurveTo(postX + 34, y + 30, postX + 56, y + 52);
  ctx.stroke();
  // Rust patches until the lantern is oiled.
  if (!state.oiled) {
    ctx.fillStyle = 'rgba(150, 70, 30, 0.8)';
    ctx.beginPath();
    ctx.ellipse(postX, y + 150, 10, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(postX + 4, y + 230, 8, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lamp housing hanging from the arm.
  const lampX = postX + 56;
  const lampY = y + 52;
  ctx.fillStyle = '#1f1b26';
  ctx.beginPath();
  ctx.moveTo(lampX - 26, lampY);
  ctx.lineTo(lampX + 26, lampY);
  ctx.lineTo(lampX + 18, lampY + 52);
  ctx.lineTo(lampX - 18, lampY + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.moveTo(lampX - 22, lampY - 8);
  ctx.lineTo(lampX + 22, lampY - 8);
  ctx.lineTo(lampX + 14, lampY);
  ctx.lineTo(lampX - 14, lampY);
  ctx.closePath();
  ctx.fill();
  // Glass: dark until lit, then warm and glowing.
  if (state.lit) {
    const glow = ctx.createRadialGradient(lampX, lampY + 26, 4, lampX, lampY + 26, 150);
    glow.addColorStop(0, 'rgba(255, 214, 130, 0.85)');
    glow.addColorStop(0.5, 'rgba(255, 170, 80, 0.25)');
    glow.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lampX - 160, lampY - 130, 320, 320);
    ctx.fillStyle = '#ffe9a8';
  } else {
    ctx.fillStyle = '#3a3345';
  }
  ctx.beginPath();
  ctx.moveTo(lampX - 18, lampY + 6);
  ctx.lineTo(lampX + 18, lampY + 6);
  ctx.lineTo(lampX + 13, lampY + 46);
  ctx.lineTo(lampX - 13, lampY + 46);
  ctx.closePath();
  ctx.fill();
  // Flame flicker when lit.
  if (state.lit) {
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.ellipse(lampX, lampY + 30, 5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hatch: shut until unlocked, ajar after.
  ctx.strokeStyle = '#8a6a3c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lampX, lampY + 26, state.unlocked ? 24 : 20, -0.4, 0.9);
  ctx.stroke();
}

function drawFisherman(ctx, state) {
  // Pak Darman, the old fisherman, sitting on an upturned bucket with
  // his rod, watching the water — and watching Mira.
  const x = HOTSPOTS.darman.x;
  const y = HOTSPOTS.darman.y;
  ctx.save();
  ctx.translate(x, y);
  // Bucket seat.
  ctx.fillStyle = '#5a4632';
  ctx.beginPath();
  ctx.moveTo(-26, 40);
  ctx.lineTo(26, 40);
  ctx.lineTo(20, 78);
  ctx.lineTo(-20, 78);
  ctx.closePath();
  ctx.fill();
  // Body: loose fisherman's shirt and sarong.
  ctx.fillStyle = '#4a6a72';
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.quadraticCurveTo(-34, 34, -18, 44);
  ctx.lineTo(20, 44);
  ctx.quadraticCurveTo(34, 30, 28, -8);
  ctx.quadraticCurveTo(0, -22, -30, -6);
  ctx.closePath();
  ctx.fill();
  // Arms: one resting, one holding the rod.
  ctx.strokeStyle = '#c98a5e';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.quadraticCurveTo(-34, 20, -20, 34);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.quadraticCurveTo(44, -6, 58, -34);
  ctx.stroke();
  // Head with white beard and wide straw hat.
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.arc(0, -34, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-12, -24);
  ctx.quadraticCurveTo(0, -6, 12, -24);
  ctx.quadraticCurveTo(0, -14, -12, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9b96a';
  ctx.beginPath();
  ctx.ellipse(0, -46, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a44a';
  ctx.beginPath();
  ctx.arc(0, -50, 14, Math.PI, 0);
  ctx.fill();
  // Fishing rod leaning to the water.
  ctx.strokeStyle = '#6b4426';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(58, -34);
  ctx.lineTo(120, -110);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230, 230, 230, 0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(120, -110);
  ctx.quadraticCurveTo(140, -60, 128, -6);
  ctx.stroke();
  ctx.restore();
  void state;
}

// A soft pulsing ring + label over a hotspot, used for hover and for
// the screenshot shots so every hotspot reads as usable.
export function drawHotspotMarker(ctx, hotspot, time) {
  const pulse = 1 + 0.12 * Math.sin(time / 350);
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 230, 150, 0.95)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  if (hotspot.radius) {
    ctx.arc(hotspot.x, hotspot.y, hotspot.radius * pulse, 0, Math.PI * 2);
  } else {
    const pad = 8;
    ctx.strokeRect(
      hotspot.x - pad, hotspot.y - pad,
      hotspot.width + pad * 2, hotspot.height + pad * 2,
    );
  }
  ctx.stroke();
  ctx.restore();
  drawHotspotLabel(ctx, hotspot);
}

export function drawHotspotLabel(ctx, hotspot) {
  const cx = hotspot.radius ? hotspot.x : hotspot.x + hotspot.width / 2;
  const top = hotspot.radius ? hotspot.y - hotspot.radius - 30 : hotspot.y - 30;
  ctx.font = 'bold 17px Georgia, serif';
  const w = ctx.measureText(hotspot.label).width + 22;
  ctx.fillStyle = 'rgba(20, 16, 30, 0.82)';
  roundRect(ctx, cx - w / 2, top, w, 28, 7);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(hotspot.label, cx, top + 15);
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
