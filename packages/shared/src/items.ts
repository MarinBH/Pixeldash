import { ItemType } from './types.js';

/** Item definition with metadata. See PRD §6 for full descriptions. */
export interface ItemDefinition {
  type: ItemType;
  name: string;
  description: string;
  durationMs: number;
  /** Base probability weight (before rubber-banding adjustment). */
  baseWeight: number;
}

export const ITEM_DEFINITIONS: Record<ItemType, ItemDefinition> = {
  [ItemType.SpeedBoost]: {
    type: ItemType.SpeedBoost,
    name: 'Speed Boost',
    description: 'Increases movement speed for a short duration',
    durationMs: 3000,
    baseWeight: 20,
  },
  [ItemType.Shield]: {
    type: ItemType.Shield,
    name: 'Shield',
    description: 'Blocks one incoming offensive item',
    durationMs: 8000,
    baseWeight: 15,
  },
  [ItemType.Shockwave]: {
    type: ItemType.Shockwave,
    name: 'Shockwave',
    description: 'Stuns opponent briefly if within range',
    durationMs: 0,
    baseWeight: 12,
  },
  [ItemType.IcePatch]: {
    type: ItemType.IcePatch,
    name: 'Ice Patch',
    description: 'Drops a slippery patch that reduces opponent traction',
    durationMs: 5000,
    baseWeight: 15,
  },
  [ItemType.HomingBolt]: {
    type: ItemType.HomingBolt,
    name: 'Homing Bolt',
    description: 'Projectile that tracks opponent. Dodgeable with dash i-frames',
    durationMs: 0,
    baseWeight: 10,
  },
  [ItemType.ReverseControls]: {
    type: ItemType.ReverseControls,
    name: 'Reverse Controls',
    description: 'Flips opponent left/right controls briefly',
    durationMs: 3000,
    baseWeight: 8,
  },
  [ItemType.GhostMode]: {
    type: ItemType.GhostMode,
    name: 'Ghost Mode',
    description: 'Phase through hazards and enemies for a short duration',
    durationMs: 4000,
    baseWeight: 10,
  },
};

/**
 * Adjust item probability weights based on position difference (rubber-banding).
 * Players behind get more powerful items. See PRD §6.4.
 */
export function getAdjustedWeights(
  _positionDelta: number,
): Record<ItemType, number> {
  // TODO: Implement rubber-banding logic per PRD §6.4
  const weights: Record<ItemType, number> = {} as Record<ItemType, number>;
  for (const item of Object.values(ITEM_DEFINITIONS)) {
    weights[item.type] = item.baseWeight;
  }
  return weights;
}
