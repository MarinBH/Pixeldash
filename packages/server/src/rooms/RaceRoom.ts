import { Room, Client } from 'colyseus';
import { RaceState } from './RaceState.js';

export class RaceRoom extends Room {
  maxClients = 2;

  onCreate(): void {
    this.setState(new RaceState());
    console.log('RaceRoom created');
  }

  onJoin(client: Client): void {
    console.log(`Player joined: ${client.sessionId}`);
  }

  onLeave(client: Client): void {
    console.log(`Player left: ${client.sessionId}`);
  }

  onDispose(): void {
    console.log('RaceRoom disposed');
  }
}
