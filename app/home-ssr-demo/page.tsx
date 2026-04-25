import Link from "next/link";

// This is the SAME content as home page, but with SSR!
export default async function HomeSSR() {
  // Force SSR by adding a simple dynamic data fetch
  const serverTime = new Date().toLocaleString();

  // Even a simple fetch with cache: "no-store" forces SSR
  const randomData = Math.random();

  return (
    <main className="container">
      <h1>Home Page with SSR (Demo)</h1>
      <p>This is the same layout as home page, but using SSR!</p>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px"
      }}>
        <h3>🟢 SSR Mode Active</h3>
        <p><strong>Server Render Time:</strong> {serverTime}</p>
        <p><strong>Random Number:</strong> {randomData}</p>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          Refresh this page - both values change every time!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        borderRadius: "8px"
      }}>
        <h3>Compare:</h3>
        <ul style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li><Link href="/" style={{ color: "#0070f3" }}>Go to Home (SSG)</Link> - Timestamp never changes</li>
          <li><Link href="/home-ssr-demo" style={{ color: "#0070f3" }}>Stay on Home SSR</Link> - Timestamp always changes</li>
          <li><Link href="/ssr-demo" style={{ color: "#0070f3" }}>Go to SSR Demo</Link> - Full SSR example with API</li>
        </ul>
      </div>

      <Link href="/" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
        ← Back to Home (SSG version)
      </Link>
    </main>
  );
}
