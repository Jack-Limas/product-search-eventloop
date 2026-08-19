"use client";

import { onINP } from "web-vitals";
import type { Metric } from "web-vitals";
import { IMetricsCollector } from "../../domain/interfaces/IMetricsCollector";
import { INPMetrics } from "../../domain/value-objects/INPMetrics";

export class WebVitalsMetricsCollector implements IMetricsCollector {
  private records: INPMetrics[] = [];
  private listeners: Array<(metric: INPMetrics) => void> = [];

  constructor() {
    onINP((metric: Metric) => {
      const inpMetric = new INPMetrics({
        interactionId: metric.id,
        interactionType: "browser-inp",
        inputDelay: 0,
        processingDuration: metric.value,
        presentationDelay: 0,
        timestamp: Date.now(),
      });
      this.recordInteraction(inpMetric);
    });
  }

  recordInteraction(metrics: INPMetrics): void {
    this.records.push(metrics);
    this.listeners.forEach((listener) => listener(metrics));
  }

  getAll(): INPMetrics[] {
    return this.records;
  }

  getWorst(): INPMetrics | null {
    if (this.records.length === 0) return null;
    return this.records.reduce((worst, current) =>
      current.getTotal() > worst.getTotal() ? current : worst
    );
  }

  onReport(callback: (metric: INPMetrics) => void): void {
    this.listeners.push(callback);
  }
}
