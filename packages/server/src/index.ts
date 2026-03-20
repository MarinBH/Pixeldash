import { Server } from 'colyseus';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { createServer } from 'http';
import { RaceRoom } from './rooms/RaceRoom.js';

const port = Number(process.env.PORT) || 2567;

const server = new Server({
  transport: new WebSocketTransport({
    server: createServer(),
  }),
});

server.define('race', RaceRoom);

server.listen(port).then(() => {
  console.log(`PixelDash server listening on port ${port}`);
});
