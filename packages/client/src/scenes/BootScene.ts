import Phaser from 'phaser';
import { GAME } from '@pixeldash/shared';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  create(): void {
    const centerX = GAME.WIDTH / 2;
    const centerY = GAME.HEIGHT / 2;

    this.add
      .text(centerX, centerY - 40, 'PIXELDASH', {
        fontSize: '48px',
        color: '#00ffff',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY + 20, 'Scaffold loaded — ready for Phase 1', {
        fontSize: '16px',
        color: '#666666',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);
  }
}
