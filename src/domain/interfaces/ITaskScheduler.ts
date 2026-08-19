export type ScheduledTask = () => void;

export interface ITaskScheduler {
  schedule(task: ScheduledTask, delay?: number): void;
}