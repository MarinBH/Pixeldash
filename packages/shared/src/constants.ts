// All physics parameters — import these instead of hardcoding magic numbers.
// Values from PRD §3.2.

export const PHYSICS = {
  /** Pixels per second */
  GRAVITY: 980,

  /** Player movement */
  RUN_SPEED: 200,
  SPRINT_SPEED: 280,
  JUMP_VELOCITY: -340,
  WALL_JUMP_VELOCITY_X: 200,
  WALL_JUMP_VELOCITY_Y: -300,
  DASH_SPEED: 400,
  DASH_DURATION_MS: 150,
  SLIDE_SPEED: 260,
  WALL_SLIDE_SPEED: 60,

  /** Forgiveness windows (in frames at 60fps) */
  COYOTE_TIME_FRAMES: 6,
  JUMP_BUFFER_FRAMES: 6,

  /** Cooldowns */
  DASH_COOLDOWN_MS: 800,

  /** Respawn */
  RESPAWN_FREEZE_MS: 1500,
  INVINCIBILITY_FRAMES: 90,

  /** Player hitbox */
  PLAYER_WIDTH: 16,
  PLAYER_HEIGHT: 24,

  /** Tile size */
  TILE_SIZE: 16,
} as const;

export const GAME = {
  /** Display */
  WIDTH: 800,
  HEIGHT: 450,

  /** Race */
  LAP_COUNT: 3,
  COUNTDOWN_SECONDS: 3,

  /** Network */
  SERVER_TICK_RATE: 20,
  RECONNECT_WINDOW_MS: 15000,

  /** Touch */
  MIN_TOUCH_TARGET_PX: 48,
} as const;

export const ITEMS = {
  /** Number of item types */
  TOTAL_ITEMS: 7,

  /** Item box respawn time */
  RESPAWN_MS: 10000,
} as const;
