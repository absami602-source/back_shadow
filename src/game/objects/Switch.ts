import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';

export class Switch implements BaseEntity {
  id: string;
  type: EntityType = 'SWITCH';
  pos: Vector2;
  size: Vector2 = { x: 30, y: 30 };
  isPressed: boolean = false;
  targetId: string; // The door it opens

  constructor(id: string, x: number, y: number, targetId: string) {
    this.id = id;
    this.pos = { x, y };
    this.targetId = targetId;
  }

  public draw(renderer: IRenderer) {
    // #00ff66 for pressed, #005522 for unpressed
    const color = this.isPressed ? '#00ff66' : '#005522';
    const glow = this.isPressed ? 'rgba(0, 255, 102, 0.6)' : 'rgba(0, 85, 34, 0.2)';
    
    renderer.drawRect(
      this.pos.x, 
      this.pos.y, 
      this.size.x, 
      this.size.y, 
      color, 
      glow
    );
  }
}
