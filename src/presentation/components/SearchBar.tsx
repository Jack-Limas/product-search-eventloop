"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string, simulateHeavyLoad: boolean) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [heavyLoad, setHeavyLoad] = useState(false);

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value, heavyLoad);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <input
        type="text"
        value={query}
        placeholder="Search products (e.g. Electronics, Books)..."
        onChange={(e) => handleChange(e.target.value)}
        style={{ padding: "0.75rem", fontSize: "1rem", width: "100%" }}
      />
      <label style={{ fontSize: "0.85rem" }}>
        <input
          type="checkbox"
          checked={heavyLoad}
          onChange={(e) => setHeavyLoad(e.target.checked)}
        />{" "}
        Simulate heavy computation (blocks main thread on each keystroke)
      </label>
      {loading && <span style={{ fontSize: "0.85rem", color: "#888" }}>Searching...</span>}
    </div>
  );
}   