import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Door implements BaseEntity {
  id: string;
  type: EntityType = 'DOOR';
  pos: Vector2;
  size: Vector2;
  isOpen: boolean = false;

  constructor(id: string, x: number, y: number, w: number, h: number) {
    this.id = id;
    this.pos = { x, y };
    this.size = { x: w, y: h };
  }

  public draw(renderer: IRenderer) {
    if (this.isOpen) return; // Don't draw if open, or draw it faintly on the ground
    
    // #ffaa00 for door
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      '#ffaa00', 
      'rgba(255, 170, 0, 0.6)'
    );
  }
}
