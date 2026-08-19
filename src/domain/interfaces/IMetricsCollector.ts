import { INPMetrics } from "../value-objects/INPMetrics";

export interface IMetricsCollector {
  recordInteraction(metrics: INPMetrics): void;
  getAll(): INPMetrics[];
  getWorst(): INPMetrics | null;
  onReport(callback: (metric: INPMetrics) => void): void;
}