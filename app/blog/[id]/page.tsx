import Link from "next/link";

// Dynamic route: Matches /blog/1, /blog/hello, /blog/anything
export default function BlogPost({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main className="container">
      <h1>Blog Post: {params.id}</h1>
      <p>This is a dynamic route!</p>
      <p>The URL parameter "id" is: <strong>{params.id}</strong></p>
      <p>Try visiting /blog/1, /blog/hello, /blog/typescript</p>

      <div style={{ margin: "2rem 0", padding: "1rem", background: "#e8f4ff", borderRadius: "8px" }}>
        <h3>How Dynamic Routes Work:</h3>
        <ul style={{ textAlign: "left", marginLeft: "2rem" }}>
          <li>Folder name: <code>[id]</code> captures the URL segment</li>
          <li>File: <code>app/blog/[id]/page.tsx</code></li>
          <li>The value "{params.id}" comes from the URL</li>
          <li>You can use this to fetch data for specific posts</li>
        </ul>
      </div>

      <Link href="/" style={{ color: "#0070f3" }}>← Back to Home</Link>
    </main>
  );
}
