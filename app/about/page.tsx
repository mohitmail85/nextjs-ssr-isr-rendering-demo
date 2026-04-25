import Counter from "@/app/components/Counter";
import Link from "next/link";

// This is a SERVER Component (default in Next.js App Router)
// - Renders on the server
// - Cannot use useState, onClick, etc.
// - But can import CLIENT components!

export default function About() {
  const serverData = "This text was generated on the server!";

  return (
    <main className="container">
      <h1>About Page</h1>
      <p>This page is automatically routed to /about</p>
      <p>File location: app/about/page.tsx</p>

      <div style={{ margin: "2rem 0", padding: "1rem", background: "#f0f0f0", borderRadius: "8px" }}>
        <h3>Server Component (This Page)</h3>
        <p>{serverData}</p>
        <p>This component runs on the server. It cannot use hooks or event handlers.</p>
      </div>

      <div style={{ margin: "2rem 0" }}>
        <Counter />
      </div>

      <Link href="/" style={{ color: "#0070f3" }}>← Back to Home</Link>
    </main>
  );
}
