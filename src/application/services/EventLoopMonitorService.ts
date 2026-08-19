import { ITaskScheduler, EventLoopLogEntry } from "../../domain/interfaces/ITaskScheduler";

export class EventLoopMonitorService {
  constructor(
    private readonly taskScheduler: ITaskScheduler,
    private readonly microtaskScheduler: ITaskScheduler
  ) {}

  scheduleTask(label: string, callback: () => void, delayMs = 0): void {
    this.taskScheduler.schedule(label, callback, delayMs);
  }

  scheduleMicrotask(label: string, callback: () => void): void {
    this.microtaskScheduler.schedule(label, callback);
  }

  getExecutionOrder(): EventLoopLogEntry[] {
    const merged = [
      ...this.taskScheduler.getLog(),
      ...this.microtaskScheduler.getLog(),
    ];
    return merged.sort((a, b) => a.timestamp - b.timestamp);
  }

  reset(): void {
    this.taskScheduler.clearLog();
    this.microtaskScheduler.clearLog();
  }
}