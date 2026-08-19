export type QueueType = "task" | "microtask";

export interface EventLoopLogEntry {
  id: string;
  type: QueueType;
  label: string;
  timestamp: number;
}

export interface ITaskScheduler {
  schedule(label: string, callback: () => void, delayMs?: number): void;
  getLog(): EventLoopLogEntry[];
  clearLog(): void;
}