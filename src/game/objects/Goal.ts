import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Goal implements BaseEntity {
  id: string;
  type: EntityType = 'DOOR'; // Use door or special type, let's use a new one conceptually, or just type 'GOAL'
  pos: Vector2;
  size: Vector2 = { x: 40, y: 40 };

  constructor(id: string, x: number, y: number) {
    this.id = id;
    this.pos = { x, y };
  }

  public draw(renderer: IRenderer) {
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      '#ffffff', 
      'rgba(255, 255, 255, 0.8)',
      true
    );
  }
}
