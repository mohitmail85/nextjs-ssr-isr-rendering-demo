import Link from "next/link";

// Incremental Static Regeneration (ISR)
// - Page is pre-rendered at build time (like SSG)
// - BUT: It regenerates in the background every X seconds
// - Best of both worlds: Fast + Fresh data

interface Quote {
  id: number;
  quote: string;
  author: string;
}

export default async function ISRDemo() {
  const buildTime = new Date().toLocaleString();

  console.log("🟡 This page was generated at:", buildTime);

  // Fetch data with revalidation
  // This page will be regenerated every 10 seconds in the background
  const response = await fetch("https://dummyjson.com/quotes/1", {
    next: { revalidate: 10 }, // 🔑 Key for ISR - regenerate every 10 seconds
  });

  const quote: Quote = await response.json();

  return (
    <main className="container">
      <h1>Incremental Static Regeneration (ISR)</h1>
      <p>The best of SSG and SSR combined!</p>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#fff3cd",
        border: "2px solid #ffc107",
        borderRadius: "8px"
      }}>
        <h2>🎯 What is ISR?</h2>
        <p><strong>Incremental Static Regeneration</strong> is a hybrid approach:</p>
        <ul style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li>✅ Fast like SSG (pre-rendered)</li>
          <li>✅ Fresh data like SSR (regenerates)</li>
          <li>✅ Regenerates in background (no user waits)</li>
          <li>✅ Only rebuilds changed pages</li>
        </ul>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        border: "2px solid #0dcaf0",
        borderRadius: "8px"
      }}>
        <h3>⏰ How ISR Works</h3>
        <ol style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li><strong>First request:</strong> Serves cached page (fast!)</li>
          <li><strong>After 10 seconds:</strong> Next request triggers regeneration</li>
          <li><strong>Background:</strong> New page is generated</li>
          <li><strong>Next visitor:</strong> Gets the fresh page</li>
        </ol>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d1ecf1",
        border: "2px solid #0dcaf0",
        borderRadius: "8px"
      }}>
        <h3>🕐 Page Generated At</h3>
        <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{buildTime}</p>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          This timestamp shows when the page was last regenerated.
          Wait 10 seconds and refresh to see it update!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px"
      }}>
        <h3>💬 Quote from API</h3>
        <blockquote style={{
          fontSize: "1.2rem",
          fontStyle: "italic",
          borderLeft: "4px solid #28a745",
          paddingLeft: "1rem",
          margin: "1rem 0"
        }}>
          "{quote.quote}"
        </blockquote>
        <p style={{ textAlign: "right", fontWeight: "bold" }}>— {quote.author}</p>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          This quote is fetched from the API and cached. It will update every 10 seconds.
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#f8d7da",
        border: "2px solid #dc3545",
        borderRadius: "8px"
      }}>
        <h3>🧪 Try It Yourself</h3>
        <ol style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li>Note the current "Page Generated At" timestamp</li>
          <li>Refresh the page immediately - timestamp stays the same (cached!)</li>
          <li>Wait 10 seconds</li>
          <li>Refresh again - if someone visited after 10s, timestamp updates</li>
          <li>Keep refreshing - first person after 10s triggers regeneration</li>
        </ol>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        borderRadius: "8px"
      }}>
        <h3>💡 The Code</h3>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left"
        }}>
{`// ISR Page Component
export default async function ISRPage() {
  // Fetch with revalidation period
  const response = await fetch(url, {
    next: { revalidate: 10 }, // 🔑 Regenerate every 10 seconds
  });

  const data = await response.json();

  return <div>{data}</div>;
}`}
        </pre>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#f8f9fa",
        border: "2px solid #6c757d",
        borderRadius: "8px"
      }}>
        <h3>📊 Comparison: SSG vs ISR vs SSR</h3>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "1rem"
        }}>
          <thead>
            <tr style={{ background: "#e9ecef" }}>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Feature</th>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>SSG</th>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>ISR</th>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>SSR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Speed</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>⚡ Super Fast</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>⚡ Fast</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>🐢 Slower</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Data Freshness</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>❌ Stale</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>✅ Fresh-ish</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>✅ Always Fresh</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Build Time</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>At build</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>At build + periodic</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Every request</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Server Load</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>None</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Low</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>High</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Use Case</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Blog posts</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Product pages</td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Dashboards</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/ssr-demo" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          View SSR Demo
        </Link>
        <Link href="/" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
