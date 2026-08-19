import {
  ITaskScheduler,
  ScheduledTask,
} from '@/domain/interfaces/ITaskScheduler';

export class TaskQueueSimulator implements ITaskScheduler {
  public schedule(task: ScheduledTask, delay = 0): void {
    setTimeout(task, delay);
  }
}