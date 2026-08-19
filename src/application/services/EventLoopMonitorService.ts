import { IMicrotaskScheduler } from '@/domain/interfaces/IMicrotaskScheduler';
import { ITaskScheduler } from '@/domain/interfaces/ITaskScheduler';

export type EventLoopEventType =
  | 'task'
  | 'microtask'
  | 'render'
  | 'synchronous';

export interface EventLoopEvent {
  id: number;
  type: EventLoopEventType;
  label: string;
  timestamp: number;
}

export type EventLoopEventListener = (
  event: EventLoopEvent,
) => void;

export class EventLoopMonitorService {
  private readonly taskScheduler: ITaskScheduler;
  private readonly microtaskScheduler: IMicrotaskScheduler;

  private readonly listeners: Set<EventLoopEventListener> =
    new Set();

  private eventId = 0;

  constructor(
    taskScheduler: ITaskScheduler,
    microtaskScheduler: IMicrotaskScheduler,
  ) {
    this.taskScheduler = taskScheduler;
    this.microtaskScheduler = microtaskScheduler;
  }

  public subscribe(listener: EventLoopEventListener): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  public recordSynchronousEvent(label: string): void {
    this.emit({
      type: 'synchronous',
      label,
    });
  }

  public scheduleTask(label: string): void {
    this.emit({
      type: 'task',
      label: `${label} scheduled`,
    });

    this.taskScheduler.schedule(() => {
      this.emit({
        type: 'task',
        label: `${label} executed`,
      });
    });
  }

  public scheduleMicrotask(
    label: string,
    callback: () => void,
  ): void {
    this.microtaskScheduler.schedule(() => {
      this.emit({
        type: 'microtask',
        label,
      });

      callback();
    });
  }

  public recordRender(label = 'Browser render'): void {
    requestAnimationFrame(() => {
      this.emit({
        type: 'render',
        label,
      });
    });
  }

  private emit(
    event: Omit<EventLoopEvent, 'id' | 'timestamp'>,
  ): void {
    const eventWithMetadata: EventLoopEvent = {
      ...event,
      id: ++this.eventId,
      timestamp: performance.now(),
    };

    this.listeners.forEach((listener) => {
      listener(eventWithMetadata);
    });
  }
}