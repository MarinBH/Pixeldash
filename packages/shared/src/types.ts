/** Shared type definitions used by both client and server. */

export interface Vec2 {
  x: number;
  y: number;
}

/** Item types — see PRD §6 for full descriptions. */
export enum ItemType {
  SpeedBoost = 0,
  Shield = 1,
  Shockwave = 2,
  IcePatch = 3,
  HomingBolt = 4,
  ReverseControls = 5,
  GhostMode = 6,
}

/** Match lifecycle states. */
export enum MatchPhase {
  Waiting = 'waiting',
  Countdown = 'countdown',
  Racing = 'racing',
  Finished = 'finished',
}

/** Player state synchronized over network. */
export interface PlayerState {
  id: string;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  lap: number;
  checkpoint: number;
  item: ItemType | null;
  alive: boolean;
  finishTime: number | null;
}

/** A single track segment produced by the generator. */
export interface TrackSegment {
  type: string;
  tiles: number[][];
  width: number;
  height: number;
}

/** Complete track data produced from a seed. */
export interface TrackData {
  seed: number;
  segments: TrackSegment[];
  checkpoints: Vec2[];
  itemBoxes: Vec2[];
  startPosition: Vec2;
  warpPortal: Vec2;
  totalWidth: number;
  totalHeight: number;
}
