import { Schema, type, MapSchema } from '@colyseus/schema';

export class PlayerSchema extends Schema {
  @type('number') x: number = 0;
  @type('number') y: number = 0;
  @type('number') velocityX: number = 0;
  @type('number') velocityY: number = 0;
  @type('uint8') lap: number = 0;
  @type('uint8') checkpoint: number = 0;
  @type('int8') item: number = -1;
  @type('boolean') alive: boolean = true;
  @type('number') finishTime: number = -1;
}

export class RaceState extends Schema {
  @type({ map: PlayerSchema }) players = new MapSchema<PlayerSchema>();
  @type('string') phase: string = 'waiting';
  @type('number') seed: number = 0;
  @type('number') raceStartTime: number = 0;
}
