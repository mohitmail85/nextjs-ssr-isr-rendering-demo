# Next.js 15 Rendering Strategies Demo

A hands-on Next.js 15 application demonstrating SSR, ISR, SSG, and CSR rendering strategies with the App Router, comparing dev vs production behavior.

## Tech Stack

- **Next.js 15** -- App Router, Server Components, file-based routing
- **React 18** -- Server and Client Components
- **TypeScript 5** -- Type-safe development throughout
- **ESLint** -- Code quality and linting with `eslint-config-next`

## What This Project Demonstrates

- **Server-Side Rendering (SSR)** -- fresh data on every request using `cache: "no-store"`
- **Incremental Static Regeneration (ISR)** -- cached pages that regenerate on a schedule using `next: { revalidate }` or `export const revalidate`
- **Static Site Generation (SSG)** -- pages pre-rendered at build time (the default)
- **Client-Side Rendering (CSR)** -- interactive components with `"use client"`, `useState`, and event handlers
- **App Router** -- file-based routing, layouts, dynamic routes with `[param]`
- **ISR without external APIs** -- using `export const revalidate` with server-side logic only

## Project Structure

```
next-app-practice/
├── app/
│   ├── layout.tsx              # Root layout (wraps all pages, sets metadata)
│   ├── page.tsx                # Home page (/) -- SSG with navigation
│   ├── globals.css             # Global styles
│   ├── about/
│   │   └── page.tsx            # About page (/about) -- SSG + Client Component
│   ├── ssr-demo/
│   │   └── page.tsx            # SSR demo (/ssr-demo) -- fetch with cache: "no-store"
│   ├── isr-demo/
│   │   └── page.tsx            # ISR demo (/isr-demo) -- fetch with next: { revalidate: 10 }
│   ├── isr-no-api/
│   │   └── page.tsx            # ISR without API (/isr-no-api) -- export const revalidate
│   ├── isr-methods/
│   │   └── page.tsx            # ISR methods (/isr-methods) -- multiple ISR patterns
│   ├── home-ssr-demo/
│   │   └── page.tsx            # Home SSR variant (/home-ssr-demo)
│   ├── blog/
│   │   └── [id]/
│   │       └── page.tsx        # Dynamic route (/blog/[id]) -- SSG
│   └── components/
│       └── Counter.tsx         # Client Component ("use client") with useState
├── package.json
├── tsconfig.json
├── next.config.ts
└── .gitignore
```

### Key Files Explained

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout -- wraps every page, contains `<html>` and `<body>`, imports global CSS, sets metadata. Persists across navigation. |
| `app/page.tsx` | Home page at `/`. Server Component rendered as SSG. |
| `app/components/Counter.tsx` | Client Component with `"use client"` -- uses `useState` and `onClick` for interactivity. |
| `app/blog/[id]/page.tsx` | Dynamic route -- `[id]` captures URL segments like `/blog/1`, `/blog/hello`. |

## Rendering Strategies Explained

### SSR -- Server-Side Rendering

The page HTML is generated **on the server for every request**. Data is always fresh.

```typescript
// app/ssr-demo/page.tsx
export default async function SSRDemo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
    cache: "no-store",  // Forces SSR -- fresh data on every request
  });
  const user = await response.json();
  return <div>{user.name}</div>;
}
```

**When to use:** Dashboards, news feeds, personalized content, real-time data.

**Pros:** Always fresh, good SEO, data visible in page source.
**Cons:** Slower than static (server work on every request), higher server cost.

### ISR -- Incremental Static Regeneration

Pages are pre-rendered and cached, then **regenerated in the background** after a time interval.

```typescript
// Method 1: With fetch (app/isr-demo/page.tsx)
const response = await fetch(url, {
  next: { revalidate: 10 },  // Regenerate every 10 seconds
});

// Method 2: Without fetch (app/isr-no-api/page.tsx)
export const revalidate = 10;  // No fetch needed -- works with any server-side logic
export default function Page() {
  return <div>{new Date().toLocaleString()}</div>;
}
```

