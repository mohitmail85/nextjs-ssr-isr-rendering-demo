import Link from "next/link";

export default function Home() {
  // This timestamp is generated at BUILD time, not on each request
  const buildTime = new Date().toLocaleString();

  return (
    <main className="container">
      <h1>Welcome to Next.js with TypeScript!</h1>
      <p>This is a basic Next.js application for learning purposes.</p>

      <div style={{
        margin: "1rem 0",
        padding: "1rem",
        background: "#e8f4ff",
        borderRadius: "8px",
        border: "2px solid #0070f3"
      }}>
        <strong>📊 Rendering Strategy: SSG (Static Site Generation)</strong>
        <p style={{ margin: "0.5rem 0", fontSize: "0.9rem" }}>
          Page rendered at: <strong>{buildTime}</strong>
        </p>
        <p style={{ margin: "0", fontSize: "0.9rem", color: "#666" }}>
          Refresh this page multiple times - the timestamp stays the same!
          This proves it's static (SSG), not SSR.
        </p>
      </div>

      <nav style={{ margin: "2rem 0", textAlign: "center", fontSize: "0.9rem" }}>
        <Link href="/" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          Home
        </Link>
        <Link href="/about" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          About
        </Link>
        <Link href="/ssr-demo" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          SSR
        </Link>
        <Link href="/isr-demo" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          ISR (API)
        </Link>
        <Link href="/isr-no-api" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          ISR (No API)
        </Link>
        <Link href="/isr-methods" style={{ margin: "0 0.5rem", color: "#0070f3" }}>
          ISR Methods
        </Link>
      </nav>

      <div className="card-grid">
        <div className="card">
          <h2>Getting Started</h2>
          <p>
            Edit <code>app/page.tsx</code> to modify this page.
          </p>
        </div>

        <div className="card">
          <h2>Learn Next.js</h2>
          <p>Explore the Next.js documentation to learn more.</p>
        </div>

        <div className="card">
          <h2>TypeScript</h2>
          <p>This project uses TypeScript for type safety.</p>
        </div>

        <div className="card">
          <h2>🚀 SSR Demo</h2>
          <p>
            See Server-Side Rendering in action with real-time data fetching!
          </p>
          <Link href="/ssr-demo" style={{ color: "#0070f3" }}>
            View Demo →
          </Link>
        </div>

        <div className="card">
          <h2>⚡ ISR Demo (with API)</h2>
          <p>
            Incremental Static Regeneration with external API fetching.
          </p>
          <Link href="/isr-demo" style={{ color: "#0070f3" }}>
            View Demo →
          </Link>
        </div>

        <div className="card">
          <h2>⚡ ISR (No API)</h2>
          <p>
            ISR without external APIs - just server-side logic!
          </p>
          <Link href="/isr-no-api" style={{ color: "#0070f3" }}>
            View Demo →
          </Link>
        </div>

        <div className="card">
          <h2>🔧 ISR Methods</h2>
          <p>
            Multiple ways to enable ISR in Next.js.
          </p>
          <Link href="/isr-methods" style={{ color: "#0070f3" }}>
            View Demo →
          </Link>
        </div>
      </div>
    </main>
  );
}
