import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Wall implements BaseEntity {
  id: string;
  type: EntityType = 'WALL';
  pos: Vector2;
  size: Vector2;

  constructor(id: string, x: number, y: number, w: number, h: number) {
    this.id = id;
    this.pos = { x, y };
    this.size = { x: w, y: h };
  }

  public update(_dt: number) {}

  public draw(renderer: IRenderer) {
    // Walls are dark with subtle glowing borders
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      '#1a1b2e', 
      'rgba(45, 46, 74, 0.4)'
    );
  }
}
