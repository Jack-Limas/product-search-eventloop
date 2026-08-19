import { ITaskScheduler, EventLoopLogEntry } from "../../domain/interfaces/ITaskScheduler";

export class TaskQueueSimulator implements ITaskScheduler {
  private log: EventLoopLogEntry[] = [];

  schedule(label: string, callback: () => void, delayMs = 0): void {
    setTimeout(() => {
      this.log.push({
        id: crypto.randomUUID(),
        type: "task",
        label,
        timestamp: performance.now(),
      });
      callback();
    }, delayMs);
  }

  getLog(): EventLoopLogEntry[] {
    return this.log;
  }

  clearLog(): void {
    this.log = [];
  }
}