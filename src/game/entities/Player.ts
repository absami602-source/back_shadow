import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';
import type { Recorder } from '../Recorder';
import { inputManager } from '../InputManager';

export class Player implements BaseEntity {
  id: string = 'player';
  type: EntityType = 'PLAYER';
  pos: Vector2;
  size: Vector2 = { x: 20, y: 20 }; // Radius is 10 if round
  velocity: Vector2 = { x: 0, y: 0 };
  speed: number = 200; // pixels per second

  private recorder: Recorder;

  constructor(startPos: Vector2, recorder: Recorder) {
    this.pos = { ...startPos };
    this.recorder = recorder;
  }

  public update(dt: number) {
    const input = inputManager.getState();
    
    // Apply movement
    this.velocity.x = input.x * this.speed;
    this.velocity.y = input.y * this.speed;

    // Simple Euler integration
    const newPos = {
      x: this.pos.x + this.velocity.x * dt,
      y: this.pos.y + this.velocity.y * dt
    };

    // We will handle collision in the Engine before applying newPos, but for now we just apply it
    // Or we let Engine call move(dx, dy) and handle collisions there.
    // For simplicity, let's just update pos here, and the engine will clamp it against walls in a separate pass.
    // Actually, better to expose velocity or intent, and let engine do physics.
    this.pos = newPos;

    // Record frame
    this.recorder.recordFrame(this.pos, { x: input.x, y: input.y });
  }

  public draw(renderer: IRenderer) {
    // #00f3ff is player color
    renderer.drawRect(
      this.pos.x - this.size.x / 2, 
      this.pos.y - this.size.y / 2, 
      this.size.x, 
      this.size.y, 
      '#00f3ff', 
      'rgba(0, 243, 255, 0.6)', 
      true
    );
  }
}
