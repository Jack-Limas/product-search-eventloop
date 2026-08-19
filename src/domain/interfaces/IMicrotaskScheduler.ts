export type ScheduledMicrotask = () => void;

export interface IMicrotaskScheduler {
  schedule(task: ScheduledMicrotask): void;
}