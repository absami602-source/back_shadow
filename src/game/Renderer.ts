import { CONFIG, type IRenderer } from './types';

export class Renderer implements IRenderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private width: number;
  private height: number;
  private camera: { x: number, y: number } = { x: 0, y: 0 };

  private dpr: number = 1;
  private shakeAmount: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false }) as CanvasRenderingContext2D;
    this.width = canvas.width;
    this.height = canvas.height;
    
    window.addEventListener('resize', this.handleResize);
    this.handleResize(); // Initial size setup
  }

  public dispose() {
    window.removeEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * this.dpr;
    this.canvas.height = window.innerHeight * this.dpr;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    
    this.ctx.scale(this.dpr, this.dpr);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  };

  public shake(amount: number) {
    this.shakeAmount = amount;
  }

  public setCamera(x: number, y: number) {
    // Center camera on the player
    this.camera.x = x - this.width / 2;
    this.camera.y = y - this.height / 2;
  }

  public clear() {
    // Fill background
    this.ctx.fillStyle = '#050508'; // Dark bg
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Draw Grid
    this.ctx.save();
    this.ctx.strokeStyle = 'rgba(26, 27, 46, 0.5)';
    this.ctx.lineWidth = 1;
    
    const startX = -(this.camera.x % CONFIG.gridSize);
    const startY = -(this.camera.y % CONFIG.gridSize);
    
    this.ctx.beginPath();
    for (let x = startX; x < this.width; x += CONFIG.gridSize) {
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.height);
    }
    for (let y = startY; y < this.height; y += CONFIG.gridSize) {
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
    }
    this.ctx.stroke();
    this.ctx.restore();
  }

  public beginFrame() {
    this.ctx.save();
    
    // Apply screen shake
    if (this.shakeAmount > 0) {
      const sx = (Math.random() - 0.5) * this.shakeAmount;
      const sy = (Math.random() - 0.5) * this.shakeAmount;
      this.ctx.translate(sx, sy);
      this.shakeAmount *= 0.9; // Decay
      if (this.shakeAmount < 0.1) this.shakeAmount = 0;
    }

    this.ctx.translate(-this.camera.x, -this.camera.y);
  }

  public endFrame() {
    this.ctx.restore();
  }

  // Draw helpers for entities
  public drawRect(x: number, y: number, w: number, h: number, color: string, glowColor: string, isRound = false) {
    this.ctx.save();
    this.ctx.shadowBlur = 15;
    this.ctx.shadowColor = glowColor;
    this.ctx.fillStyle = color;
    
    if (isRound) {
      this.ctx.beginPath();
      this.ctx.arc(x + w/2, y + h/2, w/2, 0, Math.PI * 2);
      this.ctx.fill();
    } else {
      this.ctx.fillRect(x, y, w, h);
    }
    
    // Core highlight for extra pop
    this.ctx.shadowBlur = 0;
    this.ctx.fillStyle = '#ffffff';
    if (isRound) {
      this.ctx.beginPath();
      this.ctx.arc(x + w/2, y + h/2, w/4, 0, Math.PI * 2);
      this.ctx.fill();
    } else {
      this.ctx.fillRect(x + w*0.25, y + h*0.25, w*0.5, h*0.5);
    }
    
    this.ctx.restore();
  }
}
