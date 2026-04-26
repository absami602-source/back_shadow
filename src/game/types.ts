export interface Vector2 {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GameConfig {
  fps: number;
  gridSize: number; // For snapping/maze generation (e.g., 40px)
  cloneDelayMs: number; // e.g., 3000ms
}

export const CONFIG: GameConfig = {
  fps: 60,
  gridSize: 40,
  cloneDelayMs: 3000,
};

export type EntityType = 'PLAYER' | 'CLONE' | 'WALL' | 'SWITCH' | 'DOOR' | 'LASER' | 'TRAP' | 'COIN' | 'GOAL';

export interface IRenderer {
  drawRect(x: number, y: number, w: number, h: number, color: string, glowColor: string, isRound?: boolean): void;
}

export interface BaseEntity {
  id: string;
  type: EntityType;
  pos: Vector2;
  size: Vector2;
  update?: (dt: number) => void;
  draw?: (renderer: IRenderer) => void;
}

export interface FrameData {
  time: number;
  pos: Vector2;
  input: Vector2;
}

export type InputState = {
  x: number;
  y: number;
  action: boolean; // Just in case we need an action button
};
