import { CONFIG } from './types';
import type { FrameData, Vector2 } from './types';

export class Recorder {
  private history: FrameData[] = [];
  private recordingStartTime: number = 0;
  private isRecording: boolean = false;

  public start() {
    this.history = [];
    this.recordingStartTime = performance.now();
    this.isRecording = true;
  }

  public stop() {
    this.isRecording = false;
  }

  public reset() {
    this.history = [];
    this.isRecording = false;
    this.recordingStartTime = 0;
  }

  public recordFrame(pos: Vector2, input: Vector2) {
    if (!this.isRecording) return;
    
    this.history.push({
      time: performance.now() - this.recordingStartTime,
      pos: { ...pos },
      input: { ...input }
    });
  }

  public getFrameForClone(currentTimeMs: number): FrameData | null {
    // Current time relative to start, minus the delay
    const targetTime = (currentTimeMs - this.recordingStartTime) - CONFIG.cloneDelayMs;
    
    if (targetTime < 0 || this.history.length === 0) return null;

    // Binary search or linear search for the closest frame.
    // For simplicity and since history is appended linearly, we can search from the back or keep an index.
    // Given the array size might get large, let's do a simple binary search.
    let low = 0;
    let high = this.history.length - 1;
    let closest = this.history[0];

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const frame = this.history[mid];
      
      if (frame.time === targetTime) {
        return frame;
      } else if (frame.time < targetTime) {
        closest = frame;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    return closest;
  }

  public getHistoryLength() {
    return this.history.length;
  }
}
