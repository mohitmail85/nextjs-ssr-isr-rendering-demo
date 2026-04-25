import Link from "next/link";

// Method 1: Using export const revalidate
// This forces ISR without needing any fetch calls!
export const revalidate = 10; // Regenerate every 10 seconds

export default function ISRNoAPI() {
  // This data is generated on the server
  const generatedTime = new Date().toLocaleString();
  const randomNumber = Math.floor(Math.random() * 1000);
  const requestId = Math.random().toString(36).substring(7);

  // You can do any server-side computation here
  const serverCalculation = Array.from({ length: 5 }, (_, i) => i * 2);

  console.log("🟡 ISR (No API) - Generated at:", generatedTime);

  return (
    <main className="container">
      <h1>ISR Without API Calls</h1>
      <p>This page uses ISR but doesn't call any external API!</p>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#fff3cd",
        border: "2px solid #ffc107",
        borderRadius: "8px"
      }}>
        <h2>🎯 How It Works</h2>
        <p>This page uses <code>export const revalidate = 10</code></p>
        <p>No external API calls needed - ISR works with any server-side data!</p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d1ecf1",
        border: "2px solid #0dcaf0",
        borderRadius: "8px"
      }}>
        <h3>🕐 Server-Generated Data</h3>
        <p><strong>Generated Time:</strong> {generatedTime}</p>
        <p><strong>Random Number:</strong> {randomNumber}</p>
        <p><strong>Request ID:</strong> {requestId}</p>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          Refresh immediately - you'll see cached data (same values).
          Wait 10 seconds and refresh - values will update!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px"
      }}>
        <h3>💡 Server-Side Calculation</h3>
        <p>Even numbers from 0-8: {serverCalculation.join(", ")}</p>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          This calculation happens on the server, not in the browser!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        borderRadius: "8px"
      }}>
        <h3>💻 The Code</h3>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left"
        }}>
{`// ISR without external API
export const revalidate = 10; // 🔑 This is the key!

export default function Page() {
  // Any server-side logic
  const time = new Date().toLocaleString();
  const random = Math.random();

  return <div>{time} - {random}</div>;
}

// No fetch() needed!
// ISR works with ANY server-side data`}
        </pre>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#f8f9fa",
        border: "2px solid #6c757d",
        borderRadius: "8px"
      }}>
        <h3>🧪 Test It</h3>
        <ol style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li>Note the current "Generated Time" above</li>
          <li>Refresh immediately (F5) - same timestamp (cached!)</li>
          <li>Wait 10 seconds</li>
          <li>Refresh again - first visitor triggers regeneration</li>
          <li>New timestamp and random number appear!</li>
        </ol>
      </div>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/isr-demo" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          ISR with API →
        </Link>
        <Link href="/" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
