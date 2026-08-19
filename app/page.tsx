"use client";

import { SearchBar } from "@/presentation/components/SearchBar";
import { ProductList } from "@/presentation/components/ProductList";
import { EventLoopVisualizer } from "@/presentation/components/EventLoopVisualizer";
import { INPMetricsPanel } from "@/presentation/components/INPMetricsPanel";
import { useSearchProducts } from "@/presentation/hooks/useSearchProducts";

export default function Home() {
  const { results, loading, lastMetrics, metricsHistory, eventLoopLog, handleSearch } =
    useSearchProducts();

  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Live Product Search - Event Loop &amp; INP Demo</h1>
      <p style={{ color: "#555" }}>
        Type a product name or category. Each keystroke is measured as an interaction (INP),
        and you can see how tasks and microtasks are scheduled and executed.
      </p>

      <SearchBar onSearch={handleSearch} loading={loading} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1.5rem" }}>
        <INPMetricsPanel lastMetrics={lastMetrics} history={metricsHistory} />
        <EventLoopVisualizer log={eventLoopLog} />
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <h3>Results ({results.length})</h3>
        <ProductList products={results} />
      </div>
    </main>
  );
}
