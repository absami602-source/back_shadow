import { Renderer } from './Renderer';
import { Recorder } from './Recorder';
import { LevelManager } from './LevelManager';
import { useGameStore } from '../store/useGameStore';
import type { Rect, Vector2, BaseEntity } from './types';

export class Engine {
  private renderer: Renderer;
  private recorder: Recorder;
  private levelManager: LevelManager;
  private animationFrameId: number = 0;
  private lastTime: number = 0;
  private isRunning: boolean = false;
  private levelStartTime: number = 0;
  
  // Callbacks for UI
  public onGameOver?: () => void;
  public onVictory?: (time: number) => void;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new Renderer(canvas);
    this.recorder = new Recorder();
    this.levelManager = new LevelManager(this.recorder);
  }

  public loadLevel(levelId: number) {
    this.levelManager.loadLevel(levelId);
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.levelStartTime = this.lastTime;
    this.recorder.start();
    this.loop(this.lastTime);
  }

  public stop() {
    this.isRunning = false;
    this.recorder.stop();
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  public dispose() {
    this.stop();
    this.renderer.dispose();
  }

  private loop = (time: number) => {
    if (!this.isRunning) return;
    
    // dt in seconds, capped at 0.1 to avoid spiral of death
    let dt = (time - this.lastTime) / 1000;
    if (dt > 0.1) dt = 0.1;
    this.lastTime = time;

    this.update(dt, time);
    this.draw();

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  private update(dt: number, currentTimeMs: number) {
    const { player, clone, walls, doors, switches, lasers, traps, goal, coins } = this.levelManager;

    // 1. Update entities
    clone.update(currentTimeMs);
    walls.forEach(w => w.update?.(dt));
    coins.forEach(c => c.update?.(dt));

    // 2. Move player
    const oldPlayerPos = { ...player.pos };
    player.update(dt);
    this.handleEntityWallCollisions(player, oldPlayerPos, walls, doors);

    // 3. Switch Logic
    switches.forEach(sw => sw.isPressed = false);
    const interactors: BaseEntity[] = [player];
    if (clone.active) interactors.push(clone);

    switches.forEach(sw => {
      interactors.forEach(ent => {
        if (this.checkCollision(
          { x: ent.pos.x - ent.size.x/2, y: ent.pos.y - ent.size.y/2, width: ent.size.x, height: ent.size.y },
          { x: sw.pos.x, y: sw.pos.y, width: sw.size.x, height: sw.size.y }
        )) {
          sw.isPressed = true;
        }
      });
    });

    // 4. Door Logic
    doors.forEach(door => {
      const linkedSwitches = switches.filter(s => s.targetId === door.id);
      if (linkedSwitches.length > 0) {
        door.isOpen = linkedSwitches.every(s => s.isPressed);
      }
    });

    // 5. Coin Collection
    coins.forEach(coin => {
      if (coin.active && this.checkCollision(
        { x: player.pos.x - player.size.x/2, y: player.pos.y - player.size.y/2, width: player.size.x, height: player.size.y },
        { x: coin.pos.x - coin.size.x/2, y: coin.pos.y - coin.size.y/2, width: coin.size.x, height: coin.size.y }
      )) {
        coin.active = false;
        useGameStore.getState().addCoins(1);
      }
    });

    // 6. Laser Logic
    lasers.forEach(laser => {
      let minLength = 1000;
      const blockers: Rect[] = [
        ...walls.map(w => ({ x: w.pos.x, y: w.pos.y, width: w.size.x, height: w.size.y })),
        ...doors.filter(d => !d.isOpen).map(d => ({ x: d.pos.x, y: d.pos.y, width: d.size.x, height: d.size.y }))
      ];
      if (clone.active) {
        blockers.push({ x: clone.pos.x - clone.size.x/2, y: clone.pos.y - clone.size.y/2, width: clone.size.x, height: clone.size.y });
      }

      blockers.forEach(b => {
        if (laser.dir === 'H') {
          if (laser.pos.y >= b.y && laser.pos.y <= b.y + b.height) {
            if (b.x >= laser.pos.x) {
              const dist = b.x - laser.pos.x;
              if (dist < minLength) minLength = dist;
            }
          }
        } else {
          if (laser.pos.x >= b.x && laser.pos.x <= b.x + b.width) {
            if (b.y >= laser.pos.y) {
              const dist = b.y - laser.pos.y;
              if (dist < minLength) minLength = dist;
            }
          }
        }
      });

      if (laser.dir === 'H') laser.endPos = { x: laser.pos.x + minLength, y: laser.pos.y };
      else laser.endPos = { x: laser.pos.x, y: laser.pos.y + minLength };
    });

    // 7. Death Checks
    let isDead = false;
    
    // Traps
    traps.forEach(trap => {
      if (this.checkCollision(
        { x: player.pos.x - player.size.x/2 + 4, y: player.pos.y - player.size.y/2 + 4, width: player.size.x - 8, height: player.size.y - 8 },
        { x: trap.pos.x, y: trap.pos.y, width: trap.size.x, height: trap.size.y }
      )) isDead = true;
    });

    // Lasers
    lasers.forEach(laser => {
      const laserRect = {
        x: laser.pos.x, y: laser.pos.y,
        width: laser.dir === 'H' ? laser.endPos.x - laser.pos.x : 4,
        height: laser.dir === 'V' ? laser.endPos.y - laser.pos.y : 4
      };
      if (this.checkCollision(
        { x: player.pos.x - player.size.x/2 + 4, y: player.pos.y - player.size.y/2 + 4, width: player.size.x - 8, height: player.size.y - 8 },
        laserRect
      )) isDead = true;
    });

    // Clone/Player Collision
    if (clone.active) {
      const dx = player.pos.x - clone.pos.x;
      const dy = player.pos.y - clone.pos.y;
      if (Math.sqrt(dx*dx + dy*dy) < player.size.x * 0.8) isDead = true;
    }

    if (isDead) {
      this.renderer.shake(15);
      if (navigator.vibrate) navigator.vibrate(100);
      this.stop();
      if (this.onGameOver) this.onGameOver();
      return;
    }

    // 8. Win Check
    if (this.checkCollision(
      { x: player.pos.x - player.size.x/2, y: player.pos.y - player.size.y/2, width: player.size.x, height: player.size.y },
      { x: goal.pos.x, y: goal.pos.y, width: goal.size.x, height: goal.size.y }
    )) {
      if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
      this.stop();
      const finalTime = Math.floor((performance.now() - this.levelStartTime) / 1000);
      if (this.onVictory) this.onVictory(finalTime);
    }
  }

  private handleEntityWallCollisions(entity: BaseEntity, oldPos: Vector2, walls: any[], doors: any[]) {
    const entRect = { x: entity.pos.x - entity.size.x/2, y: entity.pos.y - entity.size.y/2, width: entity.size.x, height: entity.size.y };
    
    const obstacles = [
      ...walls.map(w => ({ x: w.pos.x, y: w.pos.y, width: w.size.x, height: w.size.y })),
      ...doors.filter(d => !d.isOpen).map(d => ({ x: d.pos.x, y: d.pos.y, width: d.size.x, height: d.size.y }))
    ];

    for (const obs of obstacles) {
      if (this.checkCollision(entRect, obs)) {
        // Resolve collision by pushing back on the axis of least penetration
        const overlapX = Math.min(
          (entRect.x + entRect.width) - obs.x,
          (obs.x + obs.width) - entRect.x
        );
        const overlapY = Math.min(
          (entRect.y + entRect.height) - obs.y,
          (obs.y + obs.height) - entRect.y
        );

        if (overlapX < overlapY) {
          // Resolve X
          if (oldPos.x < obs.x) entity.pos.x -= overlapX;
          else entity.pos.x += overlapX;
        } else {
          // Resolve Y
          if (oldPos.y < obs.y) entity.pos.y -= overlapY;
          else entity.pos.y += overlapY;
        }
        
        // Update rect for next check
        entRect.x = entity.pos.x - entity.size.x/2;
        entRect.y = entity.pos.y - entity.size.y/2;
      }
    }
  }

  private checkCollision(r1: Rect, r2: Rect): boolean {
    return r1.x < r2.x + r2.width &&
           r1.x + r1.width > r2.x &&
           r1.y < r2.y + r2.height &&
           r1.y + r1.height > r2.y;
  }

  private draw() {
    this.renderer.clear();
    
    // Simple camera logic: center on player
    this.renderer.setCamera(this.levelManager.player.pos.x, this.levelManager.player.pos.y);
    
    this.renderer.beginFrame();
    
    // Draw all entities
    this.levelManager.entities.forEach(ent => {
      if (ent.draw) ent.draw(this.renderer);
    });

    this.renderer.endFrame();
  }
}
