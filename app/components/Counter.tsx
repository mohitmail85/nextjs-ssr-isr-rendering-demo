"use client";  // This makes it a Client Component (needed for useState and onClick)

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      padding: "1rem",
      border: "2px solid #0070f3",
      borderRadius: "8px",
      textAlign: "center"
    }}>
      <h3>Interactive Counter (Client Component)</h3>
      <p>Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "0.5rem 1rem",
          background: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginRight: "0.5rem"
        }}
      >
        Increment
      </button>
      <button
        onClick={() => setCount(0)}
        style={{
          padding: "0.5rem 1rem",
          background: "#666",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Reset
      </button>
      <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#666" }}>
        This component uses useState and onClick, so it needs "use client"
      </p>
    </div>
  );
}
