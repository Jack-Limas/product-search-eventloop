import { EventLoopLogEntry } from "../../domain/interfaces/ITaskScheduler";

interface EventLoopVisualizerProps {
  log: EventLoopLogEntry[];
}

export function EventLoopVisualizer({ log }: EventLoopVisualizerProps) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: "8px" }}>
      <h3>Event Loop Execution Order</h3>
      {log.length === 0 ? (
        <p style={{ color: "#888" }}>Type in the search bar to see tasks and microtasks execute.</p>
      ) : (
        <ol>
          {log.map((entry) => (
            <li
              key={entry.id}
              style={{
                color: entry.type === "microtask" ? "#0070f3" : "#e00",
                fontFamily: "monospace",
              }}
            >
              [{entry.type.toUpperCase()}] {entry.label} — {entry.timestamp.toFixed(2)}ms
            </li>
          ))}
        </ol>
      )}
      <p style={{ fontSize: "0.8rem", color: "#888" }}>
        Microtasks (blue) always execute before the next task (red), even if scheduled after it.
      </p>
    </div>
  );
}