import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Trap implements BaseEntity {
  id: string;
  type: EntityType = 'TRAP';
  pos: Vector2;
  size: Vector2 = { x: 30, y: 30 };
  active: boolean = true;

  constructor(id: string, x: number, y: number) {
    this.id = id;
    this.pos = { x, y };
  }

  public draw(renderer: IRenderer) {
    if (!this.active) return;
    
    // #ff003c for trap (spikes/danger)
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      '#ff003c', 
      'rgba(255, 0, 60, 0.4)'
    );
  }
}
