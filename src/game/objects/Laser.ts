import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Laser implements BaseEntity {
  id: string;
  type: EntityType = 'LASER';
  pos: Vector2; // Start position
  size: Vector2; // Actually serves as the end position relative to start or total bounds
  endPos: Vector2; // Calculate based on collision
  dir: 'H' | 'V';

  constructor(id: string, x: number, y: number, dir: 'H' | 'V') {
    this.id = id;
    this.pos = { x, y };
    this.dir = dir;
    this.size = dir === 'H' ? { x: 1000, y: 4 } : { x: 4, y: 1000 }; // Default max length
    this.endPos = { ...this.pos }; // Updated by engine
  }

  public draw(renderer: IRenderer) {
    // #ff003c for laser
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.dir === 'H' ? Math.abs(this.endPos.x - this.pos.x) : this.size.x, 
      this.dir === 'V' ? Math.abs(this.endPos.y - this.pos.y) : this.size.y, 
      '#ff003c', 
      'rgba(255, 0, 60, 0.6)'
    );
  }
}
