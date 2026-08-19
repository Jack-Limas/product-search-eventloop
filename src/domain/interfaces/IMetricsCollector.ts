import { INPMetrics } from '@/domain/value-objects/INPMetrics';

export interface IMetricsCollector {
  start(): void;
  stop(): void;
  getMetrics(): INPMetrics | null;
}