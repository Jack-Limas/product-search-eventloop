"use client";

import { useMemo, useRef, useState, useCallback } from "react";
import { Product } from "../../domain/entities/Product";
import { ProductSearchService } from "../../application/services/ProductSearchService";
import { SearchProductsUseCase } from "../../application/use-cases/SearchProductsUseCase";
import { CalculateINPUseCase } from "../../application/use-cases/CalculateINPUseCase";
import { EventLoopMonitorService } from "../../application/services/EventLoopMonitorService";
import { InMemoryProductRepository } from "../../infrastructure/repositories/InMemoryProductRepository";
import { TaskQueueSimulator } from "../../infrastructure/scheduler/TaskQueueSimulator";
import { MicrotaskQueueSimulator } from "../../infrastructure/scheduler/MicrotaskQueueSimulator";
import { WebVitalsMetricsCollector } from "../../infrastructure/metrics/WebVitalsMetricsCollector";
import { INPMetrics } from "../../domain/value-objects/INPMetrics";
import { EventLoopLogEntry } from "../../domain/interfaces/ITaskScheduler";

export function useSearchProducts() {
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastMetrics, setLastMetrics] = useState<INPMetrics | null>(null);
  const [metricsHistory, setMetricsHistory] = useState<INPMetrics[]>([]);
  const [eventLoopLog, setEventLoopLog] = useState<EventLoopLogEntry[]>([]);

  const repository = useMemo(() => new InMemoryProductRepository(), []);
  const searchService = useMemo(() => new ProductSearchService(repository), [repository]);
  const searchUseCase = useMemo(() => new SearchProductsUseCase(searchService), [searchService]);

  const metricsCollector = useMemo(() => new WebVitalsMetricsCollector(), []);
  const calculateINPUseCase = useMemo(
    () => new CalculateINPUseCase(metricsCollector),
    [metricsCollector]
  );

  const taskScheduler = useMemo(() => new TaskQueueSimulator(), []);
  const microtaskScheduler = useMemo(() => new MicrotaskQueueSimulator(), []);
  const eventLoopMonitor = useMemo(
    () => new EventLoopMonitorService(taskScheduler, microtaskScheduler),
    [taskScheduler, microtaskScheduler]
  );

  const interactionCounter = useRef(0);

  const handleSearch = useCallback(
    async (query: string, simulateHeavyLoad: boolean) => {
      const eventTimestamp = performance.now();
      const interactionId = `interaction-${++interactionCounter.current}`;
      setLoading(true);

      eventLoopMonitor.reset();
      eventLoopMonitor.scheduleTask("Debounce timer (setTimeout)", () => {}, 0);
      eventLoopMonitor.scheduleMicrotask("Search promise resolution", () => {});

      const processingStart = performance.now();

      if (simulateHeavyLoad) {
        searchService.runHeavyComputation();
      }

      const products = await searchUseCase.execute(query);
      const processingEnd = performance.now();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const presentationEnd = performance.now();

          const metrics = calculateINPUseCase.execute({
            interactionId,
            interactionType: "search-input",
            eventTimestamp,
            processingStart,
            processingEnd,
            presentationEnd,
          });

          setLastMetrics(metrics);
          setMetricsHistory(metricsCollector.getAll());
          setEventLoopLog(eventLoopMonitor.getExecutionOrder());
        });
      });

      setResults(products);
      setLoading(false);
    },
    [searchService, searchUseCase, calculateINPUseCase, metricsCollector, eventLoopMonitor]
  );

  return { results, loading, lastMetrics, metricsHistory, eventLoopLog, handleSearch };
}