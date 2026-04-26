import type { InputState } from './types';

export class InputManager {
  private state: InputState = { x: 0, y: 0, action: false };
  private keys: Record<string, boolean> = {};

  constructor() {
    this.initKeyboard();
  }

  private initKeyboard() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
      this.updateStateFromKeys();
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
      this.updateStateFromKeys();
    });
  }

  private updateStateFromKeys() {
    let x = 0;
    let y = 0;

    if (this.keys['w'] || this.keys['arrowup']) y -= 1;
    if (this.keys['s'] || this.keys['arrowdown']) y += 1;
    if (this.keys['a'] || this.keys['arrowleft']) x -= 1;
    if (this.keys['d'] || this.keys['arrowright']) x += 1;

    // Normalize for diagonal movement
    if (x !== 0 && y !== 0) {
      const length = Math.sqrt(x * x + y * y);
      x /= length;
      y /= length;
    }

    this.state.x = x;
    this.state.y = y;
    this.state.action = !!this.keys[' '];
  }

  // Called by React UI joystick
  public setJoystickInput(x: number, y: number) {
    // If keyboard is being used, ignore joystick, or override. Let's override.
    this.state.x = x;
    this.state.y = y;
  }

  public getState(): InputState {
    return { ...this.state };
  }
}

export const inputManager = new InputManager();
