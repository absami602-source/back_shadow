import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class MovingWall implements BaseEntity {
  id: string;
  type: EntityType = 'WALL';
  pos: Vector2;
  size: Vector2;
  private startPos: Vector2;
  private endPos: Vector2;
  private speed: number;
  private progress: number = 0;
  private direction: number = 1;

  constructor(id: string, x: number, y: number, w: number, h: number, targetX: number, targetY: number, speed: number = 1) {
    this.id = id;
    this.pos = { x, y };
    this.startPos = { x, y };
    this.endPos = { x: targetX, y: targetY };
    this.size = { x: w, y: h };
    this.speed = speed;
  }

  public update(dt: number) {
    this.progress += dt * this.speed * this.direction;
    
    if (this.progress >= 1) {
      this.progress = 1;
      this.direction = -1;
    } else if (this.progress <= 0) {
      this.progress = 0;
      this.direction = 1;
    }

    this.pos.x = this.startPos.x + (this.endPos.x - this.startPos.x) * this.progress;
    this.pos.y = this.startPos.y + (this.endPos.y - this.startPos.y) * this.progress;
  }

  public draw(renderer: IRenderer) {
    // #1a1b2e for walls
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      '#1a1b2e', 
      'rgba(0, 243, 255, 0.2)'
    );
  }
}
