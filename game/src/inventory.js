// Mira and the Tide Lantern — inventory strip.
// A strip along the bottom of the screen holding the two objects:
// the brass key Mira carries from the start, and the oil can she
// finds in the crate. Click an object to pick it up, then click a
// hotspot to use it there.

import { VIEW, ITEMS } from './config.js';
import { roundRect } from './paint.js';

const SLOT = { size: 62, gap: 14 };

export function createInventory() {
  return {
    // The objects Mira carries, in the order she got them.
    items: [ITEMS.brassKey.id],
    // The object currently picked up, or null.
    selected: null,
  };
}

export function hasItem(inventory, itemId) {
  return inventory.items.includes(itemId);
}

export function addItem(inventory, itemId) {
  if (!hasItem(inventory, itemId)) inventory.items.push(itemId);
}

export function selectItem(inventory, itemId) {
  inventory.selected = inventory.selected === itemId ? null : itemId;
}

export function clearSelection(inventory) {
  inventory.selected = null;
}

// Slot rectangles, laid out from the left of the strip.
export function slotRects(inventory) {
  const y = VIEW.inventoryY + 8;
  // Slots start past the strip's label on the left.
  return inventory.items.map((id, i) => ({
    id,
    x: 170 + i * (SLOT.size + SLOT.gap),
    y,
    size: SLOT.size,
  }));
}

// Which inventory slot, if any, holds this point?
export function inventoryHit(inventory, x, y) {
  for (const slot of slotRects(inventory)) {
    if (x >= slot.x && x <= slot.x + slot.size && y >= slot.y && y <= slot.y + slot.size) {
      return slot.id;
    }
  }
  return null;
}

export function drawInventory(ctx, inventory, time) {
  // Strip background.
  ctx.fillStyle = 'rgba(16, 12, 24, 0.92)';
  ctx.fillRect(0, VIEW.inventoryY, VIEW.width, VIEW.height - VIEW.inventoryY);
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(0, VIEW.inventoryY, VIEW.width, 3);

  ctx.fillStyle = '#fdf6e3';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 24, VIEW.inventoryY + 38);

  for (const slot of slotRects(inventory)) {
    const isSelected = inventory.selected === slot.id;
    ctx.fillStyle = isSelected ? '#3d3358' : '#241f33';
    roundRect(ctx, slot.x, slot.y, slot.size, slot.size, 9);
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#ffd98a' : '#6a5a8a';
    ctx.lineWidth = isSelected ? 3 : 2;
    roundRect(ctx, slot.x, slot.y, slot.size, slot.size, 9);
    ctx.stroke();
    if (isSelected) {
      // A gentle pulse so the picked-up object is unmistakable.
      const pulse = 0.5 + 0.2 * Math.sin(time / 300);
      ctx.strokeStyle = `rgba(255, 217, 138, ${pulse})`;
      ctx.lineWidth = 2;
      roundRect(ctx, slot.x - 4, slot.y - 4, slot.size + 8, slot.size + 8, 12);
      ctx.stroke();
    }
    drawItemIcon(ctx, slot.id, slot.x + slot.size / 2, slot.y + slot.size / 2 - 4);
    const item = ITEMS[slot.id];
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, slot.x + slot.size / 2, slot.y + slot.size - 10);
  }

  // Hint line on the right of the strip.
  ctx.fillStyle = 'rgba(253, 246, 227, 0.75)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = inventory.selected
    ? `Holding the ${ITEMS[inventory.selected].name} \u2014 click a hotspot to use it`
    : 'Click an object to pick it up, then click where to use it';
  ctx.fillText(hint, VIEW.width - 24, VIEW.inventoryY + 38);
}

// Small painted icons for the two objects, drawn in code.
function drawItemIcon(ctx, itemId, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (itemId === ITEMS.brassKey.id) {
    // Brass key: round bow, shaft, two teeth.
    ctx.strokeStyle = '#e8b64a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-12, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 8);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 8);
    ctx.stroke();
  } else if (itemId === ITEMS.oilCan.id) {
    // Oil can: squat body, spout, handle.
    ctx.fillStyle = '#7a8a99';
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(10, -4);
    ctx.lineTo(14, 12);
    ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a6a79';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(10, -2);
    ctx.lineTo(22, -14);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-2, -10, 8, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#e8b64a';
    ctx.beginPath();
    ctx.arc(22, -14, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
