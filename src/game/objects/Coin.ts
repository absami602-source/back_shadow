import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Coin implements BaseEntity {
  id: string;
  type: EntityType = 'COIN';
  pos: Vector2;
  size: Vector2 = { x: 16, y: 16 };
  active: boolean = true;
  private floatOffset: number = Math.random() * Math.PI * 2;

  constructor(id: string, x: number, y: number) {
    this.id = id;
    this.pos = { x, y };
  }

  public update(dt: number) {
    this.floatOffset += dt * 3;
  }

  public draw(renderer: IRenderer) {
    if (!this.active) return;
    
    // Floating effect
    const yOffset = Math.sin(this.floatOffset) * 5;
    
    // #ffaa00 for gold/coin
    renderer.drawRect(
      this.pos.x - this.size.x / 2, 
      this.pos.y - this.size.y / 2 + yOffset, 
      this.size.x, 
      this.size.y, 
      '#ffaa00', 
      'rgba(255, 170, 0, 0.6)', 
      true
    );
  }
}
