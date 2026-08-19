'use client';

import { useEventLoopMonitor } from '@/presentation/hooks/useEventLoopMonitor';

function getEventTypeLabel(type: string): string {
  switch (type) {
    case 'task':
      return 'Task';

    case 'microtask':
      return 'Microtask';

    case 'render':
      return 'Render';

    case 'synchronous':
      return 'Synchronous';

    default:
      return 'Unknown';
  }
}

export function EventLoopVisualizer() {
  const {
    events,
    isRunning,
    runDemo,
    clearEvents,
  } = useEventLoopMonitor();

  return (
    <section className="event-loop-panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Browser Event Loop</p>

          <h2>Tasks vs Microtasks</h2>

          <p className="section-description">
            Observe how the browser processes synchronous code,
            microtasks, tasks, and rendering opportunities.
          </p>
        </div>

        <div className="event-loop-actions">
          <button
            type="button"
            onClick={runDemo}
            disabled={isRunning}
            className="primary-button"
          >
            {isRunning ? 'Running...' : 'Run Event Loop Demo'}
          </button>

          <button
            type="button"
            onClick={clearEvents}
            className="secondary-button"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="event-loop-diagram">
        <div className="event-loop-stage">
          <span className="stage-number">1</span>
          <strong>JavaScript</strong>
          <span>Synchronous execution</span>
        </div>

        <div className="event-loop-arrow">→</div>

        <div className="event-loop-stage">
          <span className="stage-number">2</span>
          <strong>Microtasks</strong>
          <span>Promises / queueMicrotask</span>
        </div>

        <div className="event-loop-arrow">→</div>

        <div className="event-loop-stage">
          <span className="stage-number">3</span>
          <strong>Rendering</strong>
          <span>requestAnimationFrame</span>
        </div>

        <div className="event-loop-arrow">→</div>

        <div className="event-loop-stage">
          <span className="stage-number">4</span>
          <strong>Tasks</strong>
          <span>setTimeout / events</span>
        </div>
      </div>

      <div className="queue-grid">
        <div className="queue-card">
          <div className="queue-card-header">
            <h3>Task Queue</h3>
            <span>{events.filter((event) => event.type === 'task').length}</span>
          </div>

          <div className="queue-description">
            Callbacks scheduled by APIs such as setTimeout and user events.
          </div>
        </div>

        <div className="queue-card">
          <div className="queue-card-header">
            <h3>Microtask Queue</h3>
            <span>
              {
                events.filter(
                  (event) => event.type === 'microtask',
                ).length
              }
            </span>
          </div>

          <div className="queue-description">
            Promise callbacks and queueMicrotask callbacks are processed
            before the next task.
          </div>
        </div>
      </div>

      <div className="event-log">
        <div className="event-log-header">
          <div>
            <h3>Execution Timeline</h3>
            <p>
              Events are displayed in the order observed by the monitor.
            </p>
          </div>

          <span>{events.length} events</span>
        </div>

        {events.length === 0 ? (
          <div className="empty-state">
            Click <strong>Run Event Loop Demo</strong> to start the
            experiment.
          </div>
        ) : (
          <ol className="event-list">
            {events.map((event) => (
              <li
                key={event.id}
                className={`event-item event-${event.type}`}
              >
                <span className="event-index">
                  {event.id}
                </span>

                <div className="event-content">
                  <strong>
                    {getEventTypeLabel(event.type)}
                  </strong>

                  <span>{event.label}</span>
                </div>

                <time>
                  {event.timestamp.toFixed(2)} ms
                </time>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}