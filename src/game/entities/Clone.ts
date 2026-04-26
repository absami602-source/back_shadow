import type { BaseEntity, EntityType, Vector2, IRenderer } from '../types';
import type { Recorder } from '../Recorder';

export class Clone implements BaseEntity {
  id: string = 'clone';
  type: EntityType = 'CLONE';
  pos: Vector2;
  size: Vector2 = { x: 20, y: 20 };
  active: boolean = false;
  
  private recorder: Recorder;

  constructor(recorder: Recorder) {
    this.recorder = recorder;
    this.pos = { x: -1000, y: -1000 }; // Hidden initially
  }

  public reset() {
    this.active = false;
    this.pos = { x: -1000, y: -1000 };
  }

  public update(currentTimeMs: number) {
    const frame = this.recorder.getFrameForClone(currentTimeMs);
    
    if (frame) {
      this.active = true;
      this.pos = { ...frame.pos };
    } else {
      this.active = false;
    }
  }

  public draw(renderer: IRenderer) {
    if (!this.active) return;
    
    // #b000ff is clone color
    renderer.drawRect(
      this.pos.x - this.size.x / 2, 
      this.pos.y - this.size.y / 2, 
      this.size.x, 
      this.size.y, 
      '#b000ff', 
      'rgba(176, 0, 255, 0.6)', 
      true
    );
  }
}
