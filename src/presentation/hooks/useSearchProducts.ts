'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  EventLoopEvent,
  EventLoopMonitorService,
} from '@/application/services/EventLoopMonitorService';
import { MicrotaskQueueSimulator } from '@/infrastructure/scheduler/MicrotaskQueueSimulator';
import { TaskQueueSimulator } from '@/infrastructure/scheduler/TaskQueueSimulator';

export interface EventLoopDemoState {
  events: EventLoopEvent[];
  isRunning: boolean;
}

const MAX_EVENTS = 30;

export function useEventLoopMonitor() {
  const [events, setEvents] = useState<EventLoopEvent[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const monitor = useMemo(() => {
    const taskScheduler = new TaskQueueSimulator();
    const microtaskScheduler = new MicrotaskQueueSimulator();

    return new EventLoopMonitorService(
      taskScheduler,
      microtaskScheduler,
    );
  }, []);

  useEffect(() => {
    return monitor.subscribe((event) => {
      setEvents((currentEvents) => {
        const nextEvents = [...currentEvents, event];

        return nextEvents.slice(-MAX_EVENTS);
      });
    });
  }, [monitor]);

  const runDemo = useCallback(() => {
    if (isRunning) {
      return;
    }

    setEvents([]);
    setIsRunning(true);

    monitor.recordSynchronousEvent('User interaction');

    monitor.scheduleTask('Search input task');

    monitor.scheduleMicrotask(
      'Promise resolution',
      () => {
        monitor.scheduleMicrotask(
          'Process search results',
          () => {
            monitor.recordRender('Render search results');
          },
        );
      },
    );

    monitor.scheduleTask('Debounce callback');

    monitor.scheduleMicrotask(
      'Update application state',
      () => {
        monitor.recordRender('Render updated state');
      },
    );

    window.setTimeout(() => {
      setIsRunning(false);
    }, 100);
  }, [isRunning, monitor]);

  const clearEvents = useCallback(() => {
    setEvents([]);
    setIsRunning(false);
  }, []);

  return {
    events,
    isRunning,
    runDemo,
    clearEvents,
  };
}