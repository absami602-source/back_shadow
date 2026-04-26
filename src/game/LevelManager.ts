import { Player } from './entities/Player';
import { Clone } from './entities/Clone';
import { Wall } from './objects/Wall';
import { Switch } from './objects/Switch';
import { Door } from './objects/Door';
import { Laser } from './objects/Laser';
import { Trap } from './objects/Trap';
import { Goal } from './objects/Goal';
import { Coin } from './objects/Coin';
import { MovingWall } from './objects/MovingWall';
import type { BaseEntity, Vector2 } from './types';
import { Recorder } from './Recorder';

export interface LevelDefinition {
  id: number;
  playerStart: Vector2;
  walls: { x: number, y: number, w: number, h: number }[];
  movingWalls?: { x: number, y: number, w: number, h: number, tx: number, ty: number, speed?: number }[];
  switches: { id: string, x: number, y: number, targetId: string }[];
  doors: { id: string, x: number, y: number, w: number, h: number }[];
  lasers: { id: string, x: number, y: number, dir: 'H' | 'V' }[];
  traps: { id: string, x: number, y: number }[];
  coins?: { x: number, y: number }[];
  goal: { id: string, x: number, y: number };
}

export const DEMO_LEVELS: Record<number, LevelDefinition> = {
  1: {
    id: 1,
    playerStart: { x: 100, y: 100 },
    walls: [
      { x: 0, y: 0, w: 800, h: 40 },
      { x: 0, y: 560, w: 800, h: 40 },
      { x: 0, y: 0, w: 40, h: 600 },
      { x: 760, y: 0, w: 40, h: 600 },
      { x: 400, y: 40, w: 40, h: 400 },
    ],
    switches: [{ id: 'sw1', x: 200, y: 400, targetId: 'door1' }],
    doors: [{ id: 'door1', x: 400, y: 440, w: 40, h: 120 }],
    lasers: [],
    traps: [],
    coins: [{ x: 600, y: 100 }, { x: 600, y: 150 }],
    goal: { id: 'g1', x: 600, y: 300 }
  },
  2: {
    id: 2,
    playerStart: { x: 100, y: 100 },
    walls: [
      { x: 0, y: 0, w: 800, h: 40 },
      { x: 0, y: 560, w: 800, h: 40 },
      { x: 0, y: 0, w: 40, h: 600 },
      { x: 760, y: 0, w: 40, h: 600 },
      { x: 400, y: 0, w: 40, h: 300 },
      { x: 400, y: 400, w: 40, h: 200 },
    ],
    switches: [{ id: 'sw1', x: 100, y: 500, targetId: 'door1' }],
    doors: [{ id: 'door1', x: 400, y: 300, w: 40, h: 100 }],
    lasers: [{ id: 'L1', x: 40, y: 300, dir: 'H' }],
    traps: [{ id: 'T1', x: 200, y: 300 }, { id: 'T2', x: 240, y: 300 }],
    coins: [{ x: 300, y: 100 }, { x: 500, y: 500 }],
    goal: { id: 'g1', x: 600, y: 100 }
  },
  3: {
    id: 3,
    playerStart: { x: 100, y: 500 },
    walls: [
      { x: 0, y: 0, w: 800, h: 40 },
      { x: 0, y: 560, w: 800, h: 40 },
      { x: 0, y: 0, w: 40, h: 600 },
      { x: 760, y: 0, w: 40, h: 600 },
      { x: 200, y: 40, w: 40, h: 400 },
      { x: 400, y: 200, w: 40, h: 400 },
      { x: 600, y: 40, w: 40, h: 400 },
    ],
    switches: [
      { id: 'sw1', x: 100, y: 100, targetId: 'door1' },
      { id: 'sw2', x: 300, y: 500, targetId: 'door2' },
    ],
    doors: [
      { id: 'door1', x: 200, y: 440, w: 40, h: 120 },
      { id: 'door2', x: 400, y: 40, w: 40, h: 160 },
    ],
    lasers: [{ id: 'L1', x: 440, y: 300, dir: 'H' }],
    traps: [],
    coins: [{ x: 500, y: 100 }, { x: 700, y: 100 }],
    goal: { id: 'g1', x: 680, y: 500 }
  },
  4: {
    id: 4,
    playerStart: { x: 60, y: 300 },
    walls: [
      { x: 0, y: 0, w: 800, h: 40 },
      { x: 0, y: 560, w: 800, h: 40 },
      { x: 0, y: 0, w: 40, h: 600 },
      { x: 760, y: 0, w: 40, h: 600 },
    ],
    movingWalls: [
      { x: 200, y: 40, w: 40, h: 300, tx: 200, ty: 260, speed: 0.5 },
      { x: 400, y: 260, w: 40, h: 300, tx: 400, ty: 40, speed: 0.5 },
    ],
    switches: [],
    doors: [],
    lasers: [{ id: 'L1', x: 40, y: 100, dir: 'H' }, { id: 'L2', x: 40, y: 500, dir: 'H' }],
    traps: [],
    coins: [{ x: 300, y: 300 }, { x: 500, y: 300 }],
    goal: { id: 'g1', x: 700, y: 300 }
  },
  5: {
    id: 5,
    playerStart: { x: 100, y: 100 },
    walls: [
      { x: 0, y: 0, w: 800, h: 40 },
      { x: 0, y: 560, w: 800, h: 40 },
      { x: 0, y: 0, w: 40, h: 600 },
      { x: 760, y: 0, w: 40, h: 600 },
    ],
    movingWalls: [],
    switches: [{ id: 'sw1', x: 100, y: 500, targetId: 'door1' }],
    doors: [{ id: 'door1', x: 400, y: 40, w: 40, h: 520 }],
    lasers: [{ id: 'L1', x: 300, y: 40, dir: 'V' }, { id: 'L2', x: 500, y: 40, dir: 'V' }],
    traps: [{ id: 'T1', x: 400, y: 300 }],
    coins: [{ x: 600, y: 300 }],
    goal: { id: 'g1', x: 700, y: 500 }
  }
};