**When to use:** Product pages, blog listings, content that changes periodically.

**Pros:** Fast like SSG, periodic freshness like SSR, low server load.
**Cons:** Data can be slightly stale (up to the revalidation window).

**Revalidation options:**
| Value | Behavior |
|-------|----------|
| `false` | Cache forever (default SSG) |
| `0` | No caching (like SSR) |
| `10` | Regenerate every 10 seconds |
| `3600` | Regenerate every hour |

### SSG -- Static Site Generation

Pages are rendered **once at build time** and served as static HTML. This is the default in Next.js.

```typescript
// Default behavior -- no special config needed
export default function Home() {
  const buildTime = new Date().toLocaleString();
  return <div>Built at: {buildTime}</div>;
}
```

**When to use:** Blog posts, documentation, marketing pages, content that rarely changes.

**Pros:** Fastest delivery, cheapest hosting, best SEO, CDN-cacheable.
**Cons:** Data is frozen until the next build.

### CSR -- Client-Side Rendering

Rendering happens **in the browser** using JavaScript. Required for interactivity.

```typescript
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

**When to use:** Interactive widgets, authenticated dashboards, real-time chat.

**Pros:** Highly interactive, reduces server load.
**Cons:** Poor SEO (initial HTML is empty), slower perceived load.

### Comparison

| Feature | SSR | ISR | SSG | CSR |
|---------|-----|-----|-----|-----|
| Rendered | Every request | Build + periodic | Build time | In browser |
| Speed | Medium | Fast | Fastest | Slow initial |
| Data freshness | Always fresh | Periodic | Stale until rebuild | Fresh (client fetch) |
| SEO | Good | Good | Best | Poor |
| Server load | High | Low | None | None |

## Demo Pages Walkthrough

| Route | Rendering | What It Demonstrates |
|-------|-----------|----------------------|
| `/` | SSG | Home page with navigation links to all demos. Timestamp is frozen at build time. |
| `/about` | SSG + CSR | Server Component page that imports a Client Component (`Counter`). Shows how `"use client"` enables interactivity inside a server-rendered page. |
| `/ssr-demo` | SSR | Fetches user data from JSONPlaceholder API with `cache: "no-store"`. Timestamp changes on every refresh. Check terminal for server-side `console.log` output. |
| `/isr-demo` | ISR (API) | Fetches a quote from dummyjson.com with `next: { revalidate: 10 }`. Timestamp stays the same within the 10-second window, then updates after regeneration. |
| `/isr-no-api` | ISR (no API) | Uses `export const revalidate = 10` with purely server-side logic (timestamps, random numbers, calculations). No `fetch()` call needed. |
| `/isr-methods` | ISR | Demonstrates multiple ISR patterns: route segment config, headers/cookies access, file system reads. Regenerates every 15 seconds. |
| `/home-ssr-demo` | SSR | Same layout as the home page but rendered with SSR for comparison. Timestamp changes on every refresh. |
| `/blog/[id]` | SSG | Dynamic route that captures URL parameters. Visit `/blog/1`, `/blog/hello`, or `/blog/anything` to see the same component render different data. |

### How to Test Each Strategy

**SSR** (`/ssr-demo`): Refresh multiple times -- the timestamp changes every time. View page source to confirm data is in the HTML.

**ISR** (`/isr-demo` or `/isr-no-api`): Note the timestamp, refresh immediately (same timestamp -- cached), wait 10+ seconds, then refresh. The first visitor after the interval triggers background regeneration; the next visitor sees updated content.

**SSG** (build and run production): Run `npm run build && npm start`, visit `/`, refresh multiple times -- the timestamp never changes until the next build.

**CSR** (`/about`): Interact with the Counter component. View page source -- no counter state in the HTML (it renders client-side).

## Dev vs Production Behavior

### SSG timestamps change in dev mode

In development (`npm run dev`), Next.js renders pages **on demand** when you visit them, not at build time. This means even SSG pages show changing timestamps on refresh. This is **expected** -- it does not mean SSG is broken.

In production (`npm run build` + `npm start`), SSG pages are truly static. The timestamp freezes at build time and never changes.

### Server logs appear in browser console during dev

`console.log()` in Server Components may appear in the browser console during development due to Hot Module Replacement (HMR) and React hydration. In production, server logs appear **only** in the terminal.

### How to verify rendering is working correctly

1. **Timestamp test**: Refresh the page. If the timestamp changes every time, it is SSR. If it stays the same, it is SSG or ISR (cached).
2. **View page source** (Ctrl+U): If the data is in the HTML, the page was server-rendered (SSR, ISR, or SSG). If the HTML is mostly empty with script tags, it is CSR.
3. **Terminal logs**: Server Component `console.log()` output appears in the terminal where you ran `npm run dev` or `npm start`.
4. **Build for production**: Run `npm run build && npm start` to see the true behavior of each rendering strategy.

### Comparison Table

| Behavior | Dev Mode (`npm run dev`) | Production (`npm run build` + `npm start`) |
|----------|--------------------------|---------------------------------------------|
| SSG page timestamps | Change on refresh (misleading) | Frozen at build time (correct) |
| SSR page timestamps | Change on refresh | Change on refresh |
| Server logs in browser | Sometimes (HMR) | Never |
| Server logs in terminal | Yes | Yes |
| Hot reload | Yes | No |
| True rendering behavior | Not reliable for SSG | Accurate |

## Setup and Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Install and Run

```bash
# Clone the repository
git clone https://github.com/mohitmail85/nextjs-ssr-isr-rendering-demo.git
cd nextjs-ssr-isr-rendering-demo

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

