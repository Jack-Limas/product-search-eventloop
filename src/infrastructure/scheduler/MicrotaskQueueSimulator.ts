import { ITaskScheduler, EventLoopLogEntry } from "../../domain/interfaces/ITaskScheduler";

export class MicrotaskQueueSimulator implements ITaskScheduler {
  private log: EventLoopLogEntry[] = [];

  schedule(label: string, callback: () => void): void {
    Promise.resolve().then(() => {
      this.log.push({
        id: crypto.randomUUID(),
        type: "microtask",
        label,
        timestamp: performance.now(),
      });
      callback();
    });
  }

  getLog(): EventLoopLogEntry[] {
    return this.log;
  }

  clearLog(): void {
    this.log = [];
  }
}