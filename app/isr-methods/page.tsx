import Link from "next/link";
import { unstable_noStore as noStore } from 'next/cache';

// Method 1: Route Segment Config
export const revalidate = 15; // Regenerate every 15 seconds

// You can also use:
// export const dynamic = 'force-dynamic'; // Forces dynamic rendering (like SSR)
// export const dynamicParams = true; // For dynamic routes

export default function ISRMethods() {
  const timestamp = new Date().toISOString();

  console.log("🔵 ISR Methods Demo - Rendered at:", timestamp);

  return (
    <main className="container">
      <h1>Multiple Ways to Enable ISR (No API Required)</h1>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e8f4ff",
        border: "2px solid #0070f3",
        borderRadius: "8px"
      }}>
        <h2>Method 1: Route Segment Config (RECOMMENDED)</h2>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left",
          marginTop: "1rem"
        }}>
{`// At the top of your page component
export const revalidate = 15; // seconds

export default function Page() {
  const data = generateData(); // Any server logic
  return <div>{data}</div>;
}`}
        </pre>
        <p style={{ marginTop: "1rem" }}>✅ Cleanest and most explicit method</p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#d4edda",
        border: "2px solid #28a745",
        borderRadius: "8px"
      }}>
        <h2>Method 2: Using Headers/Cookies</h2>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left",
          marginTop: "1rem"
        }}>
{`import { headers } from 'next/headers';

export const revalidate = 10;

export default function Page() {
  // Accessing headers makes it dynamic
  const headersList = headers();
  const userAgent = headersList.get('user-agent');

  return <div>User Agent: {userAgent}</div>;
}`}
        </pre>
        <p style={{ marginTop: "1rem" }}>✅ Useful for personalized but cached content</p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#fff3cd",
        border: "2px solid #ffc107",
        borderRadius: "8px"
      }}>
        <h2>Method 3: Database/File Reads</h2>
        <pre style={{
          background: "#1e1e1e",
          color: "#d4d4d4",
          padding: "1rem",
          borderRadius: "4px",
          overflow: "auto",
          textAlign: "left",
          marginTop: "1rem"
        }}>
{`import fs from 'fs';
import path from 'path';

export const revalidate = 30;

export default async function Page() {
  // Read from file system
  const filePath = path.join(process.cwd(), 'data.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  return <div>{data.content}</div>;
}`}
        </pre>
        <p style={{ marginTop: "1rem" }}>✅ Perfect for CMS-like content that changes periodically</p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#f8d7da",
        border: "2px solid #dc3545",
        borderRadius: "8px"
      }}>
        <h2>Current Page Data (ISR Active)</h2>
        <p><strong>Rendered at:</strong> {timestamp}</p>
        <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "1rem" }}>
          This page regenerates every 15 seconds using <code>export const revalidate = 15</code>
        </p>
      </div>

      <div style={{
        margin: "2rem 0",
        padding: "1.5rem",
        background: "#e7f3ff",
        borderRadius: "8px"
      }}>
        <h2>⚙️ All Revalidate Options</h2>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "1rem"
        }}>
          <thead>
            <tr style={{ background: "#e9ecef" }}>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6", textAlign: "left" }}>Value</th>
              <th style={{ padding: "0.75rem", border: "1px solid #dee2e6", textAlign: "left" }}>Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}><code>false</code></td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Cache forever (default SSG)</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}><code>0</code></td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>No caching (like SSR)</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}><code>10</code></td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Regenerate every 10 seconds</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}><code>60</code></td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Regenerate every minute</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}><code>3600</code></td>
              <td style={{ padding: "0.75rem", border: "1px solid #dee2e6" }}>Regenerate every hour</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Link href="/" style={{ color: "#0070f3", fontSize: "1.1rem" }}>
        ← Back to Home
      </Link>
    </main>
  );
}
