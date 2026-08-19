import { INPMetrics } from "../../domain/value-objects/INPMetrics";
import { IMetricsCollector } from "../../domain/interfaces/IMetricsCollector";

export interface InteractionTimings {
  interactionId: string;
  interactionType: string;
  eventTimestamp: number;
  processingStart: number;
  processingEnd: number;
  presentationEnd: number;
}

export class CalculateINPUseCase {
  constructor(private readonly metricsCollector: IMetricsCollector) {}

  execute(timings: InteractionTimings): INPMetrics {
    const inputDelay = timings.processingStart - timings.eventTimestamp;
    const processingDuration = timings.processingEnd - timings.processingStart;
    const presentationDelay = timings.presentationEnd - timings.processingEnd;

    const metrics = new INPMetrics({
      interactionId: timings.interactionId,
      interactionType: timings.interactionType,
      inputDelay,
      processingDuration,
      presentationDelay,
      timestamp: timings.eventTimestamp,
    });

    this.metricsCollector.recordInteraction(metrics);
    return metrics;
  }
}