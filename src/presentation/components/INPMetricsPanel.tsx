import { INPMetrics } from "../../domain/value-objects/INPMetrics";

interface INPMetricsPanelProps {
  lastMetrics: INPMetrics | null;
  history: INPMetrics[];
}

export function INPMetricsPanel({ lastMetrics, history }: INPMetricsPanelProps) {
  const worst = history.reduce<INPMetrics | null>((acc, curr) => {
    if (!acc) return curr;
    return curr.getTotal() > acc.getTotal() ? curr : acc;
  }, null);

  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: "8px" }}>
      <h3>INP Metrics</h3>
      {lastMetrics ? (
        <table style={{ width: "100%", fontSize: "0.9rem" }}>
          <tbody>
            <tr>
              <td>Input Delay</td>
              <td>{lastMetrics.getInputDelay().toFixed(2)} ms</td>
            </tr>
            <tr>
              <td>Processing Duration</td>
              <td>{lastMetrics.getProcessingDuration().toFixed(2)} ms</td>
            </tr>
            <tr>
              <td>Presentation Delay</td>
              <td>{lastMetrics.getPresentationDelay().toFixed(2)} ms</td>
            </tr>
            <tr style={{ fontWeight: "bold" }}>
              <td>Total INP</td>
              <td style={{ color: lastMetrics.isWithinBudget() ? "green" : "red" }}>
                {lastMetrics.getTotal().toFixed(2)} ms{" "}
                {lastMetrics.isWithinBudget() ? "✅ Good" : "⚠️ Over 200ms budget"}
              </td>
            </tr>
          </tbody>
        </table>
      ) : (
        <p style={{ color: "#888" }}>No interactions recorded yet.</p>
      )}
      {worst && (
        <p style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>
          Worst interaction so far: <strong>{worst.getTotal().toFixed(2)} ms</strong>
        </p>
      )}
    </div>
  );
}