import Link from "next/link";

// This is a Server Component with SSR
// The page is rendered on the SERVER for EVERY request
// Data is fetched fresh each time someone visits

// Type definition for the API response
interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

// Async Server Component - fetches data on the server
export default async function SSRDemo() {
  // This runs on the SERVER every time someone visits this page
  const serverTime = new Date().toLocaleString();

  console.log("🔴 SERVER-SIDE RENDER at:", serverTime);
  console.log("📍 Check your TERMINAL (not browser console) to see this log in production!");
  console.log("⚠️ In dev mode, you might see this in browser console due to HMR/hydration");

  // Fetch data from an API (this happens on the server)
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
    cache: "no-store", // This ensures SSR - fetches fresh data on every request
  });

  const user: User = await response.json();

  return (
    <main className="container">
      <h1>Server-Side Rendering (SSR) Demo</h1>
      <p>This page is rendered on the server for EVERY request!</p>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#fff3cd",
        border: "2px solid #ffc107",
        borderRadius: "8px"
      }}>
        <h2>🎯 What is SSR?</h2>
        <p><strong>Server-Side Rendering</strong> means the HTML is generated on the server for each request.</p>
        <ul style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li>✅ Fresh data on every page load</li>
          <li>✅ Good for SEO (search engines see the content)</li>
          <li>✅ Shows real-time data</li>
          <li>❌ Slower than static pages (server has to do work)</li>
        </ul>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d1ecf1",
        border: "2px solid #0dcaf0",
        borderRadius: "8px"
      }}>
        <h3>🕐 Server Render Time</h3>
        <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{serverTime}</p>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          This timestamp is generated on the server. Refresh the page to see it update!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px"
      }}>
        <h3>📊 Data Fetched from API (Server-Side)</h3>
        <div style={{ textAlign: "left" }}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
        </div>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          This data was fetched from <code>jsonplaceholder.typicode.com</code> on the server.
          The API call never happens in the browser!
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#f8f9fa",
        border: "2px solid #6c757d",
        borderRadius: "8px"
      }}>
        <h3>🔍 How to Verify SSR (Proper Method)</h3>
        <ol style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li><strong>Timestamp Test:</strong> Refresh this page multiple times - the timestamp changes each time (proves server re-renders)</li>
          <li><strong>View Page Source:</strong> Right-click → "View Page Source" (Ctrl+U) - you'll see the actual data in the HTML, not "Loading..."</li>
          <li><strong>Terminal Check:</strong> Look at your terminal/command prompt where you ran <code>npm run dev</code> - you'll see the console.log messages appear there with each refresh</li>
          <li><strong>Network Tab:</strong> Open DevTools → Network tab → Refresh → The initial HTML document already contains the data</li>
        </ol>
        <p style={{ fontSize: "0.9rem", color: "#dc3545", marginTop: "1rem", fontWeight: "bold" }}>
          ⚠️ Note: In development mode, you might see server logs in the browser console due to Hot Module Replacement (HMR). In production builds, server logs ONLY appear in the terminal.
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        borderRadius: "8px"
      }}>
        <h3>💡 The Code Behind This</h3>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left"
        }}>
{`// Server Component (default in Next.js)
export default async function SSRDemo() {
  // Fetch data on EVERY request (SSR)
  const response = await fetch(url, {
    cache: "no-store", // Key for SSR!
  });

  const data = await response.json();

  return <div>{data}</div>;
}`}
        </pre>
      </div>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/isr-demo" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          View ISR Demo →
        </Link>
        <Link href="/" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
