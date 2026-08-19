import {
  IMicrotaskScheduler,
  ScheduledMicrotask,
} from '@/domain/interfaces/IMicrotaskScheduler';

export class MicrotaskQueueSimulator
  implements IMicrotaskScheduler
{
  public schedule(task: ScheduledMicrotask): void {
    queueMicrotask(task);
  }
}