export class LevelManager {
  public entities: BaseEntity[] = [];
  public player!: Player;
  public clone!: Clone;
  public walls: BaseEntity[] = [];
  public switches: Switch[] = [];
  public doors: Door[] = [];
  public lasers: Laser[] = [];
  public traps: Trap[] = [];
  public coins: Coin[] = [];
  public goal!: Goal;

  private recorder: Recorder;

  constructor(recorder: Recorder) {
    this.recorder = recorder;
  }

  public loadLevel(levelId: number) {
    const def = DEMO_LEVELS[levelId] || DEMO_LEVELS[1];
    this.recorder.reset();
    
    this.player = new Player(def.playerStart, this.recorder);
    this.clone = new Clone(this.recorder);
    
    this.walls = [
      ...def.walls.map((w, i) => new Wall(`wall_${i}`, w.x, w.y, w.w, w.h)),
      ...(def.movingWalls || []).map((mw, i) => new MovingWall(`mwall_${i}`, mw.x, mw.y, mw.w, mw.h, mw.tx, mw.ty, mw.speed))
    ];
    
    this.switches = def.switches.map(s => new Switch(s.id, s.x, s.y, s.targetId));
    this.doors = def.doors.map(d => new Door(d.id, d.y, d.x, d.w, d.h)); // Fixed x/y error
    this.lasers = def.lasers.map(l => new Laser(l.id, l.x, l.y, l.dir));
    this.traps = def.traps.map(t => new Trap(t.id, t.x, t.y));
    this.coins = (def.coins || []).map((c, i) => new Coin(`coin_${i}`, c.x, c.y));
    this.goal = new Goal(def.goal.id, def.goal.x, def.goal.y);

    this.rebuildEntitiesList();
  }

  private rebuildEntitiesList() {
    this.entities = [
      this.goal,
      ...this.switches,
      ...this.traps,
      ...this.coins,
      ...this.doors,
      ...this.walls,
      ...this.lasers,
      this.clone,
      this.player
    ];
  }
}