Building for production is essential to see the true behavior of SSG and ISR.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on http://localhost:3000 |
| `npm run build` | Create optimized production build |
| `npm start` | Run the production server |
| `npm run lint` | Run ESLint for code quality checks |

## Quick Reference

### Fetch Cache Options

```typescript
fetch(url, { cache: "no-store" })          // SSR -- always fresh
fetch(url, { cache: "force-cache" })       // SSG -- cached forever (default)
fetch(url)                                 // SSG -- same as force-cache
fetch(url, { next: { revalidate: 60 } })   // ISR -- regenerate every 60 seconds
```

### Route Segment Config (ISR without fetch)

```typescript
export const revalidate = 60;   // ISR -- regenerate every 60 seconds
export const revalidate = 0;    // SSR -- no caching
export const revalidate = false; // SSG -- cache forever
```

### When to Use "use client"

**Required for:** `useState`, `useEffect`, `useContext`, `onClick`, `onChange`, `onSubmit`, browser APIs (`window`, `document`, `localStorage`), third-party libraries that use hooks.

**Not needed for:** Data fetching with `async`/`await`, reading environment variables, accessing databases, rendering static content.

### File-Based Routing

```
app/page.tsx              ->  /
app/about/page.tsx        ->  /about
app/blog/[id]/page.tsx    ->  /blog/1, /blog/hello, /blog/anything
app/dashboard/page.tsx    ->  /dashboard
```

- `page.tsx` creates a route endpoint
- `layout.tsx` wraps pages and persists across navigation
- `[param]` in a folder name creates a dynamic route segment
- Folders without `page.tsx` are just organizational grouping

### Server Components vs Client Components

| Aspect | Server Component (default) | Client Component (`"use client"`) |
|--------|---------------------------|-----------------------------------|
| Runs on | Server | Browser |
| Hooks | Not available | `useState`, `useEffect`, etc. |
| Event handlers | Not available | `onClick`, `onChange`, etc. |
| `console.log` output | Terminal (production) | Browser console |
| SEO | Excellent | Content not in initial HTML |
| Performance | Smaller JS bundle | Adds to JS bundle |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